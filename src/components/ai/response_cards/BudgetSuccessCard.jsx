import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Eye, Target } from 'lucide-react';
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function BudgetSuccessCard({ data, onAction }) {
  const { category, amount } = data;
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-green-50 border-2 border-green-200 shadow-lg w-full">
      <div className="text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
        <h3 className="font-semibold text-green-800 text-lg">Đã đặt ngân sách thành công!</h3>
        <p className="text-sm text-green-700 mt-1">
          Ngân sách <span className="font-bold">{category}</span>: {formatCurrency(amount)}
        </p>
      </div>

      <div className="bg-white p-3 rounded-lg my-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Chi tiêu hiện tại:</span>
          <span className="font-medium text-gray-900">{formatCurrency(amount * 0.8)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
        </div>
        <p className="text-xs text-green-600 mt-1">Còn lại 20% ngân sách</p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <Button onClick={() => onAction('view_savings_details')} variant="outline" className="flex-1">
          <Eye className="w-4 h-4 mr-2" />
          Xem chi tiết
        </Button>
        <Button 
          onClick={() => onAction('set_budget_alert')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <Target className="w-4 h-4 mr-2" />
          Đặt cảnh báo
        </Button>
      </div>
    </Card>
  );
}