import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle } from 'lucide-react';

export default function SavingsGoalCard({ onAction }) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState({ amount: '', date: '', auto: false });

  const handleNext = () => setStep(step + 1);

  if (step === 4) {
    return (
       <Card className="p-4 bg-green-50 border-2 border-green-200 shadow-lg w-full">
        <div className="text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
          <h3 className="font-semibold text-green-800">Tuyệt vời!</h3>
          <p className="text-sm text-green-700">Mục tiêu tiết kiệm du lịch đã được thiết lập. Hãy bắt đầu hành trình của bạn!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span className="text-lg">🌴</span> Lập kế hoạch tiết kiệm
      </h3>
      
      {step === 1 && (
        <div className="space-y-2">
          <Label htmlFor="amount">1. Bạn muốn tiết kiệm bao nhiêu?</Label>
          <Input id="amount" type="number" placeholder="VD: 50,000,000 VND" />
          <Button onClick={handleNext} className="w-full mt-2">Tiếp tục</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-2">
          <Label htmlFor="date">2. Bạn định đi du lịch khi nào?</Label>
          <Input id="date" type="date" />
          <Button onClick={handleNext} className="w-full mt-2">Tiếp tục</Button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">3. Bạn có muốn tự động chuyển tiền vào tài khoản tiết kiệm không?</p>
          <div className="flex gap-2">
            <Button onClick={handleNext} className="flex-1 bg-green-500 hover:bg-green-600">Có, tự động</Button>
            <Button onClick={handleNext} variant="outline" className="flex-1">Để sau</Button>
          </div>
        </div>
      )}
    </Card>
  );
}