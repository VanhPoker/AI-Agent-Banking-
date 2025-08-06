import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Shield, AlertTriangle, Star } from 'lucide-react';

export default function InvestmentOptionsCard({ onAction }) {
  const portfolios = [
    {
      id: 'conservative',
      name: 'Danh mục Bảo thủ',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      return: '3-5%/năm',
      risk: 'Thấp',
      description: 'Chủ yếu trái phiếu chính phủ và tiền gửi',
      recommended: false
    },
    {
      id: 'balanced',
      name: 'Danh mục Cân bằng',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      return: '8-12%/năm',
      risk: 'Trung bình',
      description: 'Kết hợp cổ phiếu và trái phiếu',
      recommended: true
    },
    {
      id: 'aggressive',
      name: 'Danh mục Tích cực',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      return: '15-25%/năm',
      risk: 'Cao',
      description: 'Tập trung vào cổ phiếu tăng trưởng',
      recommended: false
    }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-500" />
        💼 Các lựa chọn đầu tư
      </h3>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          💡 Dựa trên hồ sơ tài chính của bạn, chúng tôi khuyến nghị danh mục <strong>Cân bằng</strong>
        </p>
      </div>
      
      <div className="space-y-3 mb-4">
        {portfolios.map((portfolio) => {
          const Icon = portfolio.icon;
          return (
            <div
              key={portfolio.id}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                portfolio.recommended 
                  ? portfolio.bgColor 
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => onAction('view_portfolio_suggestions', { riskLevel: portfolio.id })}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${portfolio.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900 flex items-center gap-2">
                      {portfolio.name}
                      {portfolio.recommended && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                    </span>
                    <span className={`text-sm font-semibold ${portfolio.color}`}>
                      {portfolio.return}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{portfolio.description}</p>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Rủi ro: {portfolio.risk}</span>
                    {portfolio.recommended && (
                      <span className="text-blue-600 font-medium">Được khuyến nghị</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('take_risk_assessment')} 
          variant="outline" 
          className="flex-1"
        >
          Làm bài đánh giá rủi ro
        </Button>
        <Button 
          onClick={() => onAction('view_portfolio_suggestions', { riskLevel: 'balanced' })} 
          className="flex-1 bg-blue-500 hover:bg-blue-600"
        >
          Xem danh mục khuyến nghị
        </Button>
      </div>
    </Card>
  );
}