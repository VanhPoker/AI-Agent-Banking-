import React from 'react'
import { Eye, EyeOff, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function AccountCard({ account, showBalance, onToggleBalance }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }

  // Xác định loại tài khoản dựa trên account_name hoặc account_type_id
  const getAccountTypeLabel = (account) => {
    if (account?.account_name) {
      return account.account_name
    }

    // Fallback dựa trên account_type_id hoặc pattern
    const accountNumber = account?.account_number || ''
    if (accountNumber.startsWith('CC')) {
      return 'Thẻ tín dụng'
    } else if (
      account?.account_name?.includes('tiết kiệm') ||
      account?.account_name?.includes('savings')
    ) {
      return 'Tài khoản tiết kiệm'
    } else {
      return 'Tài khoản thanh toán'
    }
  }

  const isPrimary =
    account?.account_name?.includes('thanh toán') ||
    account?.account_name?.includes('chính')

  return (
    <Card className='glass-effect smooth-shadow border-0 overflow-hidden relative'>
      <div className='absolute top-0 right-0 w-32 h-32 gold-gradient opacity-10 rounded-full transform translate-x-8 -translate-y-8'></div>

      <div className='p-6 relative z-10'>
        <div className='flex justify-between items-start mb-4'>
          <div>
            <p className='text-sm font-medium text-gray-600 mb-1'>
              {getAccountTypeLabel(account)}
              {isPrimary && ' (Chính)'}
            </p>
            <p className='text-xs text-gray-500'>
              {account?.account_number || '•••• •••• •••• 1234'}
            </p>
          </div>
          <button
            onClick={onToggleBalance}
            className='p-2 rounded-full hover:bg-white/50 transition-colors duration-200'
          >
            {showBalance ? (
              <EyeOff className='w-4 h-4 text-gray-600' />
            ) : (
              <Eye className='w-4 h-4 text-gray-600' />
            )}
          </button>
        </div>

        <div className='mb-4'>
          <p className='text-sm text-gray-600 mb-1'>Số dư khả dụng</p>
          <p
            className={`text-3xl font-bold ${account?.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}
          >
            {showBalance ? formatCurrency(account?.balance || 0) : '••••••••'}
          </p>
        </div>

        <div className='flex items-center gap-2'>
          <div className='flex items-center gap-1 px-3 py-1 bg-green-50 rounded-full'>
            <TrendingUp className='w-3 h-3 text-green-600' />
            <span className='text-xs font-medium text-green-700'>
              +5.2% tháng này
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}
