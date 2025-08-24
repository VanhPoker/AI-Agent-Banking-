import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { PiggyBank, Plus, Target, TrendingUp } from 'lucide-react'

const savingsGoals = [
  {
    id: 1,
    name: 'Du lịch Nhật Bản',
    target: 50000000,
    current: 32000000,
    deadline: '2024-12-31',
    category: 'travel',
    monthly: 3000000
  },
  {
    id: 2,
    name: 'Mua laptop mới',
    target: 25000000,
    current: 18000000,
    deadline: '2024-09-30',
    category: 'technology',
    monthly: 2500000
  }
]

export default function Savings() {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getCategoryIcon = (category) => {
    const icons = {
      travel: '🌍',
      technology: '💻',
      house: '🏠',
      car: '🚗',
      education: '📚'
    }
    return icons[category] || '🎯'
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>
              Mục tiêu tiết kiệm
            </h1>
            <p className='text-gray-600'>
              Theo dõi và quản lý các mục tiêu tiết kiệm
            </p>
          </div>
          <Button className='gold-gradient text-white'>
            <Plus className='w-4 h-4 mr-2' />
            Tạo mục tiêu mới
          </Button>
        </div>

        {/* Summary Cards */}
        <div className='grid md:grid-cols-3 gap-4 mb-8'>
          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center'>
                <PiggyBank className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Tổng tiết kiệm</p>
                <p className='text-lg font-bold text-gray-900'>
                  {formatCurrency(
                    savingsGoals.reduce((sum, goal) => sum + goal.current, 0)
                  )}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center'>
                <Target className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Mục tiêu</p>
                <p className='text-lg font-bold text-gray-900'>
                  {savingsGoals.length}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center'>
                <TrendingUp className='w-5 h-5 text-white' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Hàng tháng</p>
                <p className='text-lg font-bold text-gray-900'>
                  {formatCurrency(
                    savingsGoals.reduce((sum, goal) => sum + goal.monthly, 0)
                  )}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Savings Goals */}
        <div className='space-y-4'>
          {savingsGoals.map((goal) => {
            const progress = (goal.current / goal.target) * 100
            const remaining = goal.target - goal.current
            const monthsLeft = Math.ceil(remaining / goal.monthly)

            return (
              <Card key={goal.id} className='p-6 shadow-luxury border-0'>
                <div className='flex items-start justify-between mb-4'>
                  <div className='flex items-center gap-3'>
                    <div className='w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl'>
                      {getCategoryIcon(goal.category)}
                    </div>
                    <div>
                      <h3 className='font-semibold text-gray-900'>
                        {goal.name}
                      </h3>
                      <p className='text-sm text-gray-500'>
                        Mục tiêu: {formatCurrency(goal.target)}
                      </p>
                    </div>
                  </div>
                  <Button variant='outline' size='sm'>
                    Chỉnh sửa
                  </Button>
                </div>

                <div className='space-y-4'>
                  <div>
                    <div className='flex justify-between items-center mb-2'>
                      <span className='text-sm text-gray-600'>Tiến độ</span>
                      <span className='text-sm font-semibold text-gray-900'>
                        {progress.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={progress} className='h-3' />
                  </div>

                  <div className='grid md:grid-cols-3 gap-4 text-sm'>
                    <div>
                      <p className='text-gray-500'>Đã tiết kiệm</p>
                      <p className='font-semibold text-green-600'>
                        {formatCurrency(goal.current)}
                      </p>
                    </div>
                    <div>
                      <p className='text-gray-500'>Còn lại</p>
                      <p className='font-semibold text-orange-600'>
                        {formatCurrency(remaining)}
                      </p>
                    </div>
                    <div>
                      <p className='text-gray-500'>Thời gian còn lại</p>
                      <p className='font-semibold text-blue-600'>
                        {monthsLeft} tháng
                      </p>
                    </div>
                  </div>

                  <div className='flex gap-2'>
                    <Button
                      size='sm'
                      className='bg-green-500 hover:bg-green-600 text-white'
                    >
                      Nạp tiền thêm
                    </Button>
                    <Button size='sm' variant='outline'>
                      Xem chi tiết
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
