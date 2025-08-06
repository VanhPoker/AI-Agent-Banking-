import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Loader, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function TransferCard({ data, onAction, messageId }) {
  const [amount, setAmount] = useState(data.amount || '');
  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  const renderContent = () => {
    switch (data.status) {
      case 'processing':
        return (
          <div className="flex items-center justify-center p-4">
            <Loader className="w-6 h-6 animate-spin text-yellow-600" />
            <p className="ml-3 text-gray-700">Đang xử lý giao dịch...</p>
          </div>
        );
      case 'success':
        return (
          <div className="text-center p-4">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-bold text-lg text-green-600">Chuyển tiền thành công!</h3>
            <p className="text-sm text-gray-600 mt-1">
              Số dư mới của bạn: <span className="font-semibold">{formatCurrency(data.newBalance)}</span>
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">Xem biên lai</Button>
              <Button variant="outline" size="sm" className="flex-1">Quay lại</Button>
            </div>
          </div>
        );
      case 'user_selection':
        return (
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-2">❓ Tôi tìm thấy {data.options.length} người tên '{data.nameToSearch}':</h4>
            <div className="space-y-2">
              {data.options.map((option, index) => (
                <Button key={index} variant="outline" className="w-full justify-start bg-white/80 border-gray-300" onClick={() => onAction(messageId, 'SELECT_RECIPIENT', { selected: option })}>
                  {index + 1}. {option.name} (STK: ••••{option.account.slice(-4)})
                </Button>
              ))}
            </div>
          </div>
        );
      case 'confirmation':
      default:
        return (
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-3">🔄 Xác nhận chuyển tiền</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Người nhận:</span>
                <span className="font-medium text-gray-800">{data.recipient.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Số tài khoản:</span>
                <span className="font-medium text-gray-800">{data.recipient.account}</span>
              </div>
              {data.amount !== null ? (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Số tiền:</span>
                  <span className="font-bold text-lg text-yellow-700">{formatCurrency(data.amount)}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 pt-2">
                   <Input 
                     type="number" 
                     placeholder="Nhập số tiền" 
                     className="flex-1"
                     value={amount}
                     onChange={(e) => setAmount(e.target.value)}
                   />
                </div>
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" className="flex-1 bg-gray-200 text-gray-800 hover:bg-gray-300" onClick={() => onAction(messageId, 'CANCEL_ACTION')}>
                <XCircle className="w-4 h-4 mr-2" /> Hủy
              </Button>
              <Button size="sm" className="flex-1 gold-gradient text-white" onClick={() => onAction(messageId, 'CONFIRM_ACTION', { amount: data.amount || parseFloat(amount) })}>
                <CheckCircle className="w-4 h-4 mr-2" /> Xác nhận
              </Button>
            </div>
          </div>
        );
    }
  };

  return <div className="p-1">{renderContent()}</div>;
}