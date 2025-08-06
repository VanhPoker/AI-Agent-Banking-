import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, TrendingUp } from 'lucide-react';

export default function BankComparisonCard({ onAction }) {
  const banks = [
    { name: 'PVCombank', rate: '5.5%', color: 'bg-green-100 text-green-800', isBest: true },
    { name: 'Vietcombank', rate: '5.2%', color: 'bg-gray-100 text-gray-800' },
    { name: 'Techcombank', rate: '5.3%', color: 'bg-gray-100 text-gray-800' },
    { name: 'ACB', rate: '5.1%', color: 'bg-gray-100 text-gray-800' },
    { name: 'VPBank', rate: '5.4%', color: 'bg-gray-100 text-gray-800' }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-blue-500" />
        📊 So sánh lãi suất tiết kiệm 12 tháng
      </h3>
      
      <div className="space-y-3 mb-4">
        {banks.map((bank, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border ${bank.isBest ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {bank.isBest && <Trophy className="w-4 h-4 text-yellow-500" />}
                <span className="font-medium text-gray-900">{bank.name}</span>
                {bank.isBest && (
                  <span className="px-2 py-1 text-xs bg-green-500 text-white rounded-full">
                    Tốt nhất
                  </span>
                )}
              </div>
              <span className={`text-lg font-bold ${bank.isBest ? 'text-green-600' : 'text-gray-900'}`}>
                {bank.rate}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-green-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-green-800">
          🏆 <span className="font-semibold">PVCombank</span> đang có lãi suất cạnh tranh nhất thị trường!
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_terms')} 
          variant="outline" 
          className="flex-1"
        >
          Xem điều kiện
        </Button>
        <Button 
          onClick={() => onAction('open_savings_account')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          Mở sổ tiết kiệm ngay
        </Button>
      </div>
    </Card>
  );
}