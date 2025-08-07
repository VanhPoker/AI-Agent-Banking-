import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { PiggyBank, ArrowRight } from "lucide-react";

export default function SavingsGoalWidgetComponent({ state, onAction, flowId }) {
  const { step, goalName, targetAmount } = state;
  const [localGoalName, setLocalGoalName] = useState('');
  const [localTargetAmount, setLocalTargetAmount] = useState('');

  const handleSetGoal = () => {
    if (localGoalName.trim()) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'setGoalName', data: { name: localGoalName } }
      });
    }
  };

  const handleSetAmount = () => {
    const amount = parseInt(localTargetAmount.replace(/,/g, ''));
    if (!isNaN(amount) && amount > 0) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'setTargetAmount', data: { amount } }
      });
    }
  };

  const handleConfirm = () => {
    onAction({
      type: 'TRIGGER_ACTION',
      flowId,
      payload: { actionName: 'confirmGoal' }
    });
  };

  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount);

  if (step === 'completed') {
    return (
      <div className="p-4 text-center text-green-700 bg-green-50 rounded-lg">
        <p className="font-semibold">🚀 Tuyệt vời!</p>
        <p className="text-sm">Đã tạo mục tiêu "{goalName}" thành công.</p>
      </div>
    );
  }

  return (
    <Card className="p-4 bg-white/80 border-0 space-y-4 w-full max-w-sm">
      <div className="flex items-center gap-2">
        <PiggyBank className="w-5 h-5 text-pink-500" />
        <h3 className="font-semibold text-gray-800">Tạo mục tiêu tiết kiệm</h3>
      </div>

      {step === 'input_goal' && (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Bạn muốn tiết kiệm cho việc gì?</p>
          <Input 
            placeholder="VD: Mua nhà, đi du lịch..." 
            value={localGoalName}
            onChange={(e) => setLocalGoalName(e.target.value)}
          />
          <Button onClick={handleSetGoal} className="w-full">Tiếp tục <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
      )}

      {step === 'input_amount' && (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Mục tiêu <span className="font-semibold text-pink-600">"{goalName}"</span> của bạn là bao nhiêu?</p>
          <Input 
            placeholder="VD: 50,000,000"
            value={localTargetAmount}
            onChange={(e) => setLocalTargetAmount(formatCurrency(e.target.value.replace(/,/g, '')))}
          />
          <Button onClick={handleSetAmount} className="w-full">Tiếp tục <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
      )}

      {step === 'confirm' && (
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Xác nhận mục tiêu:</p>
          <div className="text-sm bg-gray-50 p-3 rounded-lg">
            <p><strong>Tên:</strong> {goalName}</p>
            <p><strong>Số tiền:</strong> <span className="font-bold text-green-600">{formatCurrency(targetAmount)} VND</span></p>
          </div>
          <Button onClick={handleConfirm} className="w-full bg-green-600 hover:bg-green-700">Xác nhận & Bắt đầu</Button>
        </div>
      )}
    </Card>
  );
}