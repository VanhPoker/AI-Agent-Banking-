import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, Send, PiggyBank, CreditCard, Video, MessageCircle } from 'lucide-react';

export default function HelpCard({ onAction }) {
  const helpTopics = [
    { id: 'transfer', name: 'Chuyển tiền', icon: Send, color: 'text-blue-600' },
    { id: 'savings', name: 'Gửi tiết kiệm', icon: PiggyBank, color: 'text-green-600' },
    { id: 'cards', name: 'Quản lý thẻ', icon: CreditCard, color: 'text-purple-600' }
  ];

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-blue-500" />
        🤝 Bạn cần giúp đỡ với tính năng nào?
      </h3>
      
      <div className="space-y-3 mb-4">
        {helpTopics.map((topic) => {
          const Icon = topic.icon;
          return (
            <Button
              key={topic.id}
              variant="outline"
              className="w-full justify-start text-left h-auto p-3"
              onClick={() => onAction('get_help', { topic: topic.id })}
            >
              <Icon className={`w-5 h-5 mr-3 ${topic.color}`} />
              <span className="font-medium">{topic.name}</span>
            </Button>
          );
        })}
      </div>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-blue-800">
          💡 <span className="font-semibold">Gợi ý:</span> Bạn cũng có thể xem video hướng dẫn hoặc chat trực tiếp với nhân viên hỗ trợ.
        </p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('view_tutorial_videos')} 
          variant="outline" 
          className="flex-1"
        >
          <Video className="w-4 h-4 mr-1" />
          Xem hướng dẫn
        </Button>
        <Button 
          onClick={() => onAction('contact_support')} 
          className="flex-1 bg-blue-500 hover:bg-blue-600"
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          Liên hệ hỗ trợ
        </Button>
      </div>
    </Card>
  );
}