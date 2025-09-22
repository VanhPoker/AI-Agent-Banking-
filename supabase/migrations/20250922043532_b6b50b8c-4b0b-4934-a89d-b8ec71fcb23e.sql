-- Sửa lại bank_code trong bảng saved_recipients cho khớp với bank_name

-- Cập nhật bank_code dựa trên bank_name
UPDATE public.saved_recipients 
SET bank_code = CASE 
  WHEN bank_name ILIKE '%vietcombank%' OR bank_name ILIKE '%vcb%' THEN 'VCB'
  WHEN bank_name ILIKE '%bidv%' THEN 'BIDV'  
  WHEN bank_name ILIKE '%techcombank%' OR bank_name ILIKE '%tcb%' THEN 'TCB'
  WHEN bank_name ILIKE '%mb%bank%' OR bank_name ILIKE '%mbb%' THEN 'MBB'
  WHEN bank_name ILIKE '%vpbank%' OR bank_name ILIKE '%vp%bank%' THEN 'VPB'
  WHEN bank_name ILIKE '%agribank%' OR bank_name ILIKE '%agr%' THEN 'AGR'
  WHEN bank_name ILIKE '%acb%' THEN 'ACB'
  WHEN bank_name ILIKE '%sacombank%' OR bank_name ILIKE '%stb%' THEN 'STB'
  WHEN bank_name ILIKE '%eximbank%' THEN 'EIB'
  WHEN bank_name ILIKE '%pvcombank%' THEN 'PVB'
  ELSE bank_code  -- Giữ nguyên nếu không match
END,
updated_at = now()
WHERE bank_name IS NOT NULL;

-- Thêm các tài khoản người nhận cho user a3349e30-6ec1-47e2-b1e4-7022cf627ba8
INSERT INTO public.saved_recipients (
  user_id, nickname, account_number, bank_code, bank_name, recipient_name, is_favorite
) VALUES
-- Lã Phúc Long
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Lã Phúc Long', '1234567890001', 'VCB', 'Vietcombank', 'Lã Phúc Long', false),

-- Vũ Anh Tú  
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Vũ Anh Tú', '2345678900002', 'BIDV', 'BIDV', 'Vũ Anh Tú', false),

-- Nguyễn Việt Hà
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Nguyễn Việt Hà', '3456789000003', 'TCB', 'Techcombank', 'Nguyễn Việt Hà', true),

-- Trần Hồng Vượng
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Trần Hồng Vượng', '4567890000004', 'MBB', 'MB Bank', 'Trần Hồng Vượng', false),

-- Nguyễn Quang Trung
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Nguyễn Quang Trung', '5678900000005', 'VPB', 'VPBank', 'Nguyễn Quang Trung', false),

-- Nguyễn Thu Huyền
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Nguyễn Thu Huyền', '6789000000006', 'AGR', 'Agribank', 'Nguyễn Thu Huyền', true),

-- Nguyễn Viết Việt Đức
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Nguyễn Viết Việt Đức', '7890000000007', 'ACB', 'ACB', 'Nguyễn Viết Việt Đức', false),

-- Hà Văn Trường
('a3349e30-6ec1-47e2-b1e4-7022cf627ba8', 'Hà Văn Trường', '8900000000008', 'STB', 'Sacombank', 'Hà Văn Trường', false);