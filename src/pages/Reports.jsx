import React, { useState } from 'react'
import { BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import ExpenseChart from '../components/dashboard/ExpenseChart'

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  const stats = [
    {
      title: 'Tổng thu nhập',
      value: '38.500.000 VND',
      change: '+12.5%',
      positive: true,
      icon: TrendingUp
    },
    {
      title: 'Tổng chi tiêu',
      value: '26.300.000 VND',
      change: '+8.2%',
      positive: false,
      icon: BarChart3
    },
    {
      title: 'Tiết kiệm',
      value: '12.200.000 VND',
      change: '+18.7%',
      positive: true,
      icon: PieChart
    }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20 px-6 py-12'>
      <div className='max-w-md mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>
              Báo cáo tài chính
            </h1>
            <p className='text-gray-600'>Phân tích chi tiêu & thu nhập</p>
          </div>
          <button className='p-2 glass-effect rounded-full'>
            <Calendar className='w-5 h-5 text-gray-600' />
          </button>
        </div>

        {/* Period Selector */}
        <Tabs
          value={selectedPeriod}
          onValueChange={setSelectedPeriod}
          className='mb-6'
        >
          <TabsList className='glass-effect border-0 w-full'>
            <TabsTrigger value='week' className='flex-1'>
              Tuần
            </TabsTrigger>
            <TabsTrigger value='month' className='flex-1'>
              Tháng
            </TabsTrigger>
            <TabsTrigger value='year' className='flex-1'>
              Năm
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 gap-4 mb-6'>
          {stats.map((stat, index) => (
            <Card key={index} className='glass-effect border-0 smooth-shadow'>
              <CardContent className='p-4'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm text-gray-600'>{stat.title}</p>
                    <p className='text-xl font-bold text-gray-900 mt-1'>
                      {stat.value}
                    </p>
                    <div className='flex items-center gap-1 mt-2'>
                      <span
                        className={`text-sm font-medium ${
                          stat.positive ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {stat.change}
                      </span>
                      <span className='text-xs text-gray-500'>
                        so với tháng trước
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      stat.positive ? 'bg-green-50' : 'bg-red-50'
                    }`}
                  >
                    <stat.icon
                      className={`w-6 h-6 ${
                        stat.positive ? 'text-green-600' : 'text-red-600'
                      }`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className='space-y-6'>
          <ExpenseChart chartType='bar' />
          <ExpenseChart chartType='pie' />
        </div>

        {/* Expense Categories */}
        <Card className='glass-effect border-0 smooth-shadow mt-6'>
          <CardHeader>
            <CardTitle className='text-lg'>Top danh mục chi tiêu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {[
                { name: '🍜 Ăn uống', amount: 4200000, percent: 34 },
                { name: '🛒 Mua sắm', amount: 3200000, percent: 26 },
                { name: '🚗 Di chuyển', amount: 2100000, percent: 17 },
                { name: '🎬 Giải trí', amount: 1800000, percent: 15 },
                { name: '📝 Khác', amount: 1000000, percent: 8 }
              ].map((category, index) => (
                <div key={index} className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <span className='text-lg'>
                      {category.name.split(' ')[0]}
                    </span>
                    <span className='text-sm font-medium'>
                      {category.name.split(' ').slice(1).join(' ')}
                    </span>
                  </div>
                  <div className='text-right'>
                    <p className='font-semibold text-sm'>
                      {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                      }).format(category.amount)}
                    </p>
                    <p className='text-xs text-gray-500'>{category.percent}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
