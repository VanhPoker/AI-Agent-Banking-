-- Update all invoices to paid status for user 8398b2b3-266a-4f8d-8518-dc71104ce755
-- except for September bills (billing_month starting with '2024-09' or '2025-09')
UPDATE invoice_payments 
SET 
  payment_status = 'done',
  payment_date = NOW(),
  updated_at = NOW()
WHERE 
  user_id = '8398b2b3-266a-4f8d-8518-dc71104ce755'
  AND NOT (
    billing_month::text LIKE '2024-09%' 
    OR billing_month::text LIKE '2025-09%'
  );