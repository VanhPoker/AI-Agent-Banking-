import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft, Eye } from 'lucide-react';

const transactions = [
  {
    id: 1,
    type: 'expense',
    description: 'Starbucks Coffee',
    amount: -250000,
    date: new Date('2024-07-15T10:30:00'),
    category: 'food'
  },
  {
    id: 2,
    type: 'income',
    description: 'Lương tháng 7',
    amount: 25000000,
    date: new Date('2024-07-13T09:00:00'),
    category: 'salary'
  },
  {
    id: 3,
    type: 'transfer',
    description: 'Chuyển cho Nguyễn Văn A',
    amount: -1000000,
    date: new Date('2024-07-12T14:45:00'),
    category: 'transfer'
  },
  {
    id: 4,
    type: 'expense',
    description: 'Grab - Đi làm',
    amount: -85000,
    date: new Date('2024-07-12T08:15:00'),
    category: 'transport'
  },
  {
    id: 5,
    type: 'income',
    description: 'Hoàn tiền Shopee',
    amount: 150000,
    date: new Date('2024-07-11T16:20:00'),
    category: 'refund'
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

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'income':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'expense':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'transfer':
        return <ArrowRightLeft className="w-4 h-4 text-blue-600" />;
      default:
        return <ArrowRightLeft className="w-4 h-4 text-gray-600" />;
    }
  };

  const getAmountColor = (amount) => {
    if (amount > 0) return 'text-green-600';
    if (amount < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <Card className="glass-effect shadow-luxury border-0">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-lg font-semibold text-gray-800">
          📊 Giao dịch gần đây
        </CardTitle>
        <Button variant="outline" size="sm">
          <Eye className="w-4 h-4 mr-2" />
          Xem tất cả
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white/80 transition-all duration-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                {getTransactionIcon(transaction.type)}
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">
                  {transaction.description}
                </p>
                <p className="text-xs text-gray-500">
                  {transaction.date.toLocaleDateString('vi-VN')} • {transaction.date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-semibold text-sm ${getAmountColor(transaction.amount)}`}>
                {transaction.amount > 0 ? '+' : ''}
                {formatCurrency(transaction.amount)}
              </p>
            </div>
          </div>
        ))}
        
        <div className="pt-2">
          <Button variant="outline" className="w-full" size="sm">
            Xem lịch sử giao dịch
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}