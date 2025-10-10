import * as React from 'react'
import {
  fetchUserAccounts,
  subscribeUserAccounts,
  Account
} from '@/integrations/supabase/accountsService'

export function useUserAccounts() {
  const [accounts, setAccounts] = React.useState<Account[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)

  const load = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { user, accounts } = await fetchUserAccounts()
      setIsAuthenticated(!!user)
      setAccounts(accounts)
    } catch (e: any) {
      console.error('[useUserAccounts] load error:', e)
      setError(e?.message ?? 'Không thể tải danh sách tài khoản')
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    let unsubscribe: (() => void) | undefined

    load().then(async () => {
      // After initial load, if authed then subscribe to realtime updates
      try {
        const { user } = await fetchUserAccounts()
        if (user) {
          unsubscribe = subscribeUserAccounts(user.id, () => {
            // Re-load accounts on any change
            load()
          })
        }
      } catch (e) {
        console.warn(
          '[useUserAccounts] subscribe setup skipped due to error:',
          e
        )
      }
    })

    // Cleanup subscription on unmount
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load])

  return { accounts, loading, error, isAuthenticated, reload: load }
}
