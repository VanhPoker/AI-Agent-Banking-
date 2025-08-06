import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, HelpCircle } from 'lucide-react';

export default function DisambiguationCard({ data, onAction }) {
  const { title, options } = data;

  return (
    <Card className="p-4 bg-white border-2 border-yellow-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-yellow-500" /> {title}
      </h3>
      <div className="space-y-2">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            className="w-full justify-start text-left h-auto"
            onClick={() => onAction('select_option', option)}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <UserCheck className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{option.name}</p>
                <p className="text-xs text-gray-500">STK: ...{option.accountNumber.slice(-4)}</p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </Card>
  );
}