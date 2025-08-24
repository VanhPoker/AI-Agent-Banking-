import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import ExpenseChart from '../components/dashboard/ExpenseChart'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react'

const monthlyTrend = [
  { month: 'T1', income: 25000000, expense: 18000000, savings: 7000000 },
  { month: 'T2', income: 27000000, expense: 19500000, savings: 7500000 },
  { month: 'T3', income: 26000000, expense: 20000000, savings: 6000000 },
  { month: 'T4', income: 28000000, expense: 18500000, savings: 9500000 },
  { month: 'T5', income: 30000000, expense: 22000000, savings: 8000000 },
  { month: 'T6', income: 29000000, expense: 21000000, savings: 8000000 },
  { month: 'T7', income: 31000000, expense: 12300000, savings: 18700000 }
]

const categoryComparison = [
  { category: 'Ăn uống', thisMonth: 4920000, lastMonth: 3800000 },
  { category: 'Mua sắm', thisMonth: 3690000, lastMonth: 4200000 },
  { category: 'Di chuyển', thisMonth: 1845000, lastMonth: 2100000 },
  { category: 'Giải trí', thisMonth: 1230000, lastMonth: 1800000 },
  { category: 'Hóa đơn', thisMonth: 615000, lastMonth: 580000 }
]

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('7months')

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const currentMonth = monthlyTrend[monthlyTrend.length - 1]
  const previousMonth = monthlyTrend[monthlyTrend.length - 2]
  const incomeChange =
    ((currentMonth.income - previousMonth.income) / previousMonth.income) * 100
  const expenseChange =
    ((currentMonth.expense - previousMonth.expense) / previousMonth.expense) *
    100
  const savingsChange =
    ((currentMonth.savings - previousMonth.savings) / previousMonth.savings) *
    100

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-7xl mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>
              Phân tích tài chính
            </h1>
            <p className='text-gray-600'>
              Báo cáo chi tiết về tình hình tài chính của bạn
            </p>
          </div>
          <div className='flex gap-2'>
            <Button
              variant={selectedPeriod === '3months' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setSelectedPeriod('3months')}
            >
              3 tháng
            </Button>
            <Button
              variant={selectedPeriod === '7months' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setSelectedPeriod('7months')}
            >
              7 tháng
            </Button>
            <Button
              variant={selectedPeriod === '12months' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setSelectedPeriod('12months')}
            >
              12 tháng
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500'>Thu nhập tháng này</p>
                <p className='text-xl font-bold text-gray-900'>
                  {formatCurrency(currentMonth.income)}
                </p>
                <div
                  className={`flex items-center text-sm mt-1 ${
                    incomeChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {incomeChange >= 0 ? (
                    <TrendingUp className='w-3 h-3 mr-1' />
                  ) : (
                    <TrendingDown className='w-3 h-3 mr-1' />
                  )}
                  {Math.abs(incomeChange).toFixed(1)}%
                </div>
              </div>
              <div className='w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center'>
                <TrendingUp className='w-5 h-5 text-white' />
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500'>Chi tiêu tháng này</p>
                <p className='text-xl font-bold text-gray-900'>
                  {formatCurrency(currentMonth.expense)}
                </p>
                <div
                  className={`flex items-center text-sm mt-1 ${
                    expenseChange <= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {expenseChange <= 0 ? (
                    <TrendingDown className='w-3 h-3 mr-1' />
                  ) : (
                    <TrendingUp className='w-3 h-3 mr-1' />
                  )}
                  {Math.abs(expenseChange).toFixed(1)}%
                </div>
              </div>
              <div className='w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center'>
                <TrendingDown className='w-5 h-5 text-white' />
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500'>Tiết kiệm tháng này</p>
                <p className='text-xl font-bold text-gray-900'>
                  {formatCurrency(currentMonth.savings)}
                </p>
                <div
                  className={`flex items-center text-sm mt-1 ${
                    savingsChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {savingsChange >= 0 ? (
                    <TrendingUp className='w-3 h-3 mr-1' />
                  ) : (
                    <TrendingDown className='w-3 h-3 mr-1' />
                  )}
                  {Math.abs(savingsChange).toFixed(1)}%
                </div>
              </div>
              <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center'>
                <DollarSign className='w-5 h-5 text-white' />
              </div>
            </div>
          </Card>

          <Card className='p-4 shadow-luxury border-0'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500'>Tỷ lệ tiết kiệm</p>
                <p className='text-xl font-bold text-gray-900'>
                  {((currentMonth.savings / currentMonth.income) * 100).toFixed(
                    1
                  )}
                  %
                </p>
                <p className='text-sm text-gray-500 mt-1'>Mục tiêu: 20%</p>
              </div>
              <div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center'>
                <Calendar className='w-5 h-5 text-white' />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className='grid lg:grid-cols-2 gap-6 mb-8'>
          {/* Monthly Trend */}
          <Card className='p-6 shadow-luxury border-0'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Xu hướng thu chi
            </h3>
            <ResponsiveContainer width='100%' height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
                <XAxis dataKey='month' axisLine={false} tickLine={false} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value / 1000000}M`}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  labelStyle={{ color: '#666', fontWeight: 'bold' }}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                />
                <Line
                  type='monotone'
                  dataKey='income'
                  stroke='#10B981'
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  name='Thu nhập'
                />
                <Line
                  type='monotone'
                  dataKey='expense'
                  stroke='#EF4444'
                  strokeWidth={3}
                  dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
                  name='Chi tiêu'
                />
                <Line
                  type='monotone'
                  dataKey='savings'
                  stroke='#3B82F6'
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  name='Tiết kiệm'
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Comparison */}
          <Card className='p-6 shadow-luxury border-0'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              So sánh theo danh mục
            </h3>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={categoryComparison}>
                <CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
                <XAxis
                  dataKey='category'
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value / 1000000}M`}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  labelStyle={{ color: '#666', fontWeight: 'bold' }}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar
                  dataKey='lastMonth'
                  fill='#E5E7EB'
                  name='Tháng trước'
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey='thisMonth'
                  fill='#3B82F6'
                  name='Tháng này'
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Expense Breakdown */}
        <ExpenseChart chartType='pie' />
      </div>
    </div>
  )
}
