-- Update September invoices to pending status for specific user
UPDATE invoice_payments 
SET 
  payment_status = 'pending',
  payment_date = NULL,
  updated_at = NOW()
WHERE 
  user_id = '8398b2b3-266a-4f8d-8518-dc71104ce755'
  AND EXTRACT(MONTH FROM billing_month) = 9;