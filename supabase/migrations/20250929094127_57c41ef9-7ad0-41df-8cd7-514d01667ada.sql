-- Set all invoices to 'done' for user 88adaa1a-7853-4173-af9a-10b80ca2fa07, except September 2025
UPDATE invoice_payments 
SET 
  payment_status = 'done',
  payment_date = CURRENT_TIMESTAMP,
  updated_at = CURRENT_TIMESTAMP
WHERE 
  user_id = '88adaa1a-7853-4173-af9a-10b80ca2fa07'
  AND payment_status != 'done'
  AND NOT (EXTRACT(YEAR FROM billing_month) = 2025 AND EXTRACT(MONTH FROM billing_month) = 9);