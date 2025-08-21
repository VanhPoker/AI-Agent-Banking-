
import { supabase } from "@/integrations/supabase/client";

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_name: string;
  account_type_id: string;
  balance: number;
  currency: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export async function fetchUserAccounts(): Promise<{ user: any; accounts: Account[] }> {
  // Lấy user nếu có
  const { data: userData } = await supabase.auth.getUser();
  const user = userData?.user ?? null;

  console.log("[fetchUserAccounts] user:", user ? user.id : "no-auth");

  // Nếu có user -> chỉ lấy tài khoản của user đó từ bảng accounts
  if (user) {
    const { data, error } = await supabase
      .from("accounts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[fetchUserAccounts] error (authed):", error);
      throw error;
    }

    return { user, accounts: (data as Account[]) ?? [] };
  }

  // Không có user -> lấy dữ liệu demo công khai (nếu có policy public SELECT)
  const { data, error } = await supabase
    .from("accounts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    console.error("[fetchUserAccounts] error (public):", error);
    throw error;
  }

  return { user: null, accounts: (data as Account[]) ?? [] };
}

export function subscribeUserAccounts(
  userId: string,
  onChange: (payload: any) => void
) {
  const channel = supabase
    .channel("accounts-realtime")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "accounts",
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        console.log("[accounts] realtime payload:", payload);
        onChange(payload);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
