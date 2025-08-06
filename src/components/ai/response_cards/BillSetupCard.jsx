import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Zap, Wifi, Droplets, Calendar } from 'lucide-react';

export default function BillSetupCard({ onAction }) {
  const [selectedBills, setSelectedBills] = useState([]);

  const billTypes = [
    { id: 'electricity', name: 'Điện', icon: Zap, color: 'text-yellow-600', amount: '850,000' },
    { id: 'internet', name: 'Internet', icon: Wifi, color: 'text-blue-600', amount: '300,000' },
    { id: 'water', name: 'Nước', icon: Droplets, color: 'text-blue-400', amount: '120,000' }
  ];

  const toggleBill = (billId) => {
    setSelectedBills(prev =>
      prev.includes(billId)
        ? prev.filter(id => id !== billId)
        : [...prev, billId]
    );
  };

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-purple-500" />
        Thiết lập thanh toán tự động
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        Chọn các hóa đơn bạn muốn thanh toán tự động:
      </p>
      
      <div className="space-y-3 mb-4">
        {billTypes.map((bill) => {
          const Icon = bill.icon;
          const isSelected = selectedBills.includes(bill.id);
          
          return (
            <div
              key={bill.id}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                isSelected ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => toggleBill(bill.id)}
            >
              <div className="flex items-center gap-3">
                <Checkbox checked={isSelected} />
                <Icon className={`w-5 h-5 ${bill.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{bill.name}</span>
                    <span className="text-sm text-gray-600">~{bill.amount} VND</span>
                  </div>
                  <p className="text-xs text-gray-500">Thanh toán vào ngày 25 hàng tháng</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('setup_auto_pay')} 
          className="flex-1 bg-purple-500 hover:bg-purple-600"
          disabled={selectedBills.length === 0}
        >
          Thiết lập tự động
        </Button>
        <Button 
          onClick={() => onAction('view_payment_schedule')} 
          variant="outline" 
          className="flex-1"
        >
          Xem lịch thanh toán
        </Button>
      </div>
    </Card>
  );
}