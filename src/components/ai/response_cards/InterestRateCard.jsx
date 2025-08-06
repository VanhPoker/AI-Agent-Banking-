import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Percent, PiggyBank, TrendingUp } from 'lucide-react';

export default function InterestRateCard({ onAction }) {
  const savingsRates = [
    { term: '3 tháng', rate: '4.5%', minAmount: '10M', highlight: false },
    { term: '6 tháng', rate: '5.0%', minAmount: '10M', highlight: false },
    { term: '12 tháng', rate: '5.5%', minAmount: '10M', highlight: true },
    { term: '24 tháng', rate: '6.0%', minAmount: '50M', highlight: false }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Percent className="w-5 h-5 text-green-500" />
        💰 Lãi suất tiết kiệm
      </h3>
      
      <div className="space-y-3 mb-4">
        {savingsRates.map((rate, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border ${
              rate.highlight 
                ? 'bg-green-50 border-green-200' 
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium text-gray-900">{rate.term}</span>
                {rate.highlight && (
                  <span className="ml-2 px-2 py-1 text-xs bg-green-500 text-white rounded-full">
                    Khuyến nghị
                  </span>
                )}
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${
                  rate.highlight ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {rate.rate}
                </div>
                <div className="text-xs text-gray-500">Tối thiểu {rate.minAmount}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          💡 <span className="font-semibold">Mẹo:</span> Gửi 12 tháng để có lãi suất tốt nhất và tính linh hoạt cao.
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('compare_with_other_banks')} 
          variant="outline" 
          className="flex-1"
        >
          <TrendingUp className="w-4 h-4 mr-1" />
          So sánh ngân hàng khác
        </Button>
        <Button 
          onClick={() => onAction('open_savings_account')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <PiggyBank className="w-4 h-4 mr-1" />
          Mở sổ tiết kiệm
        </Button>
      </div>
    </Card>
  );
}