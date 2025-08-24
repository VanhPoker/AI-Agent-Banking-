
-- Tạo bảng user_accounts cho tài khoản cá nhân
CREATE TABLE public.user_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  account_number VARCHAR(20) NOT NULL UNIQUE,
  account_name VARCHAR(100) NOT NULL,
  account_type VARCHAR(20) NOT NULL DEFAULT 'checking',
  balance NUMERIC(15,2) NOT NULL DEFAULT 0,
  currency VARCHAR(3) NOT NULL DEFAULT 'VND',
  is_primary BOOLEAN NOT NULL DEFAULT false,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Kích hoạt RLS cho bảng user_accounts
ALTER TABLE public.user_accounts ENABLE ROW LEVEL SECURITY;

-- Tạo policy cho phép user xem tài khoản của mình
CREATE POLICY "Users can view their own accounts"
ON public.user_accounts
FOR SELECT
USING (auth.uid() = user_id);

-- Tạo policy cho phép user tạo tài khoản
CREATE POLICY "Users can create their own accounts"
ON public.user_accounts
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Tạo policy cho phép user cập nhật tài khoản của mình
CREATE POLICY "Users can update their own accounts"
ON public.user_accounts
FOR UPDATE
USING (auth.uid() = user_id);

-- Tạo trigger để tự động set user_id
CREATE OR REPLACE FUNCTION public.set_current_user_id()
RETURNS trigger
LANGUAGE plpgsql
AS $function$
BEGIN
  IF NEW.user_id IS NULL THEN
    NEW.user_id := auth.uid();
  END IF;
  RETURN NEW;
END;
$function$;

CREATE TRIGGER set_user_id_trigger
  BEFORE INSERT ON public.user_accounts
  FOR EACH ROW EXECUTE FUNCTION public.set_current_user_id();

-- Tạo trigger để cập nhật updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_accounts_updated_at
  BEFORE UPDATE ON public.user_accounts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert dữ liệu mẫu (sẽ cần user đăng nhập để test)
-- Dữ liệu này sẽ được tạo thông qua ứng dụng sau khi user đăng nhập

-- Bật realtime cho bảng user_accounts để cập nhật số dư real-time
ALTER TABLE public.user_accounts REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_accounts;
