import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import { CreditCard, Wallet, PiggyBank, Eye } from 'lucide-react'

export default function BalanceWidgetComponent({ state, onAction, flowId }) {
  const { step, accounts, trendData } = state

  useEffect(() => {
    if (step === 'loading') {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, onAction, flowId])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num)

  const getAccountIcon = (name) => {
    if (name.toLowerCase().includes('tiết kiệm'))
      return <PiggyBank className='w-5 h-5 text-purple-500' />
    if (name.toLowerCase().includes('tín dụng'))
      return <CreditCard className='w-5 h-5 text-red-500' />
    return <Wallet className='w-5 h-5 text-blue-500' />
  }

  if (step === 'loading') {
    return (
      <Card className='p-4 w-full max-w-sm'>
        <div className='animate-pulse flex space-x-4'>
          <div className='flex-1 space-y-3 py-1'>
            <div className='h-4 bg-gray-200 rounded w-3/4'></div>
            <div className='h-3 bg-gray-200 rounded w-1/2'></div>
            <div className='h-3 bg-gray-200 rounded w-1/2'></div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
      <div className='flex items-center gap-2'>
        <Wallet className='w-6 h-6 text-blue-500' />
        <h4 className='font-semibold text-gray-800'>💰 Số dư tài khoản</h4>
      </div>

      <div className='space-y-2'>
        {accounts.map((acc) => (
          <div
            key={acc.name}
            className='flex items-center justify-between p-2 rounded-lg hover:bg-gray-50'
          >
            <div className='flex items-center gap-3'>
              {getAccountIcon(acc.name)}
              <span className='text-sm text-gray-700'>{acc.name}</span>
            </div>
            <span
              className={`font-medium text-sm ${acc.balance < 0 ? 'text-red-600' : 'text-gray-800'}`}
            >
              {formatCurrency(acc.balance)}
            </span>
          </div>
        ))}
      </div>

      <div className='h-20 -mx-4'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={trendData}>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
              labelStyle={{ fontWeight: 'bold' }}
              itemStyle={{ color: '#3b82f6' }}
              formatter={(value) => [`${value}M VND`, 'Số dư']}
            />
            <Line
              type='monotone'
              dataKey='balance'
              stroke='#3b82f6'
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <Button
        variant='outline'
        className='w-full'
        onClick={() =>
          onAction({
            type: 'TRIGGER_ACTION',
            flowId,
            payload: { actionName: 'viewTransactions' }
          })
        }
      >
        <Eye className='w-4 h-4 mr-2' />
        Xem chi tiết giao dịch
      </Button>
    </Card>
  )
}
