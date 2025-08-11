import React, { useEffect, useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Send, User, AlertCircle, CreditCard, ShieldCheck, X } from "lucide-react";

export default function TransferWidgetComponent({ state, onAction, flowId }) {
  const { step, amount, recipient, disambiguationOptions, error, suggestions, transactionId } = state;
  const [localInput, setLocalInput] = useState('');
  const [localAmount, setLocalAmount] = useState('');

  const formatCurrency = (num) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);

  const handleCancel = () => {
    onAction({ type: 'FLOW_CONTROL', flowId, payload: { action: 'cancel' } });
  };

  useEffect(() => {
    if (step === 'init') {
      onAction({ type: 'TRIGGER_ACTION', flowId, payload: { actionName: 'init' } });
    }
  }, [step, onAction, flowId]);

  const handleSearchRecipient = () => {
    if (localInput.trim()) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'searchRecipient', data: { name: localInput.trim() } }
      });
    }
  };

  const handleSetAmount = () => {
    const amountValue = parseInt(localAmount.replace(/[^\d]/g, ''));
    if (!isNaN(amountValue) && amountValue > 0) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'setAmount', data: { amount: amountValue } }
      });
    }
  };

  // Handle 'confirm' step outside of the switch statement as per the outline
  if (state.step === 'confirm') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-sm">
        <div className="text-center">
          <ShieldCheck className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">Xác nhận chuyển tiền</h4>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Người nhận:</span>
            <strong>{recipient?.name}</strong>
          </div>
          <div className="flex justify-between">
            <span>Số tài khoản:</span>
            <strong>{recipient?.accountNumber}</strong>
          </div>
          <div className="flex justify-between">
            <span>Số tiền:</span>
            <strong className="text-green-600">{formatCurrency(amount)}</strong>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={handleCancel}>
            <X className="w-4 h-4 mr-2" /> Hủy
          </Button>
          <Button
            className="gold-gradient text-white"
            onClick={() => onAction({ 
              type: 'TRIGGER_ACTION', 
              flowId, 
              payload: { 
                actionName: 'confirmTransfer',
                data: {
                  recipientName: recipient?.name,
                  recipientAccount: recipient?.accountNumber,
                  amount: amount
                }
              } 
            })}
          >
            <Send className="w-4 h-4 mr-2" /> Xác nhận
          </Button>
        </div>
      </Card>
    );
  }

  // All other steps are handled in the switch statement
  switch (step) {
    case 'input_recipient':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <User className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">💸 Chuyển tiền</h4>
            <p className="text-sm text-gray-600">Bạn muốn chuyển tiền cho ai?</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-sm text-red-700">{error}</span>
              </div>
              {suggestions && (
                <div className="space-y-1">
                  <p className="text-xs text-red-600">Gợi ý:</p>
                  <div className="flex flex-wrap gap-1">
                    {suggestions.map((suggestion, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer text-xs"
                        onClick={() => setLocalInput(suggestion)}
                      >
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Input
              placeholder="Nhập tên người nhận..."
              value={localInput}
              onChange={(e) => setLocalInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchRecipient()}
            />
            <Button
              className="w-full"
              onClick={handleSearchRecipient}
              disabled={!localInput.trim()}
            >
              Tìm người nhận
            </Button>
          </div>
        </Card>
      );

    case 'disambiguation':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <h4 className="font-semibold text-gray-800">Chọn người nhận</h4>
            <p className="text-sm text-gray-600">Tìm thấy nhiều người có tên tương tự</p>
          </div>
          <div className="space-y-2">
            {disambiguationOptions.map((option, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: { actionName: 'selectRecipient', data: { recipient: option } }
                })}
              >
                <div>
                  <p className="font-medium">{option.name}</p>
                  <p className="text-sm text-gray-500">STK: {option.accountNumber}</p>
                </div>
                <Button size="sm">Chọn</Button>
              </div>
            ))}
          </div>
        </Card>
      );

    case 'input_amount':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <h4 className="font-semibold text-gray-800">Số tiền chuyển</h4>
            <div className="bg-blue-50 p-2 rounded mt-2">
              <p className="text-sm"><strong>Người nhận:</strong> {recipient?.name}</p>
              <p className="text-xs text-gray-600">STK: {recipient?.accountNumber}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Input
              placeholder="Nhập số tiền (VND)"
              value={localAmount}
              onChange={(e) => setLocalAmount(e.target.value.replace(/[^\d]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ','))}
            />
            <div className="grid grid-cols-3 gap-2">
              {['100,000', '500,000', '1,000,000'].map(preset => (
                <Button
                  key={preset}
                  variant="outline"
                  size="sm"
                  onClick={() => setLocalAmount(preset)}
                >
                  {preset}
                </Button>
              ))}
            </div>
            <Button
              className="w-full"
              onClick={handleSetAmount}
              disabled={!localAmount}
            >
              Tiếp tục
            </Button>
          </div>
        </Card>
      );

    case 'processing':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <h4 className="font-semibold text-gray-800">Đang xử lý...</h4>
            <p className="text-sm text-gray-600">Vui lòng chờ trong giây lát</p>
          </div>
        </Card>
      );

    case 'completed':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
            <h4 className="font-semibold text-green-700">✅ Chuyển tiền thành công!</h4>
          </div>
          <div className="bg-green-50 p-3 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Mã GD:</span>
              <strong>{transactionId}</strong>
            </div>
            <div className="flex justify-between">
              <span>Người nhận:</span>
              <strong>{recipient?.name}</strong>
            </div>
            <div className="flex justify-between">
              <span>STK:</span>
              <strong>{recipient?.accountNumber}</strong>
            </div>
            <div className="flex justify-between">
              <span>Số tiền:</span>
              <strong className="text-green-600">{formatCurrency(amount)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Thời gian:</span>
              <strong>{new Date().toLocaleString('vi-VN')}</strong>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              <CreditCard className="w-4 h-4 mr-2" />
              In biên lai
            </Button>
            <Button className="flex-1" onClick={() => window.location.reload()}>
              Chuyển tiền khác
            </Button>
          </div>
        </Card>
      );

    default:
      return <div className="p-2 text-xs">Đang khởi tạo chuyển tiền...</div>;
  }
}
