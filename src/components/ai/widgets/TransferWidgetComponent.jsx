import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import PropTypes from 'prop-types';

export default function TransferWidgetComponent({ state, onAction, flowId }) {
  const { 
    step, 
    recipient, 
    amount, 
    description, 
    transactionId 
  } = state;
console.log('recipient',recipient)
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num);
  };

  // Xác định nếu đây là giao dịch từ RPC
  const isRpcTransaction = !!transactionId;

  const handleConfirm = () => {
    // Kiểm tra nếu có transactionId (từ metadata)
    const isMetadataTransaction = !!transactionId;
    
    if (isMetadataTransaction) {
      // SỬA: Gửi event với transactionId để LiveKit biết transaction nào được confirm
      window.dispatchEvent(new CustomEvent('banking-transaction-confirmed', {
        detail: {
          status: 'confirmed',
          transactionId: transactionId
        }
      }));
      
      // Gửi action để widget chuyển sang processing (không phải completed)
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { 
          actionName: 'confirmTransfer',
          data: {
            isMetadataTransaction: true,
            recipientName: recipient.name,
            amount,
            description
          }
        }
      });
      
      console.log(`Transaction ${transactionId} confirmed, widget will move to processing state`);
    } else {
      // Xử lý thông thường cho chuyển khoản không từ metadata
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { 
          actionName: 'confirmTransfer',
          data: { 
            recipientName: recipient.name,
            amount
          }
        }
      });
    }
  };

  if (step === 'confirm') {
    return (
      <Card className="p-4 bg-white/95 border-0 w-full max-w-sm">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ArrowRight className="w-5 h-5 text-blue-500" />
            <h4 className="font-semibold text-gray-800">Xác nhận chuyển khoản</h4>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Người nhận:</span>
              <span className="font-medium">{recipient.name}</span>
            </div>
            {recipient.accountNumber && (
              <div className="flex justify-between">
                <span className="text-gray-500">Số tài khoản:</span>
                <span className="font-medium">{recipient.accountNumber}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500">Số tiền:</span>
              <span className="font-medium text-blue-600">{formatCurrency(amount)}</span>
            </div>
            {description && (
              <div className="flex justify-between">
                <span className="text-gray-500">Nội dung:</span>
                <span>{description}</span>
              </div>
            )}
          </div>
          
          <div className="pt-2 flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: { actionName: 'cancelTransfer' }
              })}
            >
              Hủy
            </Button>
            <Button 
              onClick={handleConfirm}
              className="flex-1 bg-blue-500 hover:bg-blue-600"
            >
              Xác nhận
            </Button>
          </div>
        </div>
      </Card>
    );
  }
  
  if (step === 'processing') {
    return (
      <Card className="p-4 bg-white/95 border-0 w-full max-w-sm">
        <div className="space-y-4 text-center">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
          <div>
            <p className="font-medium">Đang xử lý giao dịch...</p>
            <p className="text-xs text-gray-500 mt-1">Chờ xác nhận từ hệ thống ngân hàng</p>
            {transactionId && (
              <p className="text-xs text-gray-400 mt-1">Mã giao dịch: {transactionId}</p>
            )}
          </div>
        </div>
      </Card>
    );
  }
  
  if (step === 'completed') {
    return (
      <Card className="p-4 bg-white/95 border-0 w-full max-w-sm">
        <div className="space-y-4 text-center">
          <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Check className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-medium text-green-600">Chuyển khoản thành công!</h4>
            <p className="text-gray-500 text-sm mt-1">
              Đã chuyển {formatCurrency(amount)} cho {recipient.name}
            </p>
          </div>
          {state.transactionId && (
            <p className="text-xs text-gray-400">Mã giao dịch: {state.transactionId}</p>
          )}
        </div>
      </Card>
    );
  }
  
  // Default fallback
  return null;
}

// Add PropTypes validation
TransferWidgetComponent.propTypes = {
  state: PropTypes.shape({
    step: PropTypes.string.isRequired,
    recipient: PropTypes.shape({
      name: PropTypes.string.isRequired,
      accountNumber: PropTypes.string
    }).isRequired,
    amount: PropTypes.number.isRequired,
    description: PropTypes.string,
    transactionId: PropTypes.string
  }).isRequired,
  onAction: PropTypes.func.isRequired,
  flowId: PropTypes.string.isRequired
};