
-- Tạo dữ liệu mẫu cho user_accounts với UUID giả lập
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
  );

-- Tạo policy mới để cho phép đọc dữ liệu mà không cần đăng nhập (cho demo)
CREATE POLICY "Allow public read for demo"
ON public.user_accounts
FOR SELECT
USING (true);

-- Xóa policy cũ yêu cầu đăng nhập
DROP POLICY IF EXISTS "Users can view their own accounts" ON public.user_accounts;
