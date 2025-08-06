
import React, { useState, useEffect } from "react";
import { Account, Transaction } from "@/api/entities";
import { Bell, Search, User } from "lucide-react";
import AccountCard from "../components/dashboard/AccountCard";
import QuickActions from "../components/dashboard/QuickActions";
import ExpenseChart from "../components/dashboard/ExpenseChart";

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [account, setAccount] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const accounts = await Account.list();
      const transactions = await Transaction.list("-transaction_date", 5);
      
      setAccount(accounts[0] || null);
      setRecentTransactions(transactions);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      food: "🍜",
      transport: "🚗", 
      shopping: "🛒",
      entertainment: "🎬",
      utilities: "⚡",
      healthcare: "🏥",
      education: "📚",
      salary: "💰",
      other: "📝"
    };
    return icons[category] || "📝";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20 pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Chào buổi sáng! 👋</h1>
            <p className="text-gray-600">Quản lý tài chính thông minh</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 glass-effect rounded-full">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 glass-effect rounded-full">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 glass-effect rounded-full">
              <User className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Account Card */}
        <AccountCard 
          account={account}
          showBalance={showBalance}
          onToggleBalance={() => setShowBalance(!showBalance)}
        />
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <QuickActions />
      </div>

      {/* Charts & Analytics */}
      <div className="px-6 space-y-6">
        <ExpenseChart chartType="bar" />
        
        {/* Recent Transactions */}
        <div className="glass-effect smooth-shadow rounded-3xl p-6 border-0">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Giao dịch gần đây</h3>
          <div className="space-y-3">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-100 to-blue-100 rounded-full flex items-center justify-center text-lg">
                      {getCategoryIcon(transaction.category)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{transaction.description}</p>
                      <p className="text-xs text-gray-600">{transaction.merchant}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold text-sm ${
                      transaction.transaction_type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.transaction_type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-xs text-gray-600">
                      {new Date(transaction.transaction_date).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">💳</span>
                </div>
                <p className="text-gray-600">Chưa có giao dịch nào</p>
              </div>
            )}
          </div>
        </div>

        {/* Financial Tips */}
        <div className="glass-effect smooth-shadow rounded-3xl p-6 border-0 bg-gradient-to-r from-yellow-50 to-blue-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">💡 Gợi ý tài chính</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white/60 rounded-2xl">
              <span className="text-2xl">🎯</span>
              <div>
                <p className="font-medium text-gray-900 text-sm">Mục tiêu tiết kiệm</p>
                <p className="text-xs text-gray-600">Hãy trích 20% thu nhập vào quỹ an toàn</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/60 rounded-2xl">
              <span className="text-2xl">📈</span>
              <div>
                <p className="font-medium text-gray-900 text-sm">Đầu tư thông minh</p>
                <p className="text-xs text-gray-600">Xem xét gửi tiết kiệm có kỳ hạn 6 tháng</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
