import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CreditScoreCard({ data }) {
  const getScoreColor = (score) => {
    if (score < 600) return 'text-red-500';
    if (score < 750) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getScoreDescription = (score) => {
    if (score < 600) return 'Cần cải thiện';
    if (score < 750) return 'Tốt';
    return 'Rất tốt';
  };
  
  const circumference = 30 * 2 * Math.PI;
  const offset = circumference - (data.score - 300) / (850 - 300) * circumference;

  return (
    <div className="space-y-3 text-center">
      <h3 className="text-base font-semibold text-gray-800">🏅 Điểm tín dụng của bạn</h3>
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
          <circle
            className={getScoreColor(data.score)}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${getScoreColor(data.score)}`}>{data.score}</span>
          <span className="text-sm font-medium text-gray-600">{getScoreDescription(data.score)}</span>
        </div>
      </div>
      <p className="text-sm text-gray-600">{data.voiceResponse}</p>
      <Button variant="outline" className="w-full bg-white/80 border-gray-300">
        Xem mẹo để cải thiện
      </Button>
    </div>
  );
}