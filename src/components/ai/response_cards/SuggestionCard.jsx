import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Check, X } from 'lucide-react';

export default function SuggestionCard({ data, onAction }) {
  const { title, message, actions } = data;

  return (
    <Card className="p-4 bg-white border-2 border-blue-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
        <Bell className="w-5 h-5 text-blue-500" /> {title}
      </h3>
      <p className="text-sm text-gray-600 mb-4">{message}</p>
      <div className="flex gap-2">
        {actions.map((action, index) => (
          <Button
            key={index}
            onClick={() => onAction(action.actionName)}
            className={`flex-1 ${action.isPrimary ? 'bg-green-500 hover:bg-green-600' : ''}`}
            variant={action.isPrimary ? 'default' : 'outline'}
          >
            {action.icon === 'check' && <Check className="w-4 h-4 mr-1" />}
            {action.icon === 'x' && <X className="w-4 h-4 mr-1" />}
            {action.label}
          </Button>
        ))}
      </div>
    </Card>
  );
}