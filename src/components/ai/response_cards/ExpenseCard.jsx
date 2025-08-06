
import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ArrowRight } from 'lucide-react';

const data = [
  { name: 'Ăn uống', value: 40, color: '#FF6B6B', icon: '🍔' },
  { name: 'Mua sắm', value: 30, color: '#4ECDC4', icon: '🛍️' },
  { name: 'Di chuyển', value: 15, color: '#45B7D1', icon: '🚗' },
  { name: 'Giải trí', value: 10, color: '#96CEB4', icon: '🎬' },
  { name: 'Khác', value: 5, color: '#FECA57', icon: '📄' },
];

export default function ExpenseCard({ onAction }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
        <span className="text-lg">📊</span> Báo cáo chi tiêu tháng 7
      </h3>
      <p className="text-sm text-gray-600 mb-3">
        Tổng chi tiêu: <span className="font-bold text-red-600">{formatCurrency(12300000)}</span>
      </p>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={25} outerRadius={40} paddingAngle={2} dataKey="value">
                {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-1 text-xs">
          {data.map(item => (
            <div key={item.name} className="flex items-center">
              <span className="text-sm mr-1">{item.icon}</span>
              <span className="font-medium text-gray-700">{item.name}:</span>
              <span className="ml-auto text-gray-600">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-xs bg-blue-50 text-blue-800 p-2 rounded-lg mb-3">
        💡 <span className="font-semibold">Mẹo:</span> Bạn đang chi nhiều cho ăn uống. Giảm 20% có thể tiết kiệm thêm 1,000,000 VND.
      </div>
      
      <Button onClick={() => onAction('show_budget_setup')} variant="outline" className="w-full">
        Đặt ngân sách chi tiêu
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
}
