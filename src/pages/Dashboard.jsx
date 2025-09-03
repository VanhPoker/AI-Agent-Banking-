import React, { useState, useEffect } from 'react'
import AccountCard from '../components/dashboard/AccountCard'
import QuickActions from '../components/dashboard/QuickActions'
import ExpenseChart from '../components/dashboard/ExpenseChart'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PiggyBank,
  Eye,
  EyeOff,
  Send,
  QrCode,
  ArrowRightLeft,
  MoreHorizontal
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { createPageUrl } from '@/utils'
import { useUserAccounts } from '@/hooks/useUserAccounts'
import { useToast } from '@/components/ui/use-toast'
import pvcombankLogo from '/logo/icon-pvcombank.png' // Đảm bảo file logo nằm trong public/logo/

export default function Dashboard() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [showBalance, setShowBalance] = useState(true)
  const [chartType, setChartType] = useState('pie')

  const { accounts, loading, error, isAuthenticated } = useUserAccounts()

  useEffect(() => {
    if (error) {
      toast({
        title: 'Lỗi tải tài khoản',
        description: error,
        variant: 'destructive'
      })
    }
  }, [error, toast])

  const handleQuickAction = (action) => {
    switch (action) {
      case 'Chuyển tiền':
        navigate(createPageUrl('Transfer'))
        break
      case 'Thanh toán':
        navigate(createPageUrl('Payment'))
        break
      case 'QR Pay':
        navigate(createPageUrl('QRPay'))
        break
      case 'Nạp tiền':
        navigate(createPageUrl('Topup'))
        break
      default:
        console.log('Quick action clicked:', action)
    }
  }

  const quickActionsData = [
    { title: 'Chuyển tiền', icon: Send },
    { title: 'Thanh toán', icon: QrCode },
    { title: 'Nạp tiền', icon: ArrowRightLeft },
    { title: 'Xem thêm', icon: MoreHorizontal }
  ]

  // Hiển thị loading state
  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4'></div>
          <p className='text-gray-600'>Đang tải dữ liệu tài khoản...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-7xl mx-auto'>
        {/* Welcome Section */}
        <div className='mb-8'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <img
                src={pvcombankLogo}
                alt='PVcomBank Logo'
                className='h-10 w-10'
                style={{ objectFit: 'contain' }}
              />
              <div>
                <h1 className='text-2xl font-bold text-gray-900'>
                  Xin chào! 👋
                </h1>
                <p className='text-gray-600'>Chào mừng trở lại với PVCombank</p>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => setShowBalance(!showBalance)}
                className='flex items-center gap-2'
              >
                {showBalance ? (
                  <EyeOff className='w-4 h-4' />
                ) : (
                  <Eye className='w-4 h-4' />
                )}
                {showBalance ? 'Ẩn số dư' : 'Hiện số dư'}
              </Button>
            </div>
          </div>
        </div>

        {/* Account Cards - Sử dụng dữ liệu thực từ database */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
          {accounts && accounts.length > 0 ? (
            accounts.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                showBalance={showBalance}
                onToggleBalance={() => setShowBalance((s) => !s)}
              />
            ))
          ) : (
            <div className='col-span-full text-center py-8'>
              <p className='text-gray-500'>
                Không có tài khoản nào để hiển thị
              </p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center'>
                <TrendingUp className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Thu nhập tháng</p>
                <p className='text-lg font-bold text-gray-900'>
                  {showBalance ? '+31M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center'>
                <TrendingDown className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Chi tiêu tháng</p>
                <p className='text-lg font-bold text-gray-900'>
                  {showBalance ? '-12.3M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center'>
                <DollarSign className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Lợi nhuận</p>
                <p
                  className={`text-lg font-bold ${showBalance ? 'text-green-600' : 'text-gray-900'}`}
                >
                  {showBalance ? '+18.7M' : '••••'}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center'>
                <PiggyBank className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Tiết kiệm</p>
                <p className='text-lg font-bold text-gray-900'>
                  {showBalance ? '25M' : '••••'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className='mb-8'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Hành động nhanh
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {quickActionsData.map((action) => (
              <button
                key={action.title}
                onClick={() => handleQuickAction(action.title)}
                className='flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-luxury hover:shadow-lg transition-shadow duration-300'
              >
                <div className='w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-2'>
                  <action.icon className='w-6 h-6 text-blue-600' />
                </div>
                <span className='text-sm font-medium text-gray-700'>
                  {action.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Charts and Transactions */}
        <div className='grid lg:grid-cols-2 gap-6 mb-8'>
          <div className='space-y-4'>
            <div className='flex gap-2'>
              <Button
                variant={chartType === 'pie' ? 'default' : 'outline'}
                size='sm'
                onClick={() => setChartType('pie')}
              >
                Chi tiêu theo loại
              </Button>
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size='sm'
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
    </div>
  )
}
