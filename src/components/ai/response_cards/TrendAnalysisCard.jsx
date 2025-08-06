import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingDown, Target } from 'lucide-react';

const trendData = [
  { month: 'T5', amount: 14000000 },
  { month: 'T6', amount: 13000000 },
  { month: 'T7', amount: 12300000 }
];

export default function TrendAnalysisCard({ onAction }) {
  const formatCurrency = (value) => `${(value / 1000000).toFixed(1)}M`;

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingDown className="w-5 h-5 text-green-500" />
        📉 Xu hướng chi tiêu - Giảm 10%
      </h3>
      
      <div className="space-y-2 text-sm mb-4">
        {trendData.map((data, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-gray-600">{data.month}:</span>
            <span className="font-medium">{formatCurrency(data.amount)} VND</span>
          </div>
        ))}
      </div>
      
      <div className="h-32 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip 
              formatter={(value) => [formatCurrency(value) + ' VND', 'Chi tiêu']}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
              }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="#10B981" 
              strokeWidth={3}
              dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="bg-green-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-green-800">
          🎉 <span className="font-semibold">Tuyệt vời!</span> Bạn đã tiết kiệm được 1,700,000 VND so với tháng 5.
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_detailed_analysis')} 
          variant="outline" 
          className="flex-1"
        >
          Xem chi tiết
        </Button>
        <Button 
          onClick={() => onAction('set_spending_goal')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <Target className="w-4 h-4 mr-1" />
          Đặt mục tiêu chi tiêu
        </Button>
      </div>
    </Card>
  );
}