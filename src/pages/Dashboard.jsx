import React, { useState, useEffect } from 'react';
import { Account, Transaction } from '@/api/entities';
import AccountCard from '../components/dashboard/AccountCard';
import QuickActions from '../components/dashboard/QuickActions';
import ExpenseChart from '../components/dashboard/ExpenseChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import AIAssistant from '../components/ai/AIAssistant';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, DollarSign, PiggyBank, Eye, EyeOff } from 'lucide-react';

export default function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [showBalance, setShowBalance] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [chartType, setChartType] = useState('pie');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const accountsData = await Account.list();
      setAccounts(accountsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleQuickAction = (action) => {
    console.log('Quick action clicked:', action);
    // Implement navigation or action handling
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="px-6 py-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Xin chào! 👋</h1>
              <p className="text-gray-600">Chào mừng trở lại với PVCombank</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowBalance(!showBalance)}
                className="flex items-center gap-2"
              >
                {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showBalance ? 'Ẩn số dư' : 'Hiện số dư'}
              </Button>
              <div className="text-right">
                <p className="text-sm text-gray-500">Hôm nay</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date().toLocaleDateString('vi-VN', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {accounts.length > 0 ? (
            accounts.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                showBalance={showBalance}
                onToggleBalance={() => setShowBalance(!showBalance)}
              />
            ))
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:col-span-2 lg:col-span-3">
              {/* Sample accounts for demo */}
              <AccountCard
                account={{
                  id: 1,
                  account_number: '88812345678',
                  account_type: 'checking',
                  balance: 46800000,
                  is_primary: true
                }}
                showBalance={showBalance}
                onToggleBalance={() => setShowBalance(!showBalance)}
              />
              <AccountCard
                account={{
                  id: 2,
                  account_number: '88887654321',
                  account_type: 'savings',
                  balance: 25000000,
                  is_primary: false
                }}
                showBalance={showBalance}
                onToggleBalance={() => setShowBalance(!showBalance)}
              />
              <AccountCard
                account={{
                  id: 3,
                  account_number: '55551234567',
                  account_type: 'credit',
                  balance: -5000000,
                  is_primary: false
                }}
                showBalance={showBalance}
                onToggleBalance={() => setShowBalance(!showBalance)}
              />
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 shadow-luxury border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Thu nhập tháng</p>
                <p className="text-lg font-bold text-gray-900">
                  {showBalance ? '+31M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 shadow-luxury border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Chi tiêu tháng</p>
                <p className="text-lg font-bold text-gray-900">
                   {showBalance ? '-12.3M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 shadow-luxury border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Lợi nhuận</p>
                <p className={`text-lg font-bold ${showBalance ? 'text-green-600' : 'text-gray-900'}`}>
                  {showBalance ? '+18.7M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 shadow-luxury border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <PiggyBank className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Tiết kiệm</p>
                <p className="text-lg font-bold text-gray-900">
                  {showBalance ? '25M' : '••••'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <QuickActions onActionClick={handleQuickAction} />
        </div>

        {/* Charts and Transactions */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={chartType === 'pie' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('pie')}
              >
                Chi tiêu theo loại
              </Button>
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('bar')}
              >
                Thu chi theo tháng
              </Button>
            </div>
            <ExpenseChart chartType={chartType} />
          </div>
          <RecentTransactions />
        </div>
      </div>

      {/* AI Assistant */}
      <AIAssistant 
        isOpen={isAIOpen} 
        onToggle={() => setIsAIOpen(!isAIOpen)} 
      />
    </div>
  );
}