import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Shield, AlertTriangle } from 'lucide-react';

export default function InvestmentCard({ onAction }) {
  const [selectedRisk, setSelectedRisk] = useState('');

  const riskLevels = [
    {
      id: 'safe',
      name: 'An toàn',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      description: 'Rủi ro thấp, lợi nhuận ổn định',
      return: '4-6%/năm'
    },
    {
      id: 'medium',
      name: 'Trung bình',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      description: 'Cân bằng rủi ro và lợi nhuận',
      return: '8-12%/năm'
    },
    {
      id: 'high',
      name: 'Mạo hiểm',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      description: 'Rủi ro cao, tiềm năng lợi nhuận lớn',
      return: '15-25%/năm'
    }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-500" />
        Tư vấn đầu tư
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        Chọn mức độ rủi ro phù hợp với bạn:
      </p>
      
      <div className="space-y-3 mb-4">
        {riskLevels.map((level) => {
          const Icon = level.icon;
          return (
            <div
              key={level.id}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                selectedRisk === level.id 
                  ? level.bgColor 
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => setSelectedRisk(level.id)}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${level.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{level.name}</span>
                    <span className={`text-sm font-semibold ${level.color}`}>
                      {level.return}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{level.description}</p>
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
          Làm bài kiểm tra rủi ro
        </Button>
        <Button 
          onClick={() => onAction('view_portfolio_suggestions')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
          disabled={!selectedRisk}
        >
          Xem gợi ý danh mục
        </Button>
      </div>
    </Card>
  );
}