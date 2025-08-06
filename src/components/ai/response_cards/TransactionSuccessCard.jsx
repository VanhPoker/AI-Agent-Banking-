import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Home } from 'lucide-react';
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function TransactionSuccessCard({ data, onAction }) {
  const { message, newBalance } = data;
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  return (
    <Card className="p-4 bg-green-50 border-2 border-green-200 shadow-lg w-full">
      <div className="text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
        <h3 className="font-semibold text-green-800 text-lg">{message}</h3>
        {newBalance && (
          <p className="text-sm text-green-700 mt-1">
            Số dư mới: <span className="font-bold">{formatCurrency(newBalance)}</span>
          </p>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 mt-4">
        <Button onClick={() => onAction('view_receipt')} variant="outline" className="flex-1">
          Xem chi tiết giao dịch
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
        <Link to={createPageUrl("Dashboard")} className="flex-1">
          <Button variant="ghost" className="w-full">
            <Home className="w-4 h-4 mr-2" />
            Quay lại trang chính
          </Button>
        </Link>
      </div>
    </Card>
  );
}