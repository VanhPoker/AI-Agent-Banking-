import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Clock } from 'lucide-react';

export default function ReminderCard({ onAction }) {
  const [reminderData, setReminderData] = useState({
    type: 'electricity',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 25).toISOString().split('T')[0], // Default to 25th of next month
    time: '09:00'
  });

  const billTypes = [
    { value: 'electricity', label: 'Hóa đơn điện' },
    { value: 'water', label: 'Hóa đơn nước' },
    { value: 'internet', label: 'Cước internet' },
    { value: 'phone', label: 'Cước điện thoại' }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Bell className="w-5 h-5 text-orange-500" />
        🔔 Nhắc nhở thanh toán
      </h3>
      
      <div className="space-y-4 mb-4">
        <div>
          <Label>Loại hóa đơn</Label>
          <Select 
            value={reminderData.type} 
            onValueChange={(value) => setReminderData({...reminderData, type: value})}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {billTypes.map(bill => (
                <SelectItem key={bill.value} value={bill.value}>
                  {bill.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="date">Ngày nhắc nhở</Label>
          <Input
            id="date"
            type="date"
            value={reminderData.date}
            onChange={(e) => setReminderData({...reminderData, date: e.target.value})}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        <div>
          <Label htmlFor="time">Thời gian</Label>
          <Input
            id="time"
            type="time"
            value={reminderData.time}
            onChange={(e) => setReminderData({...reminderData, time: e.target.value})}
          />
        </div>
      </div>
      
      <div className="bg-orange-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-orange-800">
          <Clock className="w-4 h-4 inline mr-1" />
          Nhắc nhở sẽ được gửi vào {reminderData.time} ngày{' '}
          {reminderData.date ? new Date(reminderData.date).toLocaleDateString('vi-VN') : '___'}
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('edit_reminder')} 
          variant="outline" 
          className="flex-1"
        >
          Chỉnh sửa
        </Button>
        <Button 
          onClick={() => onAction('setup_reminder', reminderData)} 
          className="flex-1 bg-orange-500 hover:bg-orange-600"
          disabled={!reminderData.date}
        >
          Xác nhận
        </Button>
      </div>
    </Card>
  );
}