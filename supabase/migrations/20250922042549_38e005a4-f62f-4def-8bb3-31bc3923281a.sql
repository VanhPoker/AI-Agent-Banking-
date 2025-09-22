-- Thêm hóa đơn đầy đủ 12 tháng cho user a3349e30-6ec1-47e2-b1e4-7022cf627ba8

-- Hóa đơn điện (DIEN) - 12 tháng
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date, 
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A001', 850000, '2025-01-01', '2025-01-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A002', 920000, '2025-02-01', '2025-02-28', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A003', 780000, '2025-03-01', '2025-03-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A004', 850000, '2025-04-01', '2025-04-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A005', 950000, '2025-05-01', '2025-05-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A006', 1200000, '2025-06-01', '2025-06-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A007', 1350000, '2025-07-01', '2025-07-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A008', 1280000, '2025-08-01', '2025-08-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A009', 980000, '2025-09-01', '2025-09-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A010', 850000, '2025-10-01', '2025-10-31', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A011', 750000, '2025-11-01', '2025-11-30', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2025A012', 820000, '2025-12-01', '2025-12-31', 'pending', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 12/2025');

-- Hóa đơn nước (NUOC) - 12 tháng  
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A001', 180000, '2025-01-01', '2025-01-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A002', 195000, '2025-02-01', '2025-02-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A003', 175000, '2025-03-01', '2025-03-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A004', 210000, '2025-04-01', '2025-04-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A005', 225000, '2025-05-01', '2025-05-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A006', 250000, '2025-06-01', '2025-06-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A007', 280000, '2025-07-01', '2025-07-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A008', 265000, '2025-08-01', '2025-08-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A009', 220000, '2025-09-01', '2025-09-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A010', 185000, '2025-10-01', '2025-10-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A011', 170000, '2025-11-01', '2025-11-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2025A012', 160000, '2025-12-01', '2025-12-20', 'pending', 'SAWACO', 'Hóa đơn tiền nước tháng 12/2025');

-- Hóa đơn internet (INTERNET) - 12 tháng
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-6 đã thanh toán  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A001', 280000, '2025-01-01', '2025-01-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 1/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A002', 280000, '2025-02-01', '2025-02-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 2/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A003', 280000, '2025-03-01', '2025-03-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 3/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A004', 280000, '2025-04-01', '2025-04-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 4/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A005', 280000, '2025-05-01', '2025-05-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 5/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A006', 280000, '2025-06-01', '2025-06-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 6/2025'),

-- Tháng 7-9 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A007', 280000, '2025-07-01', '2025-07-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 7/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A008', 280000, '2025-08-01', '2025-08-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 8/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A009', 280000, '2025-09-01', '2025-09-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 9/2025'),

-- Tháng 10-12 chưa thanh toán  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A010', 280000, '2025-10-01', '2025-10-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 10/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A011', 280000, '2025-11-01', '2025-11-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 11/2025'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2025A012', 280000, '2025-12-01', '2025-12-15', 'pending', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 12/2025');