import React, { useState } from 'react';
import { Target, Calendar, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SavingsGoalCard({ data, onAction, messageId }) {
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');

    return (
        <div className="space-y-3">
            <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
                <Target className="w-5 h-5 text-green-500"/>
                Mục tiêu tiết kiệm: {data.goalName}
            </h3>
            <p className="text-sm text-gray-700">{data.initialPrompt}</p>
            <div className="space-y-3">
                <Input 
                    type="number"
                    placeholder="Bạn muốn tiết kiệm bao nhiêu?"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <Input 
                    type="date"
                    placeholder="Bạn định đi du lịch khi nào?"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>
            <Button variant="outline" className="w-full justify-start bg-white/80 border-gray-300">
                Tự động chuyển tiền hàng tháng
            </Button>
            <Button className="w-full gold-gradient text-white">
                <Check className="w-4 h-4 mr-2" /> Xác nhận mục tiêu
            </Button>
        </div>
    );
}