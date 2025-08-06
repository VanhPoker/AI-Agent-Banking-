import React from "react";
import { Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import BalanceInquiryCard from './cards/BalanceInquiryCard';
import ExpenseAnalysisCard from './cards/ExpenseAnalysisCard';
import FraudActionCard from './cards/FraudActionCard';
import TransferCard from './cards/TransferCard';
import CreditScoreCard from './cards/CreditScoreCard';
import SavingsGoalCard from './cards/SavingsGoalCard';

const componentMap = {
  balance_inquiry: BalanceInquiryCard,
  expense_analysis: ExpenseAnalysisCard,
  fraud_alert: FraudActionCard,
  transfer_flow: TransferCard,
  credit_score: CreditScoreCard,
  savings_goal: SavingsGoalCard,
};

export default function MessageBubble({ message, onAction }) {
  const { sender, message_type, data, message: text, id } = message;
  const isUser = sender === "user";

  const CardComponent = componentMap[message_type];

  // A simple text card for scenarios without a dedicated visual component yet.
  const TextCard = ({ data }) => (
    <div className="space-y-2">
      {data?.title && <h3 className="font-semibold text-gray-800">{data.title}</h3>}
      {data?.lines && Array.isArray(data.lines) && data.lines.map((line, index) => (
        <p key={index} className="text-sm text-gray-700">{line}</p>
      ))}
      {data?.buttons && Array.isArray(data.buttons) && (
        <div className="flex flex-wrap gap-2 pt-2">
          {data.buttons.map((btn, index) => (
             <Button key={index} variant="outline" size="sm" className="bg-white/80 border-gray-300">
               {btn}
             </Button>
          ))}
        </div>
      )}
    </div>
  );
  
  const FinalCardComponent = CardComponent || (data ? TextCard : null);

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
        isUser ? 'bg-blue-500' : 'gold-gradient'
      }`}>
        {isUser ? 
          <User className="w-4 h-4 text-white" /> : 
          <Bot className="w-4 h-4 text-white" />
        }
      </div>
      
      <div className={`max-w-xs lg:max-w-md ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`rounded-2xl p-3 ${
          isUser 
            ? 'bg-blue-500 text-white' 
            : 'glass-effect border-0'
        }`}>
          {FinalCardComponent ? (
            <FinalCardComponent data={data} onAction={onAction} messageId={id} />
          ) : (
            <p className="text-sm">{text}</p>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1 px-2">
          {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}