
import { useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { cleanupAuthState } from '@/utils/authCleanup';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Thiết lập listener cho auth state changes TRƯỚC
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // SAU ĐÓ mới check session hiện tại
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    // Làm sạch trạng thái auth trước khi đăng xuất
    cleanupAuthState();
    try {
      // Cố gắng đăng xuất toàn cục (revokes all refresh tokens)
      // @ts-expect-error v2 supports scope option
      await supabase.auth.signOut({ scope: 'global' });
    } catch (error) {
      console.warn('Global signOut failed, continue anyway:', error);
    } finally {
      // Điều hướng cứng để đảm bảo state sạch hoàn toàn
      window.location.href = '/auth';
    }
  };

  return {
    user,
    session,
    loading,
    signOut,
    isAuthenticated: !!user
  };
}
