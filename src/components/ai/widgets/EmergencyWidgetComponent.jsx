import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShieldAlert } from 'lucide-react'

export default function EmergencyWidgetComponent({ state, onAction, flowId }) {
  const { step, options, selectedOption } = state

  useEffect(() => {
    if (step === 'options' && !options) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, options, onAction, flowId])

  if (step === 'options') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <ShieldAlert className='w-8 h-8 text-red-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🆘 Hỗ trợ khẩn cấp</h4>
          <p className='text-sm text-gray-600'>
            Chúng tôi có thể giúp gì cho bạn?
          </p>
        </div>
        <div className='space-y-2'>
          {options?.map((opt) => (
            <Button
              key={opt.id}
              variant='outline'
              className='w-full justify-start h-auto py-2'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: {
                    actionName: 'selectOption',
                    data: { optionId: opt.id }
                  }
                })
              }
            >
              <span className='text-xl mr-3'>{opt.icon}</span>
              <span>{opt.name}</span>
            </Button>
          ))}
        </div>
      </Card>
    )
  }

  if (step === 'confirmation') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm text-center space-y-3'>
        <ShieldAlert className='w-8 h-8 text-red-500 mx-auto mb-2' />
        <h4 className='font-semibold text-gray-800'>Đã tiếp nhận yêu cầu</h4>
        <p className='text-sm text-gray-600'>
          Yêu cầu "{selectedOption}" của bạn đang được xử lý. Chúng tôi sẽ liên
          hệ với bạn ngay.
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
          Đóng
        </Button>
      </Card>
    )
  }

  return null
}
