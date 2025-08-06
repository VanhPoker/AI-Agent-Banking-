import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Wallet, Landmark, CreditCard } from 'lucide-react';

const accountIcons = {
  'Tài khoản chính': <Wallet className="w-5 h-5 text-blue-500" />,
  'Tiết kiệm': <Landmark className="w-5 h-5 text-green-500" />,
  'Thẻ tín dụng': <CreditCard className="w-5 h-5 text-red-500" />,
};

export default function BalanceInquiryCard({ data }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-yellow-500" />
        Thông tin số dư của bạn
      </h3>
      
      <div className="space-y-3">
        {data.accounts.map((account, index) => (
          <Card key={index} className="bg-white/70 border-0 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {accountIcons[account.name]}
                <div>
                  <p className="text-sm font-medium text-gray-800">{account.name}</p>
                  <p className="text-xs text-gray-600">{account.number}</p>
                </div>
              </div>
              <p className={`text-sm font-bold ${account.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                {formatCurrency(account.balance)}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Xu hướng số dư (7 ngày)</h4>
        <div className="h-28">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.trendData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tickFormatter={(val) => `${val}M`} tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <Tooltip formatter={(value) => [formatCurrency(value * 1000000), "Số dư"]} />
              <Line type="monotone" dataKey="balance" stroke="#FFD700" strokeWidth={2} dot={{ r: 4, fill: '#DAA520' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 pt-2 border-t border-gray-200">
        {data.followUp}
      </p>
      <Button variant="outline" className="w-full bg-white/80 border-gray-300">
        Xem chi tiết giao dịch
      </Button>
    </div>
  );
}