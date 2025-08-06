import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowRight, TrendingUp } from 'lucide-react';

const data = [
  { name: 'T-6', balance: 42.5 },
  { name: 'T-5', balance: 43.1 },
  { name: 'T-4', balance: 44.0 },
  { name: 'T-3', balance: 43.8 },
  { name: 'T-2', balance: 45.2 },
  { name: 'T-1', balance: 46.1 },
  { name: 'Now', balance: 46.8 },
];

export default function BalanceCard({ data: cardData, onAction }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span className="text-lg">💳</span> Số dư tài khoản
      </h3>
      <ul className="space-y-2 text-sm mb-4">
        <li className="flex justify-between">
          <span className="text-gray-600">• Tài khoản chính:</span>
          <span className="font-medium text-gray-900">{formatCurrency(46800000)}</span>
        </li>
        <li className="flex justify-between">
          <span className="text-gray-600">• Tiết kiệm:</span>
          <span className="font-medium text-gray-900">{formatCurrency(25000000)}</span>
        </li>
        <li className="flex justify-between">
          <span className="text-gray-600">• Thẻ tín dụng:</span>
          <span className="font-medium text-red-600">{formatCurrency(-5000000)}</span>
        </li>
      </ul>
      
      <div className="h-20 mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <Tooltip
              contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              formatter={(value) => [`${value}M VND`, 'Số dư']}
            />
            <Line type="monotone" dataKey="balance" stroke="#3B82F6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <p className="text-xs text-green-600 flex items-center gap-1 mb-3">
        <TrendingUp className="w-3 h-3" />
        <span>Tăng 8% so với tuần trước</span>
      </p>

      <Button onClick={() => onAction('view_transactions')} variant="outline" className="w-full">
        Xem chi tiết giao dịch gần đây
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
}