import React from 'react';
import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const expenseData = [
  { name: 'Ăn uống', value: 4920000, color: '#FF6B6B', icon: '🍔' },
  { name: 'Mua sắm', value: 3690000, color: '#4ECDC4', icon: '🛍️' },
  { name: 'Di chuyển', value: 1845000, color: '#45B7D1', icon: '🚗' },
  { name: 'Giải trí', value: 1230000, color: '#96CEB4', icon: '🎬' },
  { name: 'Hóa đơn', value: 615000, color: '#FECA57', icon: '📄' },
];

const monthlyData = [
  { month: 'T1', income: 25000000, expense: 18000000 },
  { month: 'T2', income: 27000000, expense: 19500000 },
  { month: 'T3', income: 26000000, expense: 20000000 },
  { month: 'T4', income: 28000000, expense: 18500000 },
  { month: 'T5', income: 30000000, expense: 22000000 },
  { month: 'T6', income: 29000000, expense: 21000000 },
  { month: 'T7', income: 31000000, expense: 12300000 },
];

export default function ExpenseChart({ chartType = 'pie' }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const totalExpense = expenseData.reduce((sum, item) => sum + item.value, 0);

  if (chartType === 'bar') {
    return (
      <Card className="p-6 shadow-luxury border-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Thu chi theo tháng</h3>
          <div className="text-sm text-gray-500">7 tháng gần đây</div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tickFormatter={(value) => `${value / 1000000}M`}
            />
            <Tooltip 
              formatter={(value) => formatCurrency(value)}
              labelStyle={{ color: '#666', fontWeight: 'bold' }}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: 'none', 
                borderRadius: '12px', 
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)' 
              }}
            />
            <Legend />
            <Bar dataKey="income" fill="#10B981" name="Thu nhập" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" fill="#EF4444" name="Chi tiêu" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-luxury border-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Chi tiêu tháng 7</h3>
        <div className="text-sm text-gray-500">{formatCurrency(totalExpense)}</div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{formatCurrency(totalExpense)}</div>
              <div className="text-xs text-gray-500">Tổng chi tiêu</div>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          {expenseData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {((item.value / totalExpense) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatCurrency(item.value)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}