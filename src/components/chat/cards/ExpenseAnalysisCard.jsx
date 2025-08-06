import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const categoryDetails = {
  'Ăn uống': { icon: '🍔', color: '#FFB6C1' },
  'Mua sắm': { icon: '🛍️', color: '#87CEEB' },
  'Hóa đơn': { icon: '💡', color: '#98FB98' },
  'Khác': { icon: '📝', color: '#F0E68C' },
};

export default function ExpenseAnalysisCard({ data }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  
  const pieData = data.categories.map(cat => ({
    name: cat.name,
    value: cat.percentage,
    amount: (data.total * cat.percentage) / 100
  }));

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-700">{data.voiceResponse}</p>
      
      <Card className="bg-white/70 border-0 p-4">
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 flex-shrink-0">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={45} innerRadius={25}>
                  {data.categories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={categoryDetails[entry.name]?.color || '#DDA0DD'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Tỷ lệ"]}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-2">
            {data.categories.map((cat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-base">{categoryDetails[cat.name]?.icon || '📝'}</span>
                  <span className="text-sm">{cat.name}</span>
                </div>
                <span className="text-sm font-medium">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t pt-2 mt-3 text-right">
          <p className="text-sm text-gray-600">Tổng chi tiêu</p>
          <p className="font-bold text-red-600 text-base">{formatCurrency(data.total)}</p>
        </div>
      </Card>

      <button className="w-full text-center text-sm text-blue-600 font-medium hover:underline">
        Bạn có muốn xem chi tiết không?
      </button>
    </div>
  );
}