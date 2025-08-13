import React from 'react';
import { Card } from "@/components/ui/card";
import { Landmark } from "lucide-react";
import { Button } from '@/components/ui/button';

export default function TaxWidgetComponent({ state, onAction, flowId }) {
  return (
    <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-3">
      <div className="flex items-center gap-3 mb-2">
        <Landmark className="w-6 h-6 text-purple-600" />
        <h4 className="font-semibold text-gray-800">🧾 Tư vấn Thuế TNCN</h4>
      </div>
      <p className="text-sm text-gray-600">
        Chúng tôi có thể giúp bạn kết nối với chuyên gia tư vấn thuế để lập kế hoạch và quyết toán thuế thu nhập cá nhân hiệu quả.
      </p>
      <Button variant="outline" className="w-full">
        Kết nối với chuyên gia
      </Button>
    </Card>
  );
}