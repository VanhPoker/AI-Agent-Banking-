-- Thêm hóa đơn đầy đủ 12 tháng năm 2024 cho user a3349e30-6ec1-47e2-b1e4-7022cf627ba8

-- Hóa đơn điện (DIEN) - 12 tháng năm 2024
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date, 
  payment_status, supplier_name, notes
) VALUES
-- Tháng 1-12 năm 2024 đã thanh toán
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A001', 720000, '2024-01-01', '2024-01-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 1/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A002', 780000, '2024-02-01', '2024-02-29', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 2/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A003', 650000, '2024-03-01', '2024-03-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 3/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A004', 680000, '2024-04-01', '2024-04-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 4/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A005', 850000, '2024-05-01', '2024-05-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 5/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A006', 950000, '2024-06-01', '2024-06-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 6/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A007', 1100000, '2024-07-01', '2024-07-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 7/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A008', 1050000, '2024-08-01', '2024-08-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 8/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A009', 890000, '2024-09-01', '2024-09-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 9/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A010', 750000, '2024-10-01', '2024-10-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 10/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A011', 680000, '2024-11-01', '2024-11-30', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 11/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'DIEN', 'ELEC2024A012', 720000, '2024-12-01', '2024-12-31', 'done', 'EVN TP.HCM', 'Hóa đơn tiền điện tháng 12/2024');

-- Hóa đơn nước (NUOC) - 12 tháng năm 2024
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A001', 150000, '2024-01-01', '2024-01-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 1/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A002', 165000, '2024-02-01', '2024-02-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 2/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A003', 140000, '2024-03-01', '2024-03-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 3/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A004', 175000, '2024-04-01', '2024-04-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 4/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A005', 190000, '2024-05-01', '2024-05-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 5/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A006', 210000, '2024-06-01', '2024-06-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 6/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A007', 240000, '2024-07-01', '2024-07-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 7/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A008', 230000, '2024-08-01', '2024-08-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 8/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A009', 200000, '2024-09-01', '2024-09-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 9/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A010', 180000, '2024-10-01', '2024-10-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 10/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A011', 160000, '2024-11-01', '2024-11-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 11/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'NUOC', 'WATER2024A012', 155000, '2024-12-01', '2024-12-20', 'done', 'SAWACO', 'Hóa đơn tiền nước tháng 12/2024');

-- Hóa đơn internet (INTERNET) - 12 tháng năm 2024
INSERT INTO public.invoice_payments (
  user_id, invoice_type, invoice_code, amount, billing_month, due_date,
  payment_status, supplier_name, notes
) VALUES
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A001', 250000, '2024-01-01', '2024-01-15', 'done', 'FPT Telecom', 'Gói cước internet Home 200 - tháng 1/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A002', 250000, '2024-02-01', '2024-02-15', 'done', 'FPT Telecom', 'Gói cước internet Home 200 - tháng 2/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A003', 250000, '2024-03-01', '2024-03-15', 'done', 'FPT Telecom', 'Gói cước internet Home 200 - tháng 3/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A004', 250000, '2024-04-01', '2024-04-15', 'done', 'FPT Telecom', 'Gói cước internet Home 200 - tháng 4/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A005', 280000, '2024-05-01', '2024-05-15', 'done', 'FPT Telecom', 'Upgrade gói Super 250 - tháng 5/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A006', 280000, '2024-06-01', '2024-06-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 6/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A007', 280000, '2024-07-01', '2024-07-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 7/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A008', 280000, '2024-08-01', '2024-08-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 8/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A009', 280000, '2024-09-01', '2024-09-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 9/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A010', 280000, '2024-10-01', '2024-10-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 10/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A011', 280000, '2024-11-01', '2024-11-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 11/2024'),
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'INTERNET', 'NET2024A012', 280000, '2024-12-01', '2024-12-15', 'done', 'FPT Telecom', 'Gói cước internet Super 250 - tháng 12/2024');