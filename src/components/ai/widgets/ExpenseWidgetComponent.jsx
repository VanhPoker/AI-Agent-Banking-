import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PieChart,
  TrendingUp,
  TrendingDown,
  BarChart,
  ArrowLeft
} from 'lucide-react'
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts'

export default function ExpenseWidgetComponent({ state, onAction, flowId }) {
  const { step, analysisType, total, categories, trendData, selectedCategory } =
    state

  useEffect(() => {
    if (step === 'loading') {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, onAction, flowId, state.analysisType])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(num)

  const colors = [
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#f97316',
    '#10b981',
    '#ef4444',
    '#a855f7'
  ]

  if (step === 'loading') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm text-center space-y-3'>
        <PieChart className='w-8 h-8 text-blue-500 mx-auto mb-2 animate-spin' />
        <h4 className='font-semibold text-gray-800'>
          📊 Đang phân tích chi tiêu...
        </h4>
        <p className='text-sm text-gray-600'>Vui lòng đợi trong giây lát</p>
      </Card>
    )
  }

  if (step === 'category_detail') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='flex items-center gap-3'>
          <Button
            variant='ghost'
            size='icon'
            className='w-8 h-8'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: { actionName: 'init' }
              })
            }
          >
            <ArrowLeft className='w-4 h-4' />
          </Button>
          <h4 className='font-semibold text-gray-800'>
            Chi tiết: {selectedCategory.name}
          </h4>
        </div>
        <p className='text-center text-lg font-bold'>
          {formatCurrency(selectedCategory.amount)}
        </p>
        <p className='text-sm text-gray-600'>
          Đây là dữ liệu chi tiết cho danh mục. Trong một ứng dụng thực tế, đây
          sẽ là danh sách các giao dịch.
        </p>
        <Button
          className='w-full'
          onClick={() => alert('Chức năng đang được phát triển!')}
        >
          Xem giao dịch
        </Button>
      </Card>
    )
  }

  if (step === 'trend_analysis') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
        <div className='text-center'>
          <TrendingDown className='w-8 h-8 text-green-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>
            📈 Xu hướng chi tiêu 3 tháng
          </h4>
          <p className='text-sm text-green-600'>Xu hướng giảm - Tốt!</p>
        </div>

        <div className='space-y-2'>
          {trendData?.map((month, index) => (
            <div key={month.month} className='border rounded-lg p-3'>
              <div className='flex justify-between items-center mb-2'>
                <span className='font-medium'>{month.month}</span>
                <span className='font-bold text-lg'>
                  {formatCurrency(month.total)}
                </span>
              </div>
              <div className='flex justify-between text-sm text-gray-600'>
                <span>Top: {month.categories[0].name}</span>
                <span>{formatCurrency(month.categories[0].amount)}</span>
              </div>
              {index < trendData.length - 1 && (
                <div className='flex items-center mt-1 text-xs'>
                  <TrendingDown className='w-3 h-3 text-green-500 mr-1' />
                  <span className='text-green-600'>
                    -{formatCurrency(month.total - trendData[index + 1].total)}{' '}
                    so với tháng sau
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className='bg-green-50 p-3 rounded-lg text-center'>
          <p className='text-sm text-green-700 font-medium'>
            💡 Bạn đã tiết kiệm được {formatCurrency(14000000 - 12300000)} trong
            3 tháng qua!
          </p>
        </div>
      </Card>
    )
  }

  if (step === 'display') {
    const pieChartData = categories?.map((cat) => ({
      name: cat.name,
      value: cat.amount
    }))

    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <BarChart className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>
            Phân tích chi tiêu tháng này
          </h4>
          <p className='text-2xl font-bold text-gray-900'>
            {formatCurrency(total)}
          </p>
        </div>

        <div className='h-40'>
          {categories && categories.length > 0 && (
            <ResponsiveContainer width='100%' height='100%'>
              <RechartsPieChart>
                <Pie
                  data={pieChartData}
                  cx='50%'
                  cy='50%'
                  outerRadius={60}
                  fill='#8884d8'
                  dataKey='value'
                  labelLine={false}
                >
                  {pieChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>
          )}
          {(!categories || categories.length === 0) && (
            <div className='flex items-center justify-center h-full text-gray-500 text-sm'>
              Không có dữ liệu chi tiêu để hiển thị biểu đồ.
            </div>
          )}
        </div>

        <div className='space-y-2'>
          {categories?.map((category, index) => (
            <div
              key={category.name}
              className='flex items-center justify-between text-sm p-2 rounded-lg hover:bg-gray-100'
            >
              <div className='flex items-center'>
                <span
                  className='w-3 h-3 rounded-full mr-3'
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></span>
                {category.icon} <span className='ml-2'>{category.name}</span>
              </div>
              <div className='font-medium'>
                {formatCurrency(category.amount)}
              </div>
              <div className='flex items-center space-x-1'>
                <Button
                  variant='ghost'
                  size='sm'
                  className='px-2 py-1 h-auto text-xs'
                  onClick={() =>
                    onAction({
                      type: 'TRIGGER_ACTION',
                      flowId,
                      payload: {
                        actionName: 'viewCategoryDetail',
                        data: { category }
                      }
                    })
                  }
                >
                  Chi tiết
                </Button>
                <Button
                  variant='ghost'
                  size='sm'
                  className='px-2 py-1 h-auto text-xs'
                  onClick={() =>
                    onAction({
                      type: 'TRIGGER_ACTION',
                      flowId,
                      payload: {
                        actionName: 'setBudget',
                        data: { category: category.name }
                      }
                    })
                  }
                >
                  Đặt ngân sách
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )
  }

  return null
}
