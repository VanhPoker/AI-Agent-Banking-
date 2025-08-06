import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, FileText, Download } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function SearchResultCard({ onAction }) {
  const transactions = [
    {
      id: 'TXN001',
      date: new Date('2024-07-15'),
      amount: 1000000,
      recipient: 'Nguyễn Văn A',
      account: '123456789',
      status: 'completed'
    },
    {
      id: 'TXN002',
      date: new Date('2024-07-01'),
      amount: 500000,
      recipient: 'Nguyễn Văn A',
      account: '123456789',
      status: 'completed'
    }
  ];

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
        <Search className="w-5 h-5 text-blue-500" />
        🔍 {transactions.length} giao dịch gần đây
      </h3>
      
      <div className="space-y-3 mb-4">
        {transactions.map((transaction, index) => (
          <div key={index} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-medium text-gray-900">
                  {format(transaction.date, 'dd/MM/yyyy', { locale: vi })}
                </p>
                <p className="text-sm text-gray-600">
                  Chuyển cho {transaction.recipient}
                </p>
                <p className="text-xs text-gray-500">
                  STK: ...{transaction.account.slice(-4)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-red-600">
                  -{formatCurrency(transaction.amount)}
                </p>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                  Hoàn thành
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_transaction_details')} 
          variant="outline" 
          className="flex-1"
        >
          <FileText className="w-4 h-4 mr-1" />
          Xem chi tiết
        </Button>
        <Button 
          onClick={() => onAction('export_statement')} 
          className="flex-1 bg-blue-500 hover:bg-blue-600"
        >
          <Download className="w-4 h-4 mr-1" />
          Xuất sao kê
        </Button>
      </div>
    </Card>
  );
}