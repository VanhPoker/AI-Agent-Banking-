import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Share } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function TransactionDetailCard({ onAction }) {
  const transaction = {
    id: 'TXN20240715001',
    date: new Date('2024-07-15T10:30:00'),
    amount: 1000000,
    recipient: 'Nguyễn Văn A',
    account: '123456789',
    status: 'completed',
    fee: 0,
    note: 'Chuyển tiền tháng 7',
    balance: 45800000
  };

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
        <FileText className="w-5 h-5 text-blue-500" />
        📄 Chi tiết giao dịch
      </h3>
      
      <div className="bg-gray-50 p-4 rounded-lg mb-4">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Mã giao dịch:</span>
            <span className="font-medium text-gray-900">{transaction.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Thời gian:</span>
            <span className="font-medium text-gray-900">
              {format(transaction.date, 'dd/MM/yyyy HH:mm', { locale: vi })}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Người nhận:</span>
            <span className="font-medium text-gray-900">{transaction.recipient}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Số tài khoản:</span>
            <span className="font-medium text-gray-900">{transaction.account}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Số tiền:</span>
            <span className="font-semibold text-red-600">
              -{formatCurrency(transaction.amount)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Phí giao dịch:</span>
            <span className="font-medium text-green-600">
              {transaction.fee === 0 ? 'Miễn phí' : formatCurrency(transaction.fee)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Số dư sau GD:</span>
            <span className="font-semibold text-blue-600">
              {formatCurrency(transaction.balance)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Trạng thái:</span>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
              Thành công
            </span>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          💡 <span className="font-semibold">Ghi chú:</span> {transaction.note}
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('download_receipt')} 
          variant="outline" 
          className="flex-1"
        >
          <Download className="w-4 h-4 mr-1" />
          Tải biên lai
        </Button>
        <Button 
          onClick={() => onAction('share_receipt')} 
          className="flex-1 bg-blue-500 hover:bg-blue-600"
        >
          <Share className="w-4 h-4 mr-1" />
          Chia sẻ
        </Button>
      </div>
    </Card>
  );
}