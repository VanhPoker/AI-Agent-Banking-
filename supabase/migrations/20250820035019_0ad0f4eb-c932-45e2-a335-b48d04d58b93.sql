
-- 1) Tạo bảng profiles để lưu user (được đồng bộ từ Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Bật RLS
alter table public.profiles enable row level security;

-- 2) Chính sách RLS: user chỉ xem/sửa/insert hồ sơ của chính mình
do $$
begin
  if not exists (
    select 1 from pg_policies 
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Users can view their own profile'
  ) then
    create policy "Users can view their own profile"
      on public.profiles
      for select
      using (auth.uid() = id);
  end if;

  if not exists (
    select 1 from pg_policies 
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Users can update their own profile'
  ) then
    create policy "Users can update their own profile"
      on public.profiles
      for update
      using (auth.uid() = id);
  end if;

  if not exists (
    select 1 from pg_policies 
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Users can insert their own profile'
  ) then
    create policy "Users can insert their own profile"
      on public.profiles
      for insert
      with check (auth.uid() = id);
  end if;
end
$$;

-- 3) Backfill: nhập dữ liệu từ auth.users sang profiles (nếu chưa có)
insert into public.profiles (id, email)
select u.id, u.email
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null;

-- 4) Tối ưu & liên kết với user_accounts
-- Đảm bảo có cột user_id (đa số đã có sẵn theo schema của bạn)
alter table public.user_accounts
add column if not exists user_id uuid;

-- Tạo index để truy vấn nhanh theo user_id
create index if not exists idx_user_accounts_user_id
  on public.user_accounts (user_id);

-- Tự động set user_id = auth.uid() khi insert (nếu chưa gắn trigger)
do $$
begin
  if not exists (select 1 from pg_trigger where tgname = 'set_user_accounts_user_id') then
    create trigger set_user_accounts_user_id
      before insert on public.user_accounts
      for each row execute function public.set_current_user_id();
  end if;
end
$$;

-- Tự động cập nhật updated_at khi update user_accounts (nếu chưa gắn trigger)
do $$
begin
  if not exists (select 1 from pg_trigger where tgname = 'user_accounts_update_updated_at') then
    create trigger user_accounts_update_updated_at
      before update on public.user_accounts
      for each row execute function public.update_updated_at_column();
  end if;
end
$$;

-- Lưu ý: KHÔNG tạo trigger trên auth.users (schema hệ thống) để tránh vi phạm khuyến nghị,
-- thay vào đó đã backfill 1 lần ở trên. Có thể đồng bộ tiếp bằng function RPC từ frontend khi cần.
