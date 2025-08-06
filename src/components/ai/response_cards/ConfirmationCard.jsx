import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export default function ConfirmationCard({ data, onAction }) {
  const { title, details, confirmText, cancelText } = data;
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-white border-2 border-blue-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span className="text-lg">🔄</span> {title}
      </h3>
      <div className="bg-gray-50 p-3 rounded-lg text-sm space-y-2 mb-4">
        {details.map(detail => (
          <div key={detail.label} className="flex justify-between">
            <span className="text-gray-600">{detail.label}:</span>
            <span className="font-medium text-gray-900">{typeof detail.value === 'number' ? formatCurrency(detail.value) : detail.value}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Button onClick={() => onAction('confirm', data)} className="flex-1 bg-green-500 hover:bg-green-600">
          <CheckCircle className="w-4 h-4 mr-1" />
          {confirmText}
        </Button>
        <Button onClick={() => onAction('cancel')} variant="outline" className="flex-1">
          <X className="w-4 h-4 mr-1" />
          {cancelText}
        </Button>
      </div>
    </Card>
  );
}