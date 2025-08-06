import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, User, Search, History, Banknote, Landmark } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const recentPayees = [
    { name: 'Nguyễn Văn A', accountNumber: '123456789', bank: 'PVCombank' },
    { name: 'Lê Thị B', accountNumber: '987654321', bank: 'Vietcombank' },
    { name: 'Trần Văn C', accountNumber: '112233445', bank: 'Techcombank' },
    { name: 'Công ty ABC', accountNumber: '556677889', bank: 'ACB' },
];


export default function TransferFormCard({ onAction }) {
  const [step, setStep] = useState(1); // 1: select recipient, 2: enter amount
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    recipient: '',
    accountNumber: '',
    amount: '',
    note: ''
  });

  const handleSelectPayee = (payee) => {
    setFormData({ ...formData, recipient: payee.name, accountNumber: payee.accountNumber });
    setStep(2);
  };
  
  const filteredPayees = recentPayees.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.accountNumber.includes(searchQuery)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.recipient && formData.amount) {
      onAction('submit_transfer', formData);
    }
  };

  return (
    <Card className="p-4 bg-white border-2 border-blue-100 shadow-lg w-full">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Send className="w-5 h-5 text-blue-500" />
        Chuyển tiền
      </h3>
      
      {step === 1 && (
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="history"><History className="w-4 h-4 mr-1"/>Lịch sử</TabsTrigger>
            <TabsTrigger value="internal"><Banknote className="w-4 h-4 mr-1"/>Nội bộ</TabsTrigger>
            <TabsTrigger value="external"><Landmark className="w-4 h-4 mr-1"/>Liên ngân hàng</TabsTrigger>
          </TabsList>
          <TabsContent value="history" className="mt-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input 
                placeholder="Tìm trong danh sách nhận..." 
                className="pl-10"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {filteredPayees.map(payee => (
                <button 
                  key={payee.accountNumber}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg"
                  onClick={() => handleSelectPayee(payee)}
                >
                  <p className="font-medium">{payee.name}</p>
                  <p className="text-sm text-gray-600">STK: {payee.accountNumber} - {payee.bank}</p>
                </button>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="internal" className="mt-4 text-center text-sm text-gray-500">
            Tính năng đang được phát triển.
          </TabsContent>
           <TabsContent value="external" className="mt-4 text-center text-sm text-gray-500">
            Tính năng đang được phát triển.
          </TabsContent>
        </Tabs>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Người nhận</Label>
            <div className="p-3 bg-gray-100 rounded-md">
              <p className="font-semibold">{formData.recipient}</p>
              <p className="text-sm text-gray-600">{formData.accountNumber}</p>
            </div>
             <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setStep(1)}>
              Chọn người khác
            </Button>
          </div>
          
          <div>
            <Label htmlFor="amount">Số tiền (VND) *</Label>
            <Input
              id="amount"
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              placeholder="VD: 1000000"
              required
              autoFocus
            />
          </div>
          
          <div>
            <Label htmlFor="note">Ghi chú</Label>
            <Textarea
              id="note"
              value={formData.note}
              onChange={(e) => setFormData({...formData, note: e.target.value})}
              placeholder="Nội dung chuyển khoản"
              className="h-20"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-blue-500 hover:bg-blue-600"
            disabled={!formData.amount}
          >
            Tiếp tục
          </Button>
        </form>
      )}
    </Card>
  );
}