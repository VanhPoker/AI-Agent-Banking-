import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function FraudActionCard({ data }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="border-red-500 bg-red-50/50 p-4">
      <div className="flex items-start gap-3">
        <ShieldAlert className="w-8 h-8 text-red-600 flex-shrink-0" />
        <div>
          <h3 className="font-bold text-red-700">{data.title}</h3>
          <p className="text-sm text-red-900 mt-1">
            Giao dịch mua sắm <span className="font-semibold">{formatCurrency(data.transaction.amount)}</span> tại <span className="font-semibold">{data.transaction.merchant}</span>.
          </p>
          <p className="text-sm text-red-900 mt-2">
            {data.userResponse === 'Không' ? "🔒 Thẻ của bạn đã được khóa tạm thời." : ""}
          </p>
          <div className="mt-4 space-y-2">
            <h4 className="text-sm font-semibold text-gray-800">Vui lòng chọn hành động tiếp theo:</h4>
            {data.options.map((option, index) => (
              <Button key={index} variant="outline" className="w-full justify-start bg-white/80 border-gray-300">
                {option}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}