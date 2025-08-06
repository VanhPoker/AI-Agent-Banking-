import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, Phone, Unlock } from 'lucide-react';

export default function SecurityAlertCard({ onAction }) {
  return (
    <Card className="p-4 bg-red-50 border-2 border-red-200 shadow-lg w-full">
      <h3 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-600" />
        ⚠️ Giao dịch bất thường
      </h3>
      
      <div className="bg-white p-3 rounded-lg mb-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Thời gian:</span>
            <span className="font-medium">15:30 - 18/07/2024</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Số tiền:</span>
            <span className="font-semibold text-red-600">5,000,000 VND</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Merchant:</span>
            <span className="font-medium">Cửa hàng điện tử XYZ</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Địa điểm:</span>
            <span className="font-medium">TP. Hồ Chí Minh</span>
          </div>
        </div>
      </div>
      
      <p className="text-sm text-red-700 mb-4">
        Giao dịch này vượt quá mức chi tiêu bình thường của bạn. Vui lòng xác nhận.
      </p>
      
      <div className="space-y-2">
        <Button 
          onClick={() => onAction('confirm_transaction')} 
          className="w-full bg-green-500 hover:bg-green-600"
        >
          <Unlock className="w-4 h-4 mr-2" />
          Xác nhận - Đây là giao dịch của tôi
        </Button>
        <Button 
          onClick={() => onAction('report_fraud')} 
          variant="outline" 
          className="w-full border-red-300 text-red-700 hover:bg-red-50"
        >
          <Shield className="w-4 h-4 mr-2" />
          Báo cáo gian lận
        </Button>
        <Button 
          onClick={() => onAction('contact_support')} 
          variant="outline" 
          className="w-full"
        >
          <Phone className="w-4 h-4 mr-2" />
          Liên hệ hỗ trợ
        </Button>
      </div>
    </Card>
  );
}