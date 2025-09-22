import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Banknote, Building2, FileCheck } from 'lucide-react'

export default function LoanWidgetComponent({ 
  state = {}, 
  onAction, 
  flowId 
}) {
  const { step, loanTypes, loanType, loanOptions } = state

  useEffect(() => {
    if (step === 'select_type' && !loanTypes) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, loanTypes, onAction, flowId])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num)

  if (step === 'select_type') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center'>
          <Banknote className='w-8 h-8 text-green-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🏦 Chọn loại vay</h4>
          <p className='text-sm text-gray-600'>Bạn muốn vay cho mục đích gì?</p>
        </div>
        <div className='space-y-2'>
          {loanTypes?.map((type) => (
            <div
              key={type.id}
              className='border rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: {
                    actionName: 'selectLoanType',
                    data: { type: type.id }
                  }
                })
              }
            >
              <div className='flex items-center gap-3'>
                <span className='text-2xl'>{type.icon}</span>
                <div className='flex-1'>
                  <h5 className='font-semibold'>{type.name}</h5>
                  <p className='text-sm text-gray-500'>{type.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )
  }

  if (step === 'comparison') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
        <div className='text-center'>
          <Building2 className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🆚 So sánh gói vay</h4>
          <p className='text-sm text-gray-600'>Chọn gói phù hợp với bạn</p>
        </div>
        <div className='space-y-3'>
          {loanOptions?.map((option, index) => (
            <div key={index} className='border rounded-lg p-3 space-y-2'>
              <div className='flex justify-between items-center'>
                <h5 className='font-semibold'>{option.bank}</h5>
                <span className='text-lg font-bold text-green-600'>
                  {option.rate}
                </span>
              </div>
              <div className='text-sm text-gray-600'>
                <p>Trả góp: {formatCurrency(option.monthlyPayment)}/tháng</p>
                <p>Thời hạn: {option.term}</p>
              </div>
              <div className='flex flex-wrap gap-1'>
                {option.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded'
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <Button
                size='sm'
                className='w-full'
                onClick={() =>
                  onAction({
                    type: 'TRIGGER_ACTION',
                    flowId,
                    payload: {
                      actionName: 'applyLoan',
                      data: { selectedBank: option.bank }
                    }
                  })
                }
              >
                Chọn gói này
              </Button>
            </div>
          ))}
        </div>
      </Card>
    )
  }

  if (step === 'application') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3 text-center'>
        <FileCheck className='w-12 h-12 text-green-500 mx-auto' />
        <h4 className='font-semibold text-gray-800'>Đăng ký thành công!</h4>
        <p className='text-sm text-gray-600'>
          Chúng tôi sẽ liên hệ với bạn trong 24h.
        </p>
        <Button variant='outline' className='w-full'>
          Theo dõi hồ sơ
        </Button>
      </Card>
    )
  }

  return <div>Đang tải...</div>
}
