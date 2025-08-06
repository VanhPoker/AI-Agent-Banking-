import React from 'react';
import { Card } from "@/components/ui/card";
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';

const sampleTransactions = [
  {
    id: 'TXN001',
    amount: -250000,
    transaction_type: 'expense',
    category: 'food',
    description: 'Starbucks Coffee',
    merchant: 'Starbucks Vincom',
    transaction_date: new Date('2024-01-15T08:30:00'),
    status: 'completed'
  },
  {
    id: 'TXN002', 
    amount: -1200000,
    transaction_type: 'expense',
    category: 'shopping',
    description: 'Mua áo khoác',
    merchant: 'Zara Vietnam',
    transaction_date: new Date('2024-01-14T15:20:00'),
    status: 'completed'
  },
  {
    id: 'TXN003',
    amount: 25000000,
    transaction_type: 'income',
    category: 'salary',
    description: 'Lương tháng 1',
    merchant: 'Công ty ABC',
    transaction_date: new Date('2024-01-10T09:00:00'),
    status: 'completed'
  },
  {
    id: 'TXN004',
    amount: -500000,
    transaction_type: 'transfer',
    category: 'other',
    description: 'Chuyển tiền cho mẹ',
    merchant: 'Nguyen Thi B',
    transaction_date: new Date('2024-01-09T14:45:00'),
    status: 'completed'
  }
];

export default function RecentTransactions() {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  const getCategoryIcon = (category) => {
    const icons = {
      food: '🍔',
      shopping: '🛍️',
      transport: '🚗',
      entertainment: '🎬',
      bills: '📄',
      salary: '💰',
      other: '📋'
    };
    return icons[category] || '📋';
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'income': return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'expense': return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'transfer': return <ArrowRightLeft className="w-4 h-4 text-blue-600" />;
      default: return <ArrowRightLeft className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <Card className="p-6 shadow-luxury border-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Giao dịch gần đây</h3>
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Xem tất cả
        </button>
      </div>

      <div className="space-y-4">
        {sampleTransactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-lg">{getCategoryIcon(transaction.category)}</span>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-900">{transaction.description}</p>
                  {getTransactionIcon(transaction.transaction_type)}
                </div>
                <p className="text-sm text-gray-500">{transaction.merchant}</p>
                <p className="text-xs text-gray-400">
                  {format(transaction.transaction_date, 'dd/MM/yyyy HH:mm', { locale: vi })}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className={`font-semibold ${
                transaction.transaction_type === 'income' 
                  ? 'text-green-600' 
                  : transaction.transaction_type === 'expense'
                    ? 'text-red-600'
                    : 'text-blue-600'
              }`}>
                {transaction.transaction_type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                transaction.status === 'completed' 
                  ? 'bg-green-100 text-green-800'
                  : transaction.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
              }`}>
                {transaction.status === 'completed' ? 'Hoàn thành' : 
                 transaction.status === 'pending' ? 'Đang xử lý' : 'Thất bại'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}