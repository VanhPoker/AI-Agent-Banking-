
import * as React from "react";
import { fetchRecentTransactions, subscribeTransactions, Transaction } from "@/integrations/supabase/transactionsService";

export function useRecentTransactions(limit: number = 5) {
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecentTransactions(limit);
      setTransactions(data);
    } catch (e: any) {
      console.error("[useRecentTransactions] load error:", e);
      setError(e?.message ?? "Không thể tải danh sách giao dịch");
    } finally {
      setLoading(false);
    }
  }, [limit]);

  React.useEffect(() => {
    load().then(() => {
      // Subscribe to realtime updates
      const unsubscribe = subscribeTransactions(() => {
        // Re-load transactions on any change
        load();
      });
      return () => unsubscribe();
    });
  }, [load]);

  return { transactions, loading, error, reload: load };
}
