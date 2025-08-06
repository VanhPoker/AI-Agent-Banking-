import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Check, Shield } from 'lucide-react';

const portfolios = {
  safe: {
    name: 'Danh mục An toàn',
    icon: Shield,
    color: 'text-green-600',
    description: 'Ưu tiên bảo toàn vốn với lợi nhuận ổn định. Phù hợp cho mục tiêu ngắn hạn.',
    return: '4-6%/năm',
    data: [
      { name: 'Trái phiếu chính phủ', value: 70, color: '#4CAF50' },
      { name: 'Tiền gửi tiết kiệm', value: 20, color: '#8BC34A' },
      { name: 'Cổ phiếu Blue-chip', value: 10, color: '#CDDC39' },
    ]
  },
  medium: {
    name: 'Danh mục Cân bằng',
    icon: TrendingUp,
    color: 'text-blue-600',
    description: 'Cân bằng giữa tăng trưởng và an toàn. Phù hợp cho mục tiêu trung hạn.',
    return: '8-12%/năm',
    data: [
      { name: 'Cổ phiếu tăng trưởng', value: 40, color: '#2196F3' },
      { name: 'Trái phiếu doanh nghiệp', value: 40, color: '#03A9F4' },
      { name: 'Quỹ ETF', value: 20, color: '#00BCD4' },
    ]
  },
  high: {
    name: 'Danh mục Tăng trưởng',
    icon: TrendingUp,
    color: 'text-orange-600',
    description: 'Tối đa hóa lợi nhuận với rủi ro cao hơn. Phù hợp cho mục tiêu dài hạn.',
    return: '15-25%/năm',
    data: [
      { name: 'Cổ phiếu vốn hóa nhỏ', value: 60, color: '#FF9800' },
      { name: 'Quỹ đầu tư mạo hiểm', value: 25, color: '#FFC107' },
      { name: 'Bất động sản', value: 15, color: '#FF5722' },
    ]
  },
};

export default function InvestmentPortfolioCard({ data, onAction }) {
  const portfolio = portfolios[data.riskLevel] || portfolios.medium;
  const Icon = portfolio.icon;

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className={`font-semibold text-gray-900 mb-2 flex items-center gap-2 ${portfolio.color}`}>
        <Icon className="w-5 h-5" /> {portfolio.name}
      </h3>
      <p className="text-sm text-gray-600 mb-3">{portfolio.description}</p>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={portfolio.data} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                {portfolio.data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-1 text-xs flex flex-col justify-center">
          {portfolio.data.map(item => (
            <div key={item.name} className="flex items-center">
              <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
              <span className="font-medium text-gray-700">{item.name}:</span>
              <span className="ml-auto text-gray-600">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-sm bg-blue-50 text-blue-800 p-2 rounded-lg mb-4 text-center">
        Lợi nhuận dự kiến: <span className="font-bold">{portfolio.return}</span>
      </div>
      
      <div className="flex gap-2">
        <Button onClick={() => onAction('view_other_portfolios')} variant="outline" className="flex-1">
          Xem lựa chọn khác
        </Button>
        <Button 
          onClick={() => onAction('invest_now', { portfolio: portfolio.name })}
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <Check className="w-4 h-4 mr-1" />
          Đầu tư ngay
        </Button>
      </div>
    </Card>
  );
}