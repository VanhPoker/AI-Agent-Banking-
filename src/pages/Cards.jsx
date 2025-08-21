import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Plus, Lock, Settings } from 'lucide-react'

const cardData = [
  {
    id: 1,
    type: 'credit',
    name: 'PVCombank Platinum',
    number: '5555 **** **** 1234',
    balance: -5000000,
    limit: 50000000,
    expiry: '12/26',
    status: 'active'
  },
  {
    id: 2,
    type: 'debit',
    name: 'PVCombank Gold',
    number: '4444 **** **** 5678',
    balance: 46800000,
    limit: null,
    expiry: '08/27',
    status: 'active'
  }
]

export default function Cards() {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(Math.abs(amount))
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>Quản lý thẻ</h1>
            <p className='text-gray-600'>Theo dõi và quản lý các thẻ của bạn</p>
          </div>
          <Button className='gold-gradient text-white'>
            <Plus className='w-4 h-4 mr-2' />
            Thêm thẻ mới
          </Button>
        </div>

        <div className='space-y-4'>
          {cardData.map((card) => (
            <Card
              key={card.id}
              className='overflow-hidden shadow-luxury border-0'
            >
              <div className='p-6'>
                <div className='flex items-start justify-between mb-4'>
                  <div className='flex items-center gap-3'>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        card.type === 'credit'
                          ? 'bg-gradient-to-r from-purple-500 to-purple-600'
                          : 'gold-gradient'
                      }`}
                    >
                      <CreditCard className='w-6 h-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-gray-900'>
                        {card.name}
                      </h3>
                      <p className='text-sm text-gray-500'>
                        {card.type === 'credit' ? 'Thẻ tín dụng' : 'Thẻ ghi nợ'}
                      </p>
                    </div>
                  </div>
                  <div className='flex gap-2'>
                    <Button variant='outline' size='sm'>
                      <Settings className='w-4 h-4' />
                    </Button>
                    <Button variant='outline' size='sm'>
                      <Lock className='w-4 h-4' />
                    </Button>
                  </div>
                </div>

                <div className='grid md:grid-cols-3 gap-4'>
                  <div>
                    <p className='text-sm text-gray-500 mb-1'>Số thẻ</p>
                    <p className='font-mono text-lg'>{card.number}</p>
                  </div>
                  <div>
                    <p className='text-sm text-gray-500 mb-1'>
                      {card.type === 'credit' ? 'Dư nợ' : 'Số dư'}
                    </p>
                    <p
                      className={`text-lg font-semibold ${
                        card.type === 'credit'
                          ? card.balance < 0
                            ? 'text-red-600'
                            : 'text-green-600'
                          : 'text-green-600'
                      }`}
                    >
                      {card.type === 'credit' && card.balance < 0 ? '-' : ''}
                      {formatCurrency(card.balance)}
                    </p>
                  </div>
                  <div>
                    <p className='text-sm text-gray-500 mb-1'>
                      {card.type === 'credit' ? 'Hạn mức' : 'Hết hạn'}
                    </p>
                    <p className='text-lg font-semibold text-gray-900'>
                      {card.type === 'credit'
                        ? formatCurrency(card.limit)
                        : card.expiry}
                    </p>
                  </div>
                </div>

                {card.type === 'credit' && (
                  <div className='mt-4'>
                    <div className='flex justify-between text-sm text-gray-600 mb-1'>
                      <span>Đã sử dụng</span>
                      <span>
                        {Math.abs(card.balance).toLocaleString()} /{' '}
                        {card.limit.toLocaleString()}
                      </span>
                    </div>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div
                        className='bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full'
                        style={{
                          width: `${(Math.abs(card.balance) / card.limit) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
