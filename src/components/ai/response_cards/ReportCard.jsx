import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Eye, Mail } from 'lucide-react';

export default function ReportCard({ onAction }) {
  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <FileText className="w-5 h-5 text-green-500" />
        📄 Báo cáo tháng 7 đã sẵn sàng
      </h3>
      
      <div className="bg-gray-50 p-3 rounded-lg mb-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Tổng thu nhập:</span>
            <span className="font-medium text-green-600">31,000,000 VND</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tổng chi tiêu:</span>
            <span className="font-medium text-red-600">12,300,000 VND</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tiết kiệm:</span>
            <span className="font-medium text-blue-600">18,700,000 VND</span>
          </div>
          <div className="flex justify-between border-t pt-2">
            <span className="text-gray-600 font-medium">Tỷ lệ tiết kiệm:</span>
            <span className="font-semibold text-green-600">60.3%</span>
          </div>
        </div>
      </div>
      
      <div className="bg-green-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-green-800">
          🎉 <span className="font-semibold">Xuất sắc!</span> Bạn đã tiết kiệm được 60% thu nhập tháng này.
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_report_in_app')} 
          variant="outline" 
          className="flex-1"
        >
          <Eye className="w-4 h-4 mr-1" />
          Xem trong ứng dụng
        </Button>
        <Button 
          onClick={() => onAction('send_report_email')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
        >
          <Mail className="w-4 h-4 mr-1" />
          Nhận qua email
        </Button>
      </div>
    </Card>
  );
}