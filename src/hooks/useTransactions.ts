import * as React from 'react'
import {
  fetchRecentTransactions,
  fetchPaginatedTransactions,
  subscribeTransactions,
  Transaction
} from '@/integrations/supabase/transactionsService'

export function useRecentTransactions(limit: number = 5) {
  const [transactions, setTransactions] = React.useState<Transaction[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const load = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchRecentTransactions(limit)
      setTransactions(data)
    } catch (e: any) {
      console.error('[useRecentTransactions] load error:', e)
      setError(e?.message ?? 'Không thể tải danh sách giao dịch')
    } finally {
      setLoading(false)
    }
  }, [limit])

  React.useEffect(() => {
    load().then(() => {
      // Subscribe to realtime updates
      const unsubscribe = subscribeTransactions(() => {
        // Re-load transactions on any change
        load()
      })
      return () => unsubscribe()
    })
  }, [load])

  return { transactions, loading, error, reload: load }
}

export function usePaginatedTransactions(pageSize: number = 10) {
  const [transactions, setTransactions] = React.useState<Transaction[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [currentPage, setCurrentPage] = React.useState(1)
  const [totalCount, setTotalCount] = React.useState(0)
  const [totalPages, setTotalPages] = React.useState(0)

  const load = React.useCallback(async (page: number) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchPaginatedTransactions(page, pageSize)
      setTransactions(result.transactions)
      setTotalCount(result.totalCount)
      setTotalPages(result.totalPages)
      setCurrentPage(page)
    } catch (e: any) {
      console.error('[usePaginatedTransactions] load error:', e)
      setError(e?.message ?? 'Không thể tải danh sách giao dịch')
    } finally {
      setLoading(false)
    }
  }, [pageSize])

  const goToPage = React.useCallback((page: number) => {
    if (page >= 1 && page <= totalPages) {
      load(page)
    }
  }, [load, totalPages])

  const nextPage = React.useCallback(() => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1)
    }
  }, [currentPage, totalPages, goToPage])

  const prevPage = React.useCallback(() => {
    if (currentPage > 1) {
      goToPage(currentPage - 1)
    }
  }, [currentPage, goToPage])

  React.useEffect(() => {
    load(1).then(() => {
      // Subscribe to realtime updates
      const unsubscribe = subscribeTransactions(() => {
        // Re-load current page on any change
        load(currentPage)
      })
      return () => unsubscribe()
    })
  }, [load])

  return {
    transactions,
    loading,
    error,
    currentPage,
    totalCount,
    totalPages,
    pageSize,
    goToPage,
    nextPage,
    prevPage,
    reload: () => load(currentPage)
  }
}
