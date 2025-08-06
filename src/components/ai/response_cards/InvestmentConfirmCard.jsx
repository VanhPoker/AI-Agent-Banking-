import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingUp, DollarSign } from 'lucide-react';

export default function InvestmentConfirmCard({ data, onAction }) {
  const { portfolio } = data;
  const [amount, setAmount] = useState(50000000);
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const expectedReturn = amount * 0.1; // 10% expected return

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-500" />
        💰 Xác nhận đầu tư
      </h3>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Danh mục đã chọn:</span> {portfolio}
        </p>
      </div>
      
      <div className="space-y-4 mb-4">
        <div>
          <Label htmlFor="amount">Số tiền đầu tư (VND)</Label>
          <Input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
            min={10000000}
            step={1000000}
          />
          <p className="text-xs text-gray-500 mt-1">Số tiền tối thiểu: 10,000,000 VND</p>
        </div>
        
        <div className="bg-gray-50 p-3 rounded-lg space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Số tiền đầu tư:</span>
            <span className="font-medium text-gray-900">{formatCurrency(amount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Phí quản lý (1%/năm):</span>
            <span className="font-medium text-gray-900">{formatCurrency(amount * 0.01)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Lợi nhuận dự kiến (10%/năm):</span>
            <span className="font-medium text-green-600">+{formatCurrency(expectedReturn)}</span>
          </div>
        </div>
      </div>
      
      <div className="bg-yellow-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-yellow-800">
          ⚠️ <span className="font-semibold">Lưu ý:</span> Đầu tư có rủi ro. Quá khứ không đảm bảo kết quả tương lai.
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_contract')} 
          variant="outline" 
          className="flex-1"
        >
          Xem hợp đồng
        </Button>
        <Button 
          onClick={() => onAction('confirm_investment', { portfolio, amount })} 
          className="flex-1 bg-green-500 hover:bg-green-600"
          disabled={amount < 10000000}
        >
          <DollarSign className="w-4 h-4 mr-1" />
          Xác nhận đầu tư
        </Button>
      </div>
    </Card>
  );
}