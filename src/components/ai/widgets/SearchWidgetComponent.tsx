import React, { useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Search, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function SearchWidgetComponent({ state, onAction, flowId }) {
  const { step, searchQuery, transactions, selectedTransaction } = state;

  useEffect(() => {
    if (step === 'search_results' && transactions.length === 0) {
      onAction({ type: 'TRIGGER_ACTION', flowId, payload: { actionName: 'init' } });
    }
  }, [step, transactions, onAction, flowId]);

  const formatCurrency = (num) => new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(Math.abs(num));

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('vi-VN');

  if (step === 'search_results') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-3">
        <div className="text-center">
          <Search className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">🔍 Kết quả tìm kiếm</h4>
          {searchQuery && (
            <p className="text-sm text-gray-600">Tìm thấy {transactions.length} giao dịch với "{searchQuery}"</p>
          )}
        </div>

        <div className="space-y-2">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="border rounded-lg p-3 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  {transaction.amount < 0 ? (
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-green-500" />
                  )}
                  <div>
                    <p className="font-medium text-sm">{transaction.recipient}</p>
                    <p className="text-xs text-gray-500">{transaction.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold text-sm ${transaction.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {transaction.amount < 0 ? '-' : '+'}{formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className={`text-xs px-2 py-1 rounded ${
                  transaction.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {transaction.status === 'completed' ? 'Hoàn thành' : 'Đang xử lý'}
                </span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onAction({ 
                    type: 'TRIGGER_ACTION', 
                    flowId, 
                    payload: { actionName: 'viewTransactionDetail', data: { transactionId: transaction.id } }
                  })}
                >
                  Chi tiết
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  if (step === 'transaction_detail' && selectedTransaction) {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
        <div className="text-center">
          <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">Chi tiết giao dịch</h4>
        </div>
        <div className="space-y-3 bg-gray-50 p-3 rounded-lg">
          <div className="flex justify-between">
            <span>Mã giao dịch:</span>
            <strong>{selectedTransaction.id}</strong>
          </div>
          <div className="flex justify-between">
            <span>Người nhận:</span>
            <strong>{selectedTransaction.recipient}</strong>
          </div>
          <div className="flex justify-between">
            <span>Số tiền:</span>
            <strong className={selectedTransaction.amount < 0 ? 'text-red-600' : 'text-green-600'}>
              {selectedTransaction.amount < 0 ? '-' : '+'}{formatCurrency(selectedTransaction.amount)}
            </strong>
          </div>
          <div className="flex justify-between">
            <span>Ngày:</span>
            <strong>{formatDate(selectedTransaction.date)}</strong>
          </div>
          <div className="flex justify-between">
            <span>Trạng thái:</span>
            <span className={`px-2 py-1 rounded text-xs ${
              selectedTransaction.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {selectedTransaction.status === 'completed' ? 'Hoàn thành' : 'Đang xử lý'}
            </span>
          </div>
        </div>
      </Card>
    );
  }

  return <div>Đang tải...</div>;
}