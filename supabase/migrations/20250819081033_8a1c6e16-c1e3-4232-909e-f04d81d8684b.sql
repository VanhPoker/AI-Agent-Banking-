
-- 1) Bỏ khóa ngoại tới auth.users để cho phép dữ liệu demo không cần user thật
ALTER TABLE public.user_accounts
DROP CONSTRAINT IF EXISTS user_accounts_user_id_fkey;

-- 2) Chèn dữ liệu demo (sẽ không báo lỗi nếu đã tồn tại id)
INSERT INTO public.user_accounts (
  id,
  user_id,
  account_number,
  account_name,
  account_type,
  balance,
  currency,
  is_primary,
  status
) VALUES 
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    '88812345678',
    'Tài khoản thanh toán chính',
    'checking',
    46800000,
    'VND',
    true,
    'active'
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    '22222222-2222-2222-2222-222222222222',
    '88887654321',
    'Tài khoản tiết kiệm',
    'savings',
    25000000,
    'VND',
    false,
    'active'
  ),
  (
    '44444444-4444-4444-4444-444444444444',
    '22222222-2222-2222-2222-222222222222',
    '55551234567',
    'Thẻ tín dụng',
    'credit',
    -5000000,
    'VND',
    false,
    'active'
  )
ON CONFLICT (id) DO NOTHING;
