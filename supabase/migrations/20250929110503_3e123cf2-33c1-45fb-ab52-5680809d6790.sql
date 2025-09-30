-- Delete duplicate invoices, keeping only one per supplier per month for user 88adaa1a-7853-4173-af9a-10b80ca2fa07
-- Period: January 2024 to September 2025
WITH ranked_invoices AS (
  SELECT 
    id,
    ROW_NUMBER() OVER (
      PARTITION BY user_id, supplier_name, billing_month 
      ORDER BY created_at ASC
    ) as rn
  FROM invoice_payments 
  WHERE 
    user_id = '88adaa1a-7853-4173-af9a-10b80ca2fa07'
    AND billing_month >= '2024-01-01'
    AND billing_month <= '2025-09-30'
    AND supplier_name IN ('EVN', 'SAWACO', 'FPT Telecom')
)
DELETE FROM invoice_payments 
WHERE id IN (
  SELECT id 
  FROM ranked_invoices 
  WHERE rn > 1
);