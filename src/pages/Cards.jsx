import React from "react";
import { CreditCard, Plus, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Cards() {
  const cards = [
    {
      id: 1,
      name: "Thẻ tín dụng PVCombank",
      number: "**** **** **** 1234",
      type: "VISA",
      balance: 15000000,
      limit: 50000000,
      color: "gold-gradient"
    },
    {
      id: 2,
      name: "Thẻ ghi nợ",
      number: "**** **** **** 5678",
      type: "MASTERCARD",
      balance: 46800000,
      color: "bg-gradient-to-r from-blue-500 to-purple-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20 px-6 py-12">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quản lý thẻ</h1>
            <p className="text-gray-600">Thẻ của bạn</p>
          </div>
          <Button className="gold-gradient rounded-full">
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          {cards.map((card, index) => (
            <Card key={card.id} className="glass-effect border-0 smooth-shadow overflow-hidden">
              <div className={`${card.color} p-6 text-white relative`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full transform translate-x-8 -translate-y-8"></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-sm opacity-90">{card.name}</p>
                    <p className="text-lg font-mono mt-2">{card.number}</p>
                  </div>
                  <p className="text-lg font-bold">{card.type}</p>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs opacity-80">Số dư khả dụng</p>
                    <p className="text-xl font-bold">
                      {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                      }).format(card.balance)}
                    </p>
                  </div>
                  <CreditCard className="w-8 h-8 opacity-80" />
                </div>

                {card.limit && (
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <div className="flex justify-between text-sm">
                      <span>Hạn mức: {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                      }).format(card.limit)}</span>
                      <span>{Math.round((card.balance / card.limit) * 100)}% đã sử dụng</span>
                    </div>
                  </div>
                )}
              </div>

              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-3">
                  <button className="flex flex-col items-center p-3 glass-effect rounded-xl border-0">
                    <Eye className="w-5 h-5 text-gray-600 mb-1" />
                    <span className="text-xs text-gray-600">Chi tiết</span>
                  </button>
                  <button className="flex flex-col items-center p-3 glass-effect rounded-xl border-0">
                    <CreditCard className="w-5 h-5 text-gray-600 mb-1" />
                    <span className="text-xs text-gray-600">Khóa thẻ</span>
                  </button>
                  <button className="flex flex-col items-center p-3 glass-effect rounded-xl border-0">
                    <Plus className="w-5 h-5 text-gray-600 mb-1" />
                    <span className="text-xs text-gray-600">Cài đặt</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 glass-effect rounded-3xl p-6 border-0">
          <h3 className="font-semibold text-gray-900 mb-4">Dịch vụ thẻ</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 hover:bg-white/50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <Plus className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">Mở thẻ mới</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-white/50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium text-gray-900">Báo mất thẻ</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}