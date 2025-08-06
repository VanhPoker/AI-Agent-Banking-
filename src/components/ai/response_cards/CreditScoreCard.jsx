import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, ArrowRight } from 'lucide-react';

export default function CreditScoreCard({ data, onAction }) {
  const { score, level } = data;
  const getScoreColor = (score) => {
    if (score >= 700) return 'text-green-500';
    if (score >= 600) return 'text-yellow-500';
    return 'text-red-500';
  };
  const scorePercentage = (score - 300) / (850 - 300) * 100;

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Award className="w-5 h-5 text-purple-500" /> Điểm tín dụng
      </h3>
      <div className="text-center my-4">
        <p className={`text-5xl font-bold ${getScoreColor(score)}`}>{score}</p>
        <p className={`text-lg font-semibold ${getScoreColor(score)}`}>{level}</p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2.5 rounded-full" style={{ width: `${scorePercentage}%` }}></div>
      </div>
      <Button onClick={() => onAction('improve_score')} variant="outline" className="w-full">
        Xem mẹo cải thiện điểm
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
}