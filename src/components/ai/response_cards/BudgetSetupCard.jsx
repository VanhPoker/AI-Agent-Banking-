
import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ShoppingBag, Target } from 'lucide-react';

export default function BudgetSetupCard({ data, onAction }) {
  const [budget, setBudget] = useState([3000000]);
  const currentSpending = 3000000;
  const averageSpending = 3000000;
  const category = data?.category || 'chi tiêu';

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <ShoppingBag className="w-5 h-5 text-purple-500" />
        🛍️ Đặt ngân sách {category}
      </h3>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Trung bình chi:</span> {formatCurrency(averageSpending)}/tháng
        </p>
      </div>
      
      <div className="space-y-4 mb-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Ngân sách mới</span>
            <span className="font-semibold text-lg text-purple-600">
              {formatCurrency(budget[0])}
            </span>
          </div>
          <Slider
            value={budget}
            onValueChange={setBudget}
            max={10000000}
            min={1000000}
            step={100000}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1M</span>
            <span>10M</span>
          </div>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">So với trung bình:</span>
          <span className={`font-medium ${
            budget[0] > averageSpending ? 'text-red-600' : 'text-green-600'
          }`}>
            {budget[0] > averageSpending ? '+' : ''}
            {formatCurrency(budget[0] - averageSpending)}
          </span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('cancel')} 
          variant="outline" 
          className="flex-1"
        >
          Hủy
        </Button>
        <Button 
          onClick={() => onAction('confirm_budget_setup', { category: category, amount: budget[0] })} 
          className="flex-1 bg-purple-500 hover:bg-purple-600"
        >
          <Target className="w-4 h-4 mr-1" />
          Xác nhận
        </Button>
      </div>
    </Card>
  );
}
