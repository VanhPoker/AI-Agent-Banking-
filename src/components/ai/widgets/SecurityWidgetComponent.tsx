import React, { useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle } from "lucide-react";

export default function SecurityWidgetComponent({ state, onAction, flowId }) {
  const { step, alerts } = state;

  useEffect(() => {
    if (step === 'overview' && alerts.length === 0) {
      onAction({ type: 'TRIGGER_ACTION', flowId, payload: { actionName: 'init' } });
    }
  }, [step, alerts, onAction, flowId]);

  const severityStyles = {
    high: 'border-red-500 bg-red-50 text-red-700',
    medium: 'border-yellow-500 bg-yellow-50 text-yellow-700'
  };

  return (
    <Card className="p-4 bg-white/90 border-0 w-full max-w-md space-y-3">
      <div className="flex items-center gap-3 mb-2">
        <Shield className="w-6 h-6 text-blue-600" />
        <h4 className="font-semibold text-gray-800">🛡️ Cảnh báo bảo mật</h4>
      </div>
      
      <div className="space-y-2">
        {alerts?.map(alert => (
          <div key={alert.id} className={`p-3 border-l-4 rounded ${severityStyles[alert.severity]}`}>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 mt-0.5" />
              <div>
                <p className="font-medium text-sm">{alert.description}</p>
                <p className="text-xs opacity-80">{alert.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button variant="outline" className="w-full">Xem lại tất cả hoạt động</Button>
    </Card>
  );
}