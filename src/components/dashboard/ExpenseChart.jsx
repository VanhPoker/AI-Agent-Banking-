import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const monthlyData = [
  { month: 'T1', amount: 8500000 },
  { month: 'T2', amount: 9200000 },
  { month: 'T3', amount: 7800000 },
  { month: 'T4', amount: 10500000 },
  { month: 'T5', amount: 11200000 },
  { month: 'T6', amount: 9800000 },
  { month: 'T7', amount: 12300000 }
]

const categoryData = [
  { name: 'Ăn uống', value: 4200000, color: '#FFD700' },
  { name: 'Di chuyển', value: 2100000, color: '#87CEEB' },
  { name: 'Mua sắm', value: 3200000, color: '#98FB98' },
  { name: 'Giải trí', value: 1800000, color: '#DDA0DD' },
  { name: 'Khác', value: 1000000, color: '#F0E68C' }
]

export default function ExpenseChart({ chartType = 'bar' }) {
  const formatCurrency = (value) => {
    return `${(value / 1000000).toFixed(1)}M`
  }

  return (
    <Card className='glass-effect smooth-shadow border-0'>
      <CardHeader className='pb-3'>
        <CardTitle className='text-lg font-semibold text-gray-800 flex items-center gap-2'>
          📊 Chi tiêu tháng 7
          <span className='text-sm font-normal text-gray-600'>12.3M VND</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {chartType === 'bar' ? (
          <div className='h-40'>
            <ResponsiveContainer width='100%' height='100%'>
              <BarChart data={monthlyData}>
                <XAxis
                  dataKey='month'
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                />
                <YAxis hide />
                <Bar
                  dataKey='amount'
                  fill='url(#goldGradient)'
                  radius={[4, 4, 0, 0]}
                />
                <defs>
                  <linearGradient id='goldGradient' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='0%' stopColor='#FFD700' />
                    <stop offset='100%' stopColor='#DAA520' />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className='h-40'>
            <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx='50%'
                  cy='50%'
                  innerRadius={30}
                  outerRadius={70}
                  dataKey='value'
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className='grid grid-cols-2 gap-2 mt-4'>
          {categoryData.slice(0, 4).map((item, index) => (
            <div key={index} className='flex items-center gap-2'>
              <div
                className='w-3 h-3 rounded-full'
                style={{ backgroundColor: item.color }}
              ></div>
              <span className='text-xs text-gray-600'>{item.name}</span>
              <span className='text-xs font-medium ml-auto'>
                {formatCurrency(item.value)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
