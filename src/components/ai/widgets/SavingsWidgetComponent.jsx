
import React, { useEffect, useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle, Target, PiggyBank, Briefcase, Award, Lightbulb } from "lucide-react";

export default function SavingsWidgetComponent({ state, onAction, flowId }) {
  const { step, goalName, targetAmount, timeline, monthlyContribution, purpose, purposes, savingsType, savingsProducts, selectedProduct } = state;
  const [localAmount, setLocalAmount] = useState('');
  const [localTimeline, setLocalTimeline] = useState('');

  const parseAmount = (text) => {
    let value = text.toLowerCase().replace(/,/g, '');
    let multiplier = 1;
    if (value.includes('tỷ') || value.includes('ti')) {
      multiplier = 1000000000;
      value = value.replace(/tỷ|ti/g, '').trim();
    } else if (value.includes('triệu') || value.includes('tr')) {
      multiplier = 1000000;
      value = value.replace(/triệu|tr/g, '').trim();
    } else if (value.includes('nghìn') || value.includes('k')) {
      multiplier = 1000;
      value = value.replace(/nghìn|k/g, '').trim();
    }
    const num = parseFloat(value);
    return isNaN(num) ? 0 : num * multiplier;
  };

  const handleAmountChange = (e) => {
    setLocalAmount(e.target.value);
  };
  
  const handleAmountSubmit = () => {
    const amountValue = parseAmount(localAmount);
    if (amountValue > 0) {
      onAction({ 
        type: 'TRIGGER_ACTION', 
        flowId, 
        payload: { actionName: 'setTargetAmount', data: { amount: amountValue } }
      });
    }
  };

  const formatCurrency = (num) => new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(num);

  useEffect(() => {
    // This useEffect is primarily for goal-setting flow
    if (step === 'select_purpose' || (step === 'input_goal' && !goalName)) {
      onAction({ type: 'TRIGGER_ACTION', flowId, payload: { actionName: 'init' } });
    }
  }, [step, goalName, onAction, flowId]);

  if (savingsType === 'account') {
    return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-3">
            <div className="text-center">
                <Briefcase className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">🏦 Mở sổ tiết kiệm</h4>
                <p className="text-sm text-gray-600">Chọn gói tiết kiệm phù hợp</p>
            </div>
            <div className="space-y-2">
                <div className="border rounded-lg p-3">
                    <h5 className="font-semibold">Tiết kiệm Linh hoạt</h5>
                    <p className="text-sm">Lãi suất: <span className="font-bold text-green-600">5.5%/năm</span></p>
                    <p className="text-xs text-gray-500">Kỳ hạn 6 tháng. Rút gốc linh hoạt.</p>
                </div>
                <div className="border rounded-lg p-3">
                    <h5 className="font-semibold">Tiết kiệm Ưu Việt</h5>
                    <p className="text-sm">Lãi suất: <span className="font-bold text-green-600">6.2%/năm</span></p>
                    <p className="text-xs text-gray-500">Kỳ hạn 12 tháng. Lãi suất cao nhất.</p>
                </div>
            </div>
            <Button className="w-full">Xem thêm sản phẩm</Button>
        </Card>
    );
  }

  // Enhanced savings account flow
  if (step === 'account_setup') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-4">
        <div className="text-center">
          <PiggyBank className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">🏦 Chọn sản phẩm tiết kiệm</h4>
          <p className="text-sm text-gray-600">So sánh lãi suất và chọn gói phù hợp</p>
        </div>

        {/* Interest Rate Comparison */}
        <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-semibold text-yellow-800">Lãi suất tốt nhất thị trường!</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-gray-600">PVCombank:</p>
              <p className="font-bold text-green-600">6.2%/năm</p>
            </div>
            <div>
              <p className="text-gray-600">Trung bình thị trường:</p>
              <p className="font-medium text-gray-700">5.8%/năm</p>
            </div>
          </div>
        </div>

        {/* Savings Products */}
        <div className="space-y-2">
          <h6 className="text-sm font-semibold">Chọn kỳ hạn:</h6>
          {[
            { id: '6month', name: '6 tháng', rate: '5.8%', minAmount: 1000000 },
            { id: '12month', name: '12 tháng', rate: '6.2%', minAmount: 5000000 },
            { id: '24month', name: '24 tháng', rate: '6.8%', minAmount: 10000000 }
          ].map((product) => (
            <div 
              key={product.id}
              className="border rounded-lg p-3 hover:bg-blue-50 cursor-pointer transition-colors"
              onClick={() => onAction({ 
                type: 'TRIGGER_ACTION', 
                flowId, 
                payload: { actionName: 'selectSavingsProduct', data: { product } }
              })}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-gray-600">Tối thiểu: {formatCurrency(product.minAmount)}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{product.rate}</p>
                  <p className="text-xs text-gray-500">năm</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Smart Recommendation */}
        <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-800">Gợi ý thông minh</span>
          </div>
          <p className="text-xs text-blue-700">
            Dựa trên chi tiêu hàng tháng 12,300,000 VND và thu nhập 25,000,000 VND, 
            bạn có thể tiết kiệm <strong>8,000,000 VND/tháng</strong>. 
            Gói 12 tháng sẽ giúp bạn có <strong>103,680,000 VND</strong> sau 1 năm!
          </p>
        </div>
      </Card>
    );
  }

  if (step === 'account_confirm') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
        <div className="text-center">
          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">✅ Xác nhận mở sổ tiết kiệm</h4>
        </div>
        
        <div className="space-y-3 bg-gray-50 p-3 rounded-lg">
          <div className="flex justify-between">
            <span>Sản phẩm:</span>
            <strong>{selectedProduct?.name}</strong>
          </div>
          <div className="flex justify-between">
            <span>Lãi suất:</span>
            <strong className="text-green-600">{selectedProduct?.rate}/năm</strong>
          </div>
          <div className="flex justify-between">
            <span>Số tiền gửi:</span>
            <strong>{formatCurrency(selectedProduct?.minAmount || 0)}</strong>
          </div>
          <div className="flex justify-between">
            <span>Lãi dự kiến:</span>
            <strong className="text-blue-600">
              {formatCurrency((selectedProduct?.minAmount || 0) * 0.062)}
            </strong>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onAction({ 
              type: 'TRIGGER_ACTION', 
              flowId, 
              payload: { actionName: 'goBack' }
            })}
          >
            Quay lại
          </Button>
          <Button 
            className="flex-1"
            onClick={() => onAction({ 
              type: 'TRIGGER_ACTION', 
              flowId, 
              payload: { actionName: 'confirmSavingsAccount' }
            })}
          >
            Xác nhận
          </Button>
        </div>
      </Card>
    );
  }

  switch (step) {
    case 'select_purpose':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">🎯 Mục tiêu tiết kiệm</h4>
            <p className="text-sm text-gray-600">Bạn đang tiết kiệm cho việc gì?</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {purposes?.map(p => (
              <Button 
                key={p.id} 
                variant="outline" 
                className="h-16 flex-col"
                onClick={() => onAction({ 
                  type: 'TRIGGER_ACTION', 
                  flowId, 
                  payload: { actionName: 'selectPurpose', data: { purpose: p.id, purposeName: p.name } }
                })}
              >
                <span className="text-2xl">{p.icon}</span>
                <span className="text-xs">{p.name}</span>
              </Button>
            ))}
          </div>
        </Card>
      );

    case 'input_amount':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <PiggyBank className="w-8 h-8 text-pink-500 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">{goalName}</h4>
            <p className="text-sm text-gray-600">Bạn muốn tiết kiệm bao nhiêu?</p>
          </div>
          <div className="flex gap-2">
            <Input 
              placeholder="VD: 50 triệu, 1 tỷ..."
              value={localAmount}
              onChange={handleAmountChange}
              onKeyDown={(e) => e.key === 'Enter' && handleAmountSubmit()}
            />
            <Button onClick={handleAmountSubmit}>OK</Button>
          </div>
          <p className="text-xs text-center text-gray-500">Bạn có thể dùng "triệu", "tr", "tỷ", "ti".</p>
        </Card>
      );

    case 'input_timeline':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3">
          <div className="text-center">
            <h4 className="font-semibold text-gray-800">Mục tiêu: {formatCurrency(targetAmount)}</h4>
            <p className="text-sm text-gray-600">Bạn dự định hoàn thành trong bao lâu (tháng)?</p>
          </div>
          <div className="flex gap-2">
            <Input 
              type="number"
              placeholder="VD: 12"
              value={localTimeline}
              onChange={(e) => setLocalTimeline(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onAction({ 
                type: 'TRIGGER_ACTION', 
                flowId, 
                payload: { actionName: 'setTimeline', data: { months: parseInt(localTimeline) } }
              })}
            />
            <Button onClick={() => onAction({ 
                type: 'TRIGGER_ACTION', 
                flowId, 
                payload: { actionName: 'setTimeline', data: { months: parseInt(localTimeline) } }
              })}>OK</Button>
          </div>
        </Card>
      );

    case 'confirm':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-4">
          <div className="text-center">
            <h4 className="font-semibold text-gray-800">🔄 Xác nhận mục tiêu</h4>
          </div>
          <div className="space-y-3 bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between"><span>Mục tiêu:</span> <strong>{goalName}</strong></div>
            <div className="flex justify-between"><span>Số tiền:</span> <strong className="text-green-600">{formatCurrency(targetAmount)}</strong></div>
            <div className="flex justify-between"><span>Thời gian:</span> <strong>{timeline} tháng</strong></div>
            <hr />
            <div className="flex justify-between"><span>Cần mỗi tháng:</span> <strong className="text-blue-600">{formatCurrency(monthlyContribution)}</strong></div>
          </div>
          <Button 
            className="w-full"
            onClick={() => onAction({ 
                type: 'TRIGGER_ACTION', 
                flowId, 
                payload: { actionName: 'confirmGoal' }
            })}
          >
            Tạo mục tiêu
          </Button>
        </Card>
      );

    case 'completed':
      return (
        <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3 text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
          <h4 className="font-semibold text-gray-800">Đã tạo mục tiêu thành công!</h4>
          <p className="text-sm text-gray-600">Chúng tôi đã chuyển bạn đến trang Tiết kiệm để theo dõi.</p>
        </Card>
      );

    default:
      return <div>Đang tải...</div>;
  }
}
