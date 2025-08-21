import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, TrendingUp, Award } from 'lucide-react'

export default function ComparisonWidgetComponent({ state, onAction, flowId }) {
  const { step, products, productType, comparisonData } = state

  useEffect(() => {
    if (step === 'select_product' && !products) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, products, onAction, flowId])

  if (step === 'select_product') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <BarChart3 className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🆚 So sánh lãi suất</h4>
          <p className='text-sm text-gray-600'>
            Chọn sản phẩm bạn muốn so sánh
          </p>
        </div>
        <div className='grid grid-cols-2 gap-2'>
          {products?.map((product) => (
            <Button
              key={product.id}
              variant='outline'
              className='h-16 flex-col'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: {
                    actionName: 'selectProduct',
                    data: { productType: product.id }
                  }
                })
              }
            >
              <span className='text-2xl'>{product.icon}</span>
              <span className='text-xs'>{product.name}</span>
            </Button>
          ))}
        </div>
      </Card>
    )
  }

  if (step === 'comparison_result') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
        <div className='text-center'>
          <TrendingUp className='w-8 h-8 text-green-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>📊 Kết quả so sánh</h4>
        </div>
        <div className='space-y-3'>
          {comparisonData?.map((bank, index) => (
            <div
              key={index}
              className={`border rounded-lg p-3 ${index === 0 ? 'border-green-500 bg-green-50' : ''}`}
            >
              <div className='flex justify-between items-center mb-2'>
                <h5 className='font-semibold flex items-center gap-2'>
                  {bank.bank}
                  {index === 0 && <Award className='w-4 h-4 text-green-500' />}
                </h5>
                <span className='text-lg font-bold text-green-600'>
                  {bank.rate}
                </span>
              </div>
              <div className='flex flex-wrap gap-1'>
                {bank.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded'
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className='text-center'>
          <p className='text-sm text-green-600 font-medium'>
            ✅ PVCombank có lãi suất cạnh tranh nhất!
          </p>
        </div>
      </Card>
    )
  }

  return <div>Đang tải...</div>
}
