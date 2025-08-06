import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, PiggyBank, Eye } from 'lucide-react';

export default function SavingsSuccessCard({ data, onAction }) {
  const { goalName, amount } = data;
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-green-50 border-2 border-green-200 shadow-lg w-full">
      <div className="text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
        <h3 className="font-semibold text-green-800 text-lg">Đã mở sổ tiết kiệm!</h3>
        <p className="text-sm text-green-700 mt-1">
          Số tiền gửi ban đầu: <span className="font-bold">{formatCurrency(amount)}</span>
        </p>
      </div>

      <div className="bg-white p-3 rounded-lg my-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Kỳ hạn:</span>
          <span className="font-medium text-gray-900">12 tháng</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Lãi suất:</span>
          <span className="font-medium text-green-600">5.5%/năm</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Số STK:</span>
          <span className="font-medium text-gray-900">88812345678</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Ngày đến hạn:</span>
          <span className="font-medium text-gray-900">15/07/2025</span>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <Button onClick={() => onAction('view_savings_details')} variant="outline" className="flex-1">
          <Eye className="w-4 h-4 mr-2" />
          Xem chi tiết
        </Button>
        <Button 
          onClick={() => onAction('setup_auto_transfer')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <PiggyBank className="w-4 h-4 mr-2" />
          Thiết lập tự động
        </Button>
      </div>
    </Card>
  );
}