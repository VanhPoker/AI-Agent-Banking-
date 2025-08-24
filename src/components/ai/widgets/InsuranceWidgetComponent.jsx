import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { HeartPulse } from 'lucide-react'

export default function InsuranceWidgetComponent({ state, onAction, flowId }) {
  const { step, products } = state

  useEffect(() => {
    if (step === 'options' && products.length === 0) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, products, onAction, flowId])

  if (step === 'options') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='flex items-center gap-3 mb-2'>
          <HeartPulse className='w-6 h-6 text-red-500' />
          <h4 className='font-semibold text-gray-800'>👨‍⚕️ Tư vấn bảo hiểm</h4>
        </div>
        <p className='text-sm text-gray-600'>
          Dưới đây là một số sản phẩm bảo hiểm phù hợp với bạn:
        </p>

        <div className='space-y-2'>
          {products?.map((prod) => (
            <div key={prod.id} className='p-3 border rounded-lg'>
              <p className='font-medium'>{prod.name}</p>
              <div className='flex justify-between items-center text-sm mt-1'>
                <span className='text-gray-500'>{prod.provider}</span>
                <span className='font-semibold text-blue-600'>
                  {prod.premium}
                </span>
              </div>
            </div>
          ))}
        </div>
        <Button
          variant='outline'
          className='w-full'
          onClick={() =>
            onAction({
              type: 'TRIGGER_ACTION',
              flowId,
              payload: { actionName: 'viewAll' }
            })
          }
        >
          Xem tất cả sản phẩm
        </Button>
      </Card>
    )
  }
  // If step is not 'options', this component will not render the card.
  // This implies other steps are handled elsewhere or this component should render nothing.
  return null
}
