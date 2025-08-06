import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Search, 
  Filter, 
  Download, 
  Calendar as CalendarIcon,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft
} from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

const transactionHistory = [
  {
    id: 'TXN20240715001',
    date: new Date('2024-07-15T10:30:00'),
    type: 'transfer',
    description: 'Chuyển tiền cho Nguyễn Văn A',
    amount: -1000000,
    balance: 45800000,
    status: 'completed'
  },
  {
    id: 'TXN20240714002',
    date: new Date('2024-07-14T15:20:00'),
    type: 'expense',
    description: 'Thanh toán tại Starbucks',
    amount: -250000,
    balance: 46800000,
    status: 'completed'
  },
  {
    id: 'TXN20240713003',
    date: new Date('2024-07-13T09:00:00'),
    type: 'income',
    description: 'Lương tháng 7',
    amount: 25000000,
    balance: 47050000,
    status: 'completed'
  },
  {
    id: 'TXN20240712004',
    date: new Date('2024-07-12T14:45:00'),
    type: 'expense',
    description: 'Rút tiền ATM',
    amount: -2000000,
    balance: 22050000,
    status: 'completed'
  },
  {
    id: 'TXN20240711005',
    date: new Date('2024-07-11T11:15:00'),
    type: 'transfer',
    description: 'Nhận tiền từ Trần Thị B',
    amount: 500000,
    balance: 24050000,
    status: 'completed'
  }
];

export default function History() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'income': return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'expense': return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'transfer': return <ArrowRightLeft className="w-4 h-4 text-blue-600" />;
      default: return <ArrowRightLeft className="w-4 h-4 text-gray-600" />;
    }
  };

  const getAmountColor = (amount) => {
    if (amount > 0) return 'text-green-600';
    if (amount < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const filteredTransactions = transactionHistory.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || transaction.type === selectedType;
    // Add date filtering logic here if needed
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Lịch sử giao dịch</h1>
            <p className="text-gray-600">Xem và quản lý các giao dịch của bạn</p>
          </div>
          <Button className="gold-gradient text-white">
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
        </div>

        {/* Filters */}
        <Card className="p-6 shadow-luxury border-0 mb-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm giao dịch..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Loại giao dịch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="income">Thu nhập</SelectItem>
                <SelectItem value="expense">Chi tiêu</SelectItem>
                <SelectItem value="transfer">Chuyển tiền</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, "dd/MM", { locale: vi })} -{" "}
                        {format(dateRange.to, "dd/MM", { locale: vi })}
                      </>
                    ) : (
                      format(dateRange.from, "dd/MM/yyyy", { locale: vi })
                    )
                  ) : (
                    <span>Chọn ngày</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>

            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Bộ lọc
            </Button>
          </div>
        </Card>

        {/* Transaction List */}
        <Card className="shadow-luxury border-0">
          <div className="divide-y divide-gray-100">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{format(transaction.date, 'dd/MM/yyyy HH:mm', { locale: vi })}</span>
                        <span>ID: {transaction.id}</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Thành công
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-semibold ${getAmountColor(transaction.amount)}`}>
                      {transaction.amount > 0 ? '+' : ''}
                      {formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-sm text-gray-500">
                      Số dư: {formatCurrency(transaction.balance)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}