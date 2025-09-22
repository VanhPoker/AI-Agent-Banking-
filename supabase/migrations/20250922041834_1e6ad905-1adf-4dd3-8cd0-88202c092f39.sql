-- Thêm hóa đơn đầy đủ 12 tháng cho user a3349e30-6ec1-47e2-b1e4-7022cf627ba8

-- Hóa đơn điện (DIEN) - 12 tháng
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date, 
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202501001', 850000, '2025-01-01', '2025-01-31', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202502001', 920000, '2025-02-01', '2025-02-28', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202503001', 780000, '2025-03-01', '2025-03-31', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202504001', 850000, '2025-04-01', '2025-04-30', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202505001', 950000, '2025-05-01', '2025-05-31', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202506001', 1200000, '2025-06-01', '2025-06-30', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202507001', 1350000, '2025-07-01', '2025-07-31', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202508001', 1280000, '2025-08-01', '2025-08-31', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202509001', 980000, '2025-09-01', '2025-09-30', 'paid', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202510001', 850000, '2025-10-01', '2025-10-31', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202511001', 750000, '2025-11-01', '2025-11-30', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'electricity', 'ELEC202512001', 820000, '2025-12-01', '2025-12-31', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 12/2025');

-- Hóa đơn nước (NUOC) - 12 tháng  
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202501001', 180000, '2025-01-01', '2025-01-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202502001', 195000, '2025-02-01', '2025-02-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202503001', 175000, '2025-03-01', '2025-03-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202504001', 210000, '2025-04-01', '2025-04-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202505001', 225000, '2025-05-01', '2025-05-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202506001', 250000, '2025-06-01', '2025-06-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202507001', 280000, '2025-07-01', '2025-07-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202508001', 265000, '2025-08-01', '2025-08-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202509001', 220000, '2025-09-01', '2025-09-20', 'paid', 'SAWACO', 'Hóa đơn tiền nước tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202510001', 185000, '2025-10-01', '2025-10-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202511001', 170000, '2025-11-01', '2025-11-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'water', 'WATER202512001', 160000, '2025-12-01', '2025-12-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 12/2025');

-- Hóa đơn internet (INTERNET) - 12 tháng
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202501001', 280000, '2025-01-01', '2025-01-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202502001', 280000, '2025-02-01', '2025-02-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202503001', 280000, '2025-03-01', '2025-03-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202504001', 280000, '2025-04-01', '2025-04-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202505001', 280000, '2025-05-01', '2025-05-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202506001', 280000, '2025-06-01', '2025-06-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202507001', 280000, '2025-07-01', '2025-07-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202508001', 280000, '2025-08-01', '2025-08-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202509001', 280000, '2025-09-01', '2025-09-15', 'paid', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202510001', 280000, '2025-10-01', '2025-10-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202511001', 280000, '2025-11-01', '2025-11-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'internet', 'NET202512001', 280000, '2025-12-01', '2025-12-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 12/2025');