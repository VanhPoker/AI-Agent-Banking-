import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Info } from 'lucide-react';

export default function PromotionCard({ onAction }) {
  return (
    <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 shadow-lg w-full">
      <h3 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
        <Gift className="w-5 h-5 text-purple-600" />
        🎉 Chúc mừng sinh nhật!
      </h3>
      
      <div className="bg-white p-3 rounded-lg mb-4">
        <div className="text-center">
          <div className="text-4xl mb-2">🎂</div>
          <p className="text-sm text-gray-700 mb-2">
            Chúc mừng sinh nhật! Bạn nhận được ưu đãi đặc biệt:
          </p>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-lg">
            <p className="font-semibold">Miễn phí chuyển khoản quốc tế</p>
            <p className="text-sm">Trong 30 ngày</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-purple-700 mb-4">
        <div className="flex items-center gap-2">
          <span>✨</span>
          <span>Không giới hạn số lần giao dịch</span>
        </div>
        <div className="flex items-center gap-2">
          <span>⏰</span>
          <span>Có hiệu lực đến 18/08/2024</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🌍</span>
          <span>Áp dụng cho tất cả quốc gia</span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_promotion_details')} 
          variant="outline" 
          className="flex-1 border-purple-300 text-purple-700"
        >
          <Info className="w-4 h-4 mr-1" />
          Xem chi tiết
        </Button>
        <Button 
          onClick={() => onAction('activate_promotion')} 
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
        >
          Dùng ngay
        </Button>
      </div>
    </Card>
  );
}