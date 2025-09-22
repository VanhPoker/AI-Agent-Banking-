import { supabase } from '@/integrations/supabase/client'

export interface Transaction {
  id: string
  transaction_code: string
  transaction_type: string
  amount: number
  from_account_id?: string
  to_account_id?: string
  account_id?: string
  description?: string
  currency: string
  created_at: string
  // Thêm các field mà frontend expect
  transaction_date?: string
  category?: string
  merchant?: string
}

export async function fetchRecentTransactions(
  limit: number = 5
): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('[fetchRecentTransactions] error:', error)
    throw error
  }

  // Map dữ liệu để tương thích với frontend
  const mappedData =
    (data as Transaction[])?.map((transaction) => ({
      ...transaction,
      // Sử dụng created_at làm transaction_date nếu không có
      transaction_date: transaction.created_at,
      // Đảm bảo có các field cần thiết
      category: transaction.category || 'other',
      merchant: transaction.merchant || transaction.description || 'Unknown'
    })) ?? []

  return mappedData
}

export async function fetchAllTransactions(): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[fetchAllTransactions] error:', error)
    throw error
  }

  // Map dữ liệu để tương thích với frontend
  const mappedData =
    (data as Transaction[])?.map((transaction) => ({
      ...transaction,
      transaction_date: transaction.created_at,
      category: transaction.category || 'other',
      merchant: transaction.merchant || transaction.description || 'Unknown'
    })) ?? []

  return mappedData
}

export async function fetchPaginatedTransactions(
  page: number = 1,
  pageSize: number = 10
): Promise<{ transactions: Transaction[]; totalCount: number; totalPages: number }> {
  const offset = (page - 1) * pageSize

  // Get total count first
  const { count, error: countError } = await supabase
    .from('transactions')
    .select('*', { count: 'exact', head: true })

  if (countError) {
    console.error('[fetchPaginatedTransactions] count error:', countError)
    throw countError
  }

  // Get paginated data
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + pageSize - 1)

  if (error) {
    console.error('[fetchPaginatedTransactions] error:', error)
    throw error
  }

  // Map dữ liệu để tương thích với frontend
  const mappedData =
    (data as Transaction[])?.map((transaction) => ({
      ...transaction,
      transaction_date: transaction.created_at,
      category: transaction.category || 'other',
      merchant: transaction.merchant || transaction.description || 'Unknown'
    })) ?? []

  const totalCount = count || 0
  const totalPages = Math.ceil(totalCount / pageSize)

  return {
    transactions: mappedData,
    totalCount,
    totalPages
  }
}

export function subscribeTransactions(onChange: (payload: any) => void) {
  const channel = supabase
    .channel('transactions-realtime')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'transactions'
      },
      (payload) => {
        console.log('[transactions] realtime payload:', payload)
        onChange(payload)
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}
