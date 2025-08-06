import React from 'react';
import { Card } from "@/components/ui/card";
import { 
  Send, 
  Receipt, 
  PiggyBank, 
  CreditCard,
  Smartphone,
  ArrowUpDown,
  QrCode,
  History
} from "lucide-react";

const quickActions = [
  { icon: Send, label: 'Chuyển tiền', color: 'from-blue-500 to-blue-600' },
  { icon: Receipt, label: 'Thanh toán', color: 'from-green-500 to-green-600' },
  { icon: PiggyBank, label: 'Tiết kiệm', color: 'from-purple-500 to-purple-600' },
  { icon: CreditCard, label: 'Quản lý thẻ', color: 'from-orange-500 to-orange-600' },
  { icon: QrCode, label: 'QR Pay', color: 'from-pink-500 to-pink-600' },
  { icon: Smartphone, label: 'Nạp tiền', color: 'from-indigo-500 to-indigo-600' },
  { icon: ArrowUpDown, label: 'Đổi ngoại tệ', color: 'from-teal-500 to-teal-600' },
  { icon: History, label: 'Lịch sử', color: 'from-gray-500 to-gray-600' },
];

export default function QuickActions({ onActionClick }) {
  return (
    <Card className="p-6 shadow-luxury border-0">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Truy cập nhanh</h3>
      
      <div className="grid grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <button
            key={index}
            onClick={() => onActionClick(action.label)}
            className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 group"
          >
            <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-2 group-hover:shadow-lg transition-shadow`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700 text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}