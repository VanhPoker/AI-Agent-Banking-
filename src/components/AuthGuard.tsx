
import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Nếu không loading và không có user, chuyển đến trang auth
    if (!loading && !user && location.pathname !== '/auth') {
      navigate('/auth');
    }
    
    // Nếu có user và đang ở trang auth, chuyển về trang chính
    if (!loading && user && location.pathname === '/auth') {
      navigate('/');
    }
  }, [user, loading, navigate, location.pathname]);

  // Hiển thị loading trong khi check auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Nếu không có user và không phải trang auth, không render gì (sẽ redirect)
  if (!user && location.pathname !== '/auth') {
    return null;
  }

  return <>{children}</>;
}
