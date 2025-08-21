import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, CheckCircle, Send } from 'lucide-react'

export default function CreditCardWidgetComponent({ state, onAction, flowId }) {
  const { step, cardTypes, selectedCard } = state

  useEffect(() => {
    if (step === 'select_type' && cardTypes.length === 0) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, cardTypes, onAction, flowId])

  if (step === 'select_type') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <CreditCard className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>
            💳 Đăng ký thẻ tín dụng
          </h4>
          <p className='text-sm text-gray-600'>Chọn loại thẻ bạn quan tâm</p>
        </div>
        <div className='space-y-2'>
          {cardTypes?.map((card) => (
            <div
              key={card.id}
              className='flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: {
                    actionName: 'selectCard',
                    data: { cardId: card.id }
                  }
                })
              }
            >
              <span className='text-2xl'>{card.icon}</span>
              <div>
                <p className='font-medium'>{card.name}</p>
                <p className='text-xs text-gray-500'>{card.feature}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )
  }

  if (step === 'application' && selectedCard) {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <span className='text-4xl'>{selectedCard.icon}</span>
          <h4 className='font-semibold text-gray-800'>{selectedCard.name}</h4>
          <p className='text-sm text-gray-600'>{selectedCard.feature}</p>
        </div>
        <p className='text-xs text-gray-500 text-center'>
          Chúng tôi sẽ sử dụng thông tin hồ sơ của bạn để đăng ký. Bấm "Xác
          nhận" để tiếp tục.
        </p>
        <Button
          className='w-full gold-gradient text-white'
          onClick={() =>
            onAction({
              type: 'TRIGGER_ACTION',
              flowId,
              payload: { actionName: 'confirmApplication' }
            })
          }
        >
          <Send className='w-4 h-4 mr-2' />
          Xác nhận đăng ký
        </Button>
      </Card>
    )
  }

  if (step === 'confirmation') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm text-center space-y-3'>
        <CheckCircle className='w-8 h-8 text-green-500 mx-auto mb-2' />
        <h4 className='font-semibold text-gray-800'>Đăng ký thành công!</h4>
        <p className='text-sm text-gray-600'>
          Yêu cầu mở thẻ {selectedCard.name} của bạn đã được gửi. Chúng tôi sẽ
          liên hệ với bạn trong vòng 24 giờ.
        </p>
      </Card>
    )
  }

  return null
}
