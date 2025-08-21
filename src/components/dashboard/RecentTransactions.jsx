import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft, Eye } from 'lucide-react'
import { useRecentTransactions } from '@/hooks/useTransactions'
import { Skeleton } from '@/components/ui/skeleton'
import { useNavigate } from 'react-router-dom'
import { createPageUrl } from '@/utils'

export default function RecentTransactions() {
  const navigate = useNavigate()
  const { transactions, loading, error } = useRecentTransactions(5)

  const formatCurrency = (amount, transactionType) => {
    // Đối với expense, hiển thị số âm; đối với income, hiển thị số dương
    let displayAmount = amount
    if (transactionType === 'expense' && amount > 0) {
      displayAmount = -amount
    }

    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(displayAmount)
  }

  const getTransactionIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'income':
      case 'credit':
        return <ArrowDownLeft className='w-4 h-4 text-green-600' />
      case 'expense':
      case 'debit':
        return <ArrowUpRight className='w-4 h-4 text-red-600' />
      case 'transfer':
        return <ArrowRightLeft className='w-4 h-4 text-blue-600' />
      default:
        return <ArrowRightLeft className='w-4 h-4 text-gray-600' />
    }
  }

  const getAmountColor = (amount, transactionType) => {
    // Expense luôn màu đỏ, Income luôn màu xanh
    if (transactionType === 'expense') return 'text-red-600'
    if (transactionType === 'income') return 'text-green-600'
    if (amount > 0) return 'text-green-600'
    if (amount < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  const formatTransactionDate = (dateStr) => {
    const date = new Date(dateStr)
    return {
      date: date.toLocaleDateString('vi-VN'),
      time: date.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const handleViewAll = () => {
    navigate(createPageUrl('History'))
  }

  if (loading) {
    return (
      <Card className='glass-effect shadow-luxury border-0'>
        <CardHeader className='flex flex-row items-center justify-between pb-3'>
          <CardTitle className='text-lg font-semibold text-gray-800'>
            📊 Giao dịch gần đây
          </CardTitle>
          <Button variant='outline' size='sm' disabled>
            <Eye className='w-4 h-4 mr-2' />
            Xem tất cả
          </Button>
        </CardHeader>
        <CardContent className='space-y-3'>
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className='flex items-center justify-between p-3 bg-white/50 rounded-xl'
            >
              <div className='flex items-center gap-3'>
                <Skeleton className='w-10 h-10 rounded-xl' />
                <div className='space-y-2'>
                  <Skeleton className='h-4 w-32' />
                  <Skeleton className='h-3 w-20' />
                </div>
              </div>
              <Skeleton className='h-4 w-20' />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className='glass-effect shadow-luxury border-0'>
        <CardHeader>
          <CardTitle className='text-lg font-semibold text-gray-800'>
            📊 Giao dịch gần đây
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='text-center py-8'>
            <p className='text-red-500 text-sm'>{error}</p>
            <Button variant='outline' size='sm' className='mt-2'>
              Thử lại
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className='glass-effect shadow-luxury border-0'>
      <CardHeader className='flex flex-row items-center justify-between pb-3'>
        <CardTitle className='text-lg font-semibold text-gray-800'>
          📊 Giao dịch gần đây
        </CardTitle>
        <Button variant='outline' size='sm' onClick={handleViewAll}>
          <Eye className='w-4 h-4 mr-2' />
          Xem tất cả
        </Button>
      </CardHeader>
      <CardContent className='space-y-3'>
        {transactions.length > 0 ? (
          transactions.map((transaction) => {
            const { date, time } = formatTransactionDate(
              transaction.transaction_date
            )
            return (
              <div
                key={transaction.id}
                className='flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white/80 transition-all duration-200'
              >
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center'>
                    {getTransactionIcon(transaction.transaction_type)}
                  </div>
                  <div>
                    <p className='font-medium text-gray-900 text-sm'>
                      {transaction.merchant ||
                        transaction.description ||
                        'Giao dịch'}
                    </p>
                    <p className='text-xs text-gray-500'>
                      {date} • {time}
                    </p>
                  </div>
                </div>
                <div className='text-right'>
                  <p
                    className={`font-semibold text-sm ${getAmountColor(transaction.amount, transaction.transaction_type)}`}
                  >
                    {formatCurrency(
                      transaction.amount,
                      transaction.transaction_type
                    )}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          <div className='text-center py-8'>
            <p className='text-gray-500 text-sm'>Chưa có giao dịch nào</p>
          </div>
        )}

        <div className='pt-2'>
          <Button
            variant='outline'
            className='w-full'
            size='sm'
            onClick={handleViewAll}
          >
            Xem lịch sử giao dịch
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
