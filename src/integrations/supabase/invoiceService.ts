
import { supabase } from '@/integrations/supabase/client'

export interface Invoice {
  id: string
  invoice_code: string
  supplier_name: string
  invoice_type: 'electricity' | 'water' | 'internet' | 'phone' | 'gas' | 'insurance'
  amount: number
  billing_month: string
  due_date: string
  payment_date?: string
  payment_status: 'pending' | 'paid' | 'overdue'
  notes?: string
  user_id: string
  created_at: string
  updated_at: string
}

export async function fetchUserInvoices(): Promise<Invoice[]> {
  try {
    // Get current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      console.error('[fetchUserInvoices] auth error:', authError)
      throw new Error('Người dùng chưa đăng nhập')
    }

    const { data, error } = await supabase
      .from('invoice_payments')
      .select('*')
      .eq('user_id', user.id)
      .order('due_date', { ascending: true })

    if (error) {
      console.error('[fetchUserInvoices] error:', error)
      throw error
    }

    return (data as Invoice[]) || []
  } catch (error) {
    console.error('[fetchUserInvoices] unexpected error:', error)
    throw error
  }
}

export async function updateInvoicePaymentStatus(
  invoiceId: string,
  status: 'pending' | 'paid' | 'overdue'
): Promise<void> {
  try {
    // Get current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      throw new Error('Người dùng chưa đăng nhập')
    }

    const { error } = await supabase
      .from('invoice_payments')
      .update({
        payment_status: status,
        payment_date: status === 'paid' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', invoiceId)
      .eq('user_id', user.id) // Ensure user can only update their own invoices

    if (error) {
      console.error('[updateInvoicePaymentStatus] error:', error)
      throw error
    }
  } catch (error) {
    console.error('[updateInvoicePaymentStatus] unexpected error:', error)
    throw error
  }
}

export async function createInvoice(invoice: Omit<Invoice, 'id' | 'created_at' | 'updated_at' | 'user_id'>): Promise<Invoice> {
  try {
    // Get current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      throw new Error('Người dùng chưa đăng nhập')
    }

    const { data, error } = await supabase
      .from('invoice_payments')
      .insert([{
        ...invoice,
        user_id: user.id
      }])
      .select()
      .single()

    if (error) {
      console.error('[createInvoice] error:', error)
      throw error
    }

    return data as Invoice
  } catch (error) {
    console.error('[createInvoice] unexpected error:', error)
    throw error
  }
}

export function subscribeInvoices(onChange: (payload: any) => void) {
  const channel = supabase
    .channel('invoices-realtime')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'invoice_payments'
      },
      (payload) => {
        console.log('[invoices] realtime payload:', payload)
        onChange(payload)
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}
