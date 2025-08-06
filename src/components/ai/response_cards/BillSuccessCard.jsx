import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Eye } from 'lucide-react';

export default function BillSuccessCard({ data, onAction }) {
  const { billCount } = data;

  return (
    <Card className="p-4 bg-green-50 border-2 border-green-200 shadow-lg w-full">
      <div className="text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
        <h3 className="font-semibold text-green-800 text-lg">Thiết lập thành công!</h3>
        <p className="text-sm text-green-700 mt-1">
          Đã thiết lập thanh toán tự động cho <span className="font-bold">{billCount}</span> hóa đơn
        </p>
      </div>

      <div className="bg-white p-3 rounded-lg my-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">🔌 Hóa đơn điện:</span>
          <span className="text-gray-900">Ngày 25 hàng tháng</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">📶 Cước internet:</span>
          <span className="text-gray-900">Ngày 25 hàng tháng</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">💧 Hóa đơn nước:</span>
          <span className="text-gray-900">Ngày 25 hàng tháng</span>
        </div>
      </div>

      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          💡 Hệ thống sẽ gửi thông báo trước 3 ngày và tự động thanh toán đúng hạn.
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <Button onClick={() => onAction('view_bill_schedule')} variant="outline" className="flex-1">
          <Eye className="w-4 h-4 mr-2" />
          Xem lịch thanh toán
        </Button>
        <Button 
          onClick={() => onAction('modify_auto_pay')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Chỉnh sửa lịch
        </Button>
      </div>
    </Card>
  );
}