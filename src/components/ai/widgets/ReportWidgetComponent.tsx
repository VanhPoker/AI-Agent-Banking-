import React, { useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { FileText, Download, Mail, CheckCircle, Loader } from "lucide-react";

export default function ReportWidgetComponent({ state, onAction, flowId }) {
  const { step, reportData, reportType } = state;

  useEffect(() => {
    if (step === 'generating' && !reportData.period) {
      onAction({ type: 'TRIGGER_ACTION', flowId, payload: { actionName: 'init' } });
    }
  }, [step, reportData, onAction, flowId]);

  const formatCurrency = (num) => new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(num);

  if (step === 'generating') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3 text-center">
        <Loader className="w-8 h-8 text-blue-500 mx-auto animate-spin" />
        <h4 className="font-semibold text-gray-800">📄 Đang tạo báo cáo...</h4>
        <p className="text-sm text-gray-600">Vui lòng đợi trong giây lát</p>
      </Card>
    );
  }

  if (step === 'ready') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-3">
        <div className="text-center">
          <FileText className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-800">📊 Báo cáo {reportData.period}</h4>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 p-3 rounded-lg space-y-2">
          <div className="flex justify-between">
            <span>Thu nhập:</span>
            <strong className="text-green-600">{formatCurrency(reportData.totalIncome)}</strong>
          </div>
          <div className="flex justify-between">
            <span>Chi tiêu:</span>
            <strong className="text-red-600">{formatCurrency(reportData.totalExpense)}</strong>
          </div>
          <div className="flex justify-between border-t pt-2">
            <span>Tiết kiệm:</span>
            <strong className="text-blue-600">{formatCurrency(reportData.netSavings)}</strong>
          </div>
        </div>

        {/* Top Categories */}
        <div>
          <h6 className="text-sm font-semibold text-gray-700 mb-2">Chi tiêu hàng đầu</h6>
          {reportData.topCategories?.map((category, index) => (
            <div key={index} className="flex justify-between items-center py-1">
              <span className="text-sm">{category.name}</span>
              <div className="text-right">
                <span className="text-sm font-medium">{formatCurrency(category.amount)}</span>
                <span className="text-xs text-gray-500 ml-1">({category.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div>
          <h6 className="text-sm font-semibold text-gray-700 mb-2">📈 Phân tích</h6>
          {reportData.insights?.map((insight, index) => (
            <p key={index} className="text-xs text-gray-600 mb-1">• {insight}</p>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-1" />
            Tải về
          </Button>
          <Button 
            size="sm" 
            className="flex-1"
            onClick={() => onAction({ 
              type: 'TRIGGER_ACTION', 
              flowId, 
              payload: { actionName: 'sendReport' }
            })}
          >
            <Mail className="w-4 h-4 mr-1" />
            Gửi email
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'sent') {
    return (
      <Card className="p-4 bg-white/90 border-0 w-full max-w-sm space-y-3 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
        <h4 className="font-semibold text-gray-800">Đã gửi báo cáo!</h4>
        <p className="text-sm text-gray-600">
          Báo cáo đã được gửi đến email của bạn.
        </p>
      </Card>
    );
  }

  return <div>Đang tải...</div>;
}