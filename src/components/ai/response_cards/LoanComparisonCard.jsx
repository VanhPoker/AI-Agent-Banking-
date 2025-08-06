import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, Car, User, Calculator } from 'lucide-react';

export default function LoanComparisonCard({ onAction }) {
  const [selectedLoan, setSelectedLoan] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [loanTerm, setLoanTerm] = useState('');

  const loanTypes = [
    {
      id: 'personal',
      name: 'Vay cá nhân',
      icon: User,
      rate: '12.5%',
      terms: ['1', '2', '3', '5'],
      maxAmount: '500M',
      color: 'text-blue-600'
    },
    {
      id: 'home',
      name: 'Vay mua nhà',
      icon: Home,
      rate: '8.5%',
      terms: ['5', '10', '15', '20', '25'],
      maxAmount: '10 tỷ',
      color: 'text-green-600'
    },
    {
      id: 'car',
      name: 'Vay mua xe',
      icon: Car,
      rate: '9.8%',
      terms: ['1', '2', '3', '5', '7'],
      maxAmount: '2 tỷ',
      color: 'text-orange-600'
    }
  ];

  const calculateMonthlyPayment = () => {
    if (!loanAmount || !selectedLoan || !loanTerm) return 0;
    const amount = parseInt(loanAmount);
    const loan = loanTypes.find(l => l.id === selectedLoan);
    if (!loan) return 0;
    
    const rate = parseFloat(loan.rate) / 100 / 12;
    const termMonths = parseInt(loanTerm) * 12;
    
    return Math.round((amount * rate * Math.pow(1 + rate, termMonths)) / (Math.pow(1 + rate, termMonths) - 1));
  };

  const selectedLoanType = loanTypes.find(l => l.id === selectedLoan);

  return (
    <Card className="p-4 bg-white border-2 border-gray-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-green-500" />
        So sánh khoản vay
      </h3>
      
      <div className="space-y-3 mb-4">
        {loanTypes.map((loan) => {
          const Icon = loan.icon;
          const isSelected = selectedLoan === loan.id;
          
          return (
            <div
              key={loan.id}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                isSelected ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => setSelectedLoan(loan.id)}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${loan.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{loan.name}</span>
                    <span className="text-sm font-semibold text-green-600">{loan.rate}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Thời hạn: {loan.terms[0]}-{loan.terms[loan.terms.length-1]} năm</span>
                    <span>Tối đa: {loan.maxAmount}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {selectedLoan && (
        <div className="space-y-3 mb-4">
          <div>
            <Label htmlFor="amount">Số tiền vay (VND)</Label>
            <Input
              id="amount"
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="VD: 100000000"
            />
          </div>
          
          <div>
            <Label>Thời hạn vay</Label>
            <Select value={loanTerm} onValueChange={setLoanTerm}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn thời hạn" />
              </SelectTrigger>
              <SelectContent>
                {selectedLoanType?.terms.map(term => (
                  <SelectItem key={term} value={term}>
                    {term} năm
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {loanAmount && loanTerm && (
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-800">Trả hàng tháng:</span>
                  <span className="font-bold text-green-800">
                    {calculateMonthlyPayment().toLocaleString('vi-VN')} VND
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700">Tổng tiền trả:</span>
                  <span className="font-semibold text-green-700">
                    {(calculateMonthlyPayment() * parseInt(loanTerm) * 12).toLocaleString('vi-VN')} VND
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700">Tổng lãi phải trả:</span>
                  <span className="font-semibold text-green-700">
                    {((calculateMonthlyPayment() * parseInt(loanTerm) * 12) - parseInt(loanAmount)).toLocaleString('vi-VN')} VND
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="flex gap-2">
        <Button 
          onClick={() => onAction('adjust_loan_amount')} 
          variant="outline" 
          className="flex-1"
        >
          Điều chỉnh
        </Button>
        <Button 
          onClick={() => onAction('apply_loan')} 
          className="flex-1 bg-green-500 hover:bg-green-600"
          disabled={!selectedLoan || !loanAmount || !loanTerm}
        >
          Đăng ký vay
        </Button>
      </div>
    </Card>
  );
}