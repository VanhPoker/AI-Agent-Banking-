
import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, DollarSign, CreditCard, AlertTriangle } from 'lucide-react'

interface EmergencyWidgetComponentProps {
  state: any
  onAction: (action: any) => void
  flowId: string
  onSetInputMessage?: (message: string) => void
}

export default function EmergencyWidgetComponent({ 
  state, 
  onAction, 
  flowId, 
  onSetInputMessage 
}: EmergencyWidgetComponentProps) {
  const { options = [], step = 'options', selectedOption } = state

  const defaultOptions = [
    { id: 'hotline', name: 'Gọi tổng đài hỗ trợ 24/7', icon: Phone, color: 'bg-red-500' },
    { id: 'loan', name: 'Đăng ký khoản vay nhanh', icon: DollarSign, color: 'bg-orange-500' },
    { id: 'card_block', name: 'Khóa thẻ khẩn cấp', icon: CreditCard, color: 'bg-blue-500' }
  ]

  const emergencyOptions = options.length > 0 ? options : defaultOptions

  const handleOptionSelect = (optionId: string) => {
    onAction?.({
      type: 'TRIGGER_ACTION',
      flowId,
      payload: {
        actionName: 'selectOption',
        data: { optionId }
      }
    })
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Phone': return Phone
      case 'DollarSign': return DollarSign  
      case 'CreditCard': return CreditCard
      default: return AlertTriangle
    }
  }

  if (step === 'confirmation' && selectedOption) {
    const option = emergencyOptions.find((opt: any) => opt.id === selectedOption)
    return (
      <Card className='p-4 bg-red-50 border-0 w-full max-w-md space-y-3'>
        <div className='flex items-center gap-3 mb-3'>
          <AlertTriangle className='w-6 h-6 text-red-600' />
          <h4 className='font-semibold text-red-800'>🚨 Xác nhận khẩn cấp</h4>
        </div>
        <div className='bg-white p-3 rounded-lg border border-red-200'>
          <p className='text-sm text-gray-800'>
            Bạn đã chọn: <strong>{option?.name}</strong>
          </p>
          <p className='text-xs text-gray-600 mt-1'>
            Hành động này sẽ được thực hiện ngay lập tức.
          </p>
        </div>
        <Button 
          className='w-full bg-red-600 hover:bg-red-700 text-white'
          onClick={() => onSetInputMessage?.(`Thực hiện ${option?.name}`)}
        >
          Xác nhận thực hiện
        </Button>
      </Card>
    )
  }

  return (
    <Card className='p-4 bg-red-50 border-0 w-full max-w-md space-y-3'>
      <div className='flex items-center gap-3 mb-3'>
        <AlertTriangle className='w-6 h-6 text-red-600' />
        <h4 className='font-semibold text-red-800'>🚨 Hỗ trợ khẩn cấp</h4>
      </div>

      <div className='bg-white p-3 rounded-lg border border-red-200 mb-4'>
        <p className='text-sm text-red-800'>
          <strong>Cần trợ giúp khẩn cấp?</strong> Chọn một tùy chọn bên dưới để được hỗ trợ ngay lập tức.
        </p>
      </div>

      <div className='space-y-2'>
        {emergencyOptions.map((option: any) => {
          const IconComponent = getIcon(option.icon?.name || option.icon)
          return (
            <Button
              key={option.id}
              variant='outline'
              className='w-full justify-start h-auto p-3 hover:bg-red-50'
              onClick={() => handleOptionSelect(option.id)}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${option.color || 'bg-red-500'}`}>
                <IconComponent className='w-4 h-4 text-white' />
              </div>
              <span className='text-sm font-medium'>{option.name}</span>
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
