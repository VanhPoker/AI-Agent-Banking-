import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { History, TrendingUp, TrendingDown, Calendar } from 'lucide-react'

export default function HistoryWidgetComponent({ state, onAction, flowId }) {
  const { step, transactions, summary, period } = state

  useEffect(() => {
    if (step === 'display' && transactions.length === 0) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, transactions, onAction, flowId])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(Math.abs(num))

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('vi-VN')

  const getCategoryColor = (category) => {
    const colors = {
      Salary: 'bg-green-100 text-green-800',
      Transfer: 'bg-blue-100 text-blue-800',
      Food: 'bg-orange-100 text-orange-800',
      Shopping: 'bg-purple-100 text-purple-800',
      Transport: 'bg-yellow-100 text-yellow-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  if (step === 'display') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <History className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>
            📜 Lịch sử 6 tháng qua
          </h4>
        </div>

        {/* Summary */}
        <div className='grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-lg'>
          <div className='text-center'>
            <p className='text-xs text-gray-500'>Tổng thu</p>
            <p className='font-semibold text-green-600'>
              {formatCurrency(summary.totalIncome || 0)}
            </p>
          </div>
          <div className='text-center'>
            <p className='text-xs text-gray-500'>Tổng chi</p>
            <p className='font-semibold text-red-600'>
              {formatCurrency(summary.totalExpense || 0)}
            </p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className='space-y-2'>
          <h6 className='text-sm font-semibold text-gray-700'>
            Giao dịch gần đây
          </h6>
          {transactions.slice(0, 5).map((transaction, index) => (
            <div key={index} className='border rounded-lg p-3 hover:bg-gray-50'>
              <div className='flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                  {transaction.type === 'income' ? (
                    <TrendingUp className='w-4 h-4 text-green-500' />
                  ) : (
                    <TrendingDown className='w-4 h-4 text-red-500' />
                  )}
                  <div>
                    <p className='font-medium text-sm'>
                      {transaction.merchant}
                    </p>
                    <p className='text-xs text-gray-500'>
                      {formatDate(transaction.date)}
                    </p>
                  </div>
                </div>
                <div className='text-right'>
                  <p
                    className={`font-semibold text-sm ${
                      transaction.type === 'income'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${getCategoryColor(transaction.category)}`}
                  >
                    {transaction.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant='outline' className='w-full'>
          Xem tất cả giao dịch
        </Button>
      </Card>
    )
  }

  return <div>Đang tải...</div>
}
