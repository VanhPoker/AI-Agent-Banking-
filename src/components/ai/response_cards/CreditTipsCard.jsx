import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, CreditCard, DollarSign, Calendar } from 'lucide-react';

export default function CreditTipsCard({ data, onAction }) {
  const { currentScore } = data;
  
  const tips = [
    {
      icon: Calendar,
      title: "Thanh toán đúng hạn",
      description: "Bạn có 1 khoản thanh toán chậm tháng trước. Thanh toán đúng hạn có thể cải thiện 50-80 điểm.",
      action: "setup_auto_payment",
      priority: "high"
    },
    {
      icon: CreditCard,
      title: "Giảm tỷ lệ sử dụng thẻ",
      description: "Tỷ lệ sử dụng thẻ tín dụng của bạn là 70%. Nên giữ dưới 30% để tăng điểm.",
      action: "pay_credit_card",
      priority: "medium"
    },
    {
      icon: DollarSign,
      title: "Đa dạng hóa sản phẩm",
      description: "Mở thêm tài khoản tiết kiệm có thể giúp tăng 10-20 điểm tín dụng.",
      action: "open_savings_account",
      priority: "low"
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-500" />
        💡 Mẹo cải thiện điểm tín dụng
      </h3>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Điểm hiện tại:</span> {currentScore}/850 - Có thể cải thiện thêm 80-100 điểm
        </p>
      </div>
      
      <div className="space-y-3 mb-4">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <div
              key={index}
              className={`p-3 rounded-lg border ${getPriorityColor(tip.priority)}`}
            >
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{tip.title}</div>
                  <p className="text-sm text-gray-600 mt-1">{tip.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('setup_auto_payment')} 
          variant="outline" 
          className="flex-1"
        >
          Thiết lập tự động thanh toán
        </Button>
        <Button 
          onClick={() => onAction('view_credit_report')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          Xem báo cáo chi tiết
        </Button>
      </div>
    </Card>
  );
}