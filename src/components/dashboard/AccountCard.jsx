import React from 'react';
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, CreditCard } from "lucide-react";

export default function AccountCard({ account, showBalance, onToggleBalance }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getAccountTypeIcon = (type) => {
    switch (type) {
      case 'savings': return '🏦';
      case 'checking': return '💳';
      case 'credit': return '🔴';
      default: return '💰';
    }
  };

  const getAccountTypeName = (type) => {
    switch (type) {
      case 'savings': return 'Tiết kiệm';
      case 'checking': return 'Thanh toán';
      case 'credit': return 'Tín dụng';
      default: return 'Tài khoản';
    }
  };

  return (
    <Card className="relative overflow-hidden shadow-luxury border-0">
      <div className={`absolute inset-0 ${
        account.is_primary 
          ? 'gold-gradient' 
          : account.account_type === 'credit' 
            ? 'bg-gradient-to-br from-red-500 to-red-600'
            : 'blue-gradient'
      }`} />
      
      <div className="relative p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getAccountTypeIcon(account.account_type)}</span>
            <div>
              <p className="text-sm opacity-90">{getAccountTypeName(account.account_type)}</p>
              <p className="text-xs opacity-75">****{account.account_number.slice(-4)}</p>
            </div>
          </div>
          
          <button 
            onClick={onToggleBalance}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm opacity-90">Số dư khả dụng</p>
          <p className="text-2xl font-bold">
            {showBalance ? formatCurrency(account.balance) : '••••••••'}
          </p>
        </div>

        {account.is_primary && (
          <div className="absolute top-4 right-4">
            <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
              <span className="text-xs font-medium">Chính</span>
            </div>
          </div>
        )}

        <div className="absolute -bottom-2 -right-2 opacity-20">
          <CreditCard className="w-16 h-16" />
        </div>
      </div>
    </Card>
  );
}