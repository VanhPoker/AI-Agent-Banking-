-- Thêm 3 tài khoản cho user a3349e30-6ec1-47e2-b1e4-7022cf627ba8

INSERT INTO public.accounts (
  user_id, 
  account_number, 
  account_name, 
  balance, 
  currency, 
  status
) VALUES
-- Tài khoản thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', '9876543210001', 'THANH_TOAN', 15000000.00, 'VND', 'active'),

-- Tài khoản tiết kiệm  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', '9876543210002', 'TIET_KIEM', 50000000.00, 'VND', 'active'),

-- Tài khoản thấu chi
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', '9876543210003', 'THAU_CHI', 5000000.00, 'VND', 'active');