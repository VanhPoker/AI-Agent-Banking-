
import * as React from 'react'
import {
  fetchUserInvoices,
  subscribeInvoices,
  Invoice
} from '@/integrations/supabase/invoiceService'

export function useInvoices() {
  const [invoices, setInvoices] = React.useState<Invoice[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const load = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchUserInvoices()
      setInvoices(data)
    } catch (e: any) {
      console.error('[useInvoices] load error:', e)
      setError(e?.message ?? 'Không thể tải danh sách hóa đơn')
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    load().then(() => {
      // Subscribe to realtime updates
      const unsubscribe = subscribeInvoices(() => {
        // Re-load invoices on any change
        load()
      })
      return () => unsubscribe()
    })
  }, [load])

  return { invoices, loading, error, reload: load }
}
