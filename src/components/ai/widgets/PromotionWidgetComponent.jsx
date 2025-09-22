import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Gift, CheckCircle } from 'lucide-react'

export default function PromotionWidgetComponent({ 
  state = {}, 
  onAction, 
  flowId 
}) {
  const { step, promotion } = state

  useEffect(() => {
    if (step === 'display' && !promotion) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, promotion, onAction, flowId])

  if (step === 'display') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <Gift className='w-8 h-8 text-pink-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🎉 {promotion?.name}</h4>
        </div>
        <p className='text-sm text-gray-600 text-center'>
          {promotion?.description}
        </p>
        <p className='text-xs text-gray-500 text-center'>
          Hết hạn: {promotion?.expiry}
        </p>
        <Button
          className='w-full gold-gradient text-white'
          onClick={() =>
            onAction({
              type: 'TRIGGER_ACTION',
              flowId,
              payload: { actionName: 'activate' }
            })
          }
        >
          Kích hoạt ngay
        </Button>
      </Card>
    )
  }

  if (step === 'activated') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm text-center space-y-3'>
        <CheckCircle className='w-8 h-8 text-green-500 mx-auto mb-2' />
        <h4 className='font-semibold text-gray-800'>Kích hoạt thành công!</h4>
        <p className='text-sm text-gray-600'>
          Ưu đãi sinh nhật đã được áp dụng cho tài khoản của bạn.
        </p>
        <Button
          onClick={() =>
            onAction({
              type: 'FLOW_CONTROL',
              flowId,
              payload: { action: 'cancel' }
            })
          }
        >
          Tuyệt vời!
        </Button>
      </Card>
    )
  }

  return null
}
