
import { supabase } from "@/integrations/supabase/client";

export interface Transaction {
  id: number;
  transaction_date: string;
  amount: number;
  account_id?: number;
  transaction_type: string;
  category?: string;
  description?: string;
  merchant?: string;
}

export async function fetchRecentTransactions(limit: number = 5): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false })
    .order("id", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("[fetchRecentTransactions] error:", error);
    throw error;
  }

  return (data as Transaction[]) ?? [];
}

export async function fetchAllTransactions(): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    console.error("[fetchAllTransactions] error:", error);
    throw error;
  }

  return (data as Transaction[]) ?? [];
}

export function subscribeTransactions(onChange: (payload: any) => void) {
  const channel = supabase
    .channel("transactions-realtime")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "transactions",
      },
      (payload) => {
        console.log("[transactions] realtime payload:", payload);
        onChange(payload);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
