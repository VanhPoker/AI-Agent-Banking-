
import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calculator, FileText, HelpCircle } from 'lucide-react'

interface TaxWidgetComponentProps {
  state: any
  onAction: (action: any) => void
  flowId: string
  onSetInputMessage?: (message: string) => void
}

export default function TaxWidgetComponent({ 
  state, 
  onAction, 
  flowId, 
  onSetInputMessage 
}: TaxWidgetComponentProps) {
  const taxInfo = [
    { label: 'Mức lương chịu thuế', value: '11,000,000 VND', icon: Calculator },
    { label: 'Thuế đã nộp', value: '550,000 VND', icon: FileText },
    { label: 'Thuế còn phải nộp', value: '0 VND', icon: HelpCircle }
  ]

  return (
    <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
      <div className='flex items-center gap-3 mb-3'>
        <Calculator className='w-6 h-6 text-blue-600' />
        <h4 className='font-semibold text-gray-800'>💰 Tư vấn thuế</h4>
      </div>

      <div className='space-y-3'>
        {taxInfo.map((item, index) => (
          <div key={index} className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
            <div className='flex items-center gap-2'>
              <item.icon className='w-4 h-4 text-blue-600' />
              <span className='text-sm text-gray-600'>{item.label}</span>
            </div>
            <span className='font-medium text-gray-800'>{item.value}</span>
          </div>
        ))}
      </div>

      <div className='bg-blue-50 p-3 rounded-lg border border-blue-200'>
        <p className='text-sm text-blue-800'>
          <strong>Lưu ý:</strong> Hạn nộp tờ khai thuế thu nhập cá nhân năm 2024 là ngày 31/03/2025.
        </p>
      </div>

      <div className='flex gap-2 mt-4'>
        <Button
          size='sm'
          variant='outline'
          className='flex-1'
          onClick={() => onSetInputMessage?.('Tính thuế thu nhập cá nhân')}
        >
          Tính thuế
        </Button>
        <Button
          size='sm'
          className='flex-1'
          onClick={() => onSetInputMessage?.('Hướng dẫn nộp thuế online')}
        >
          Hướng dẫn nộp
        </Button>
      </div>
    </Card>
  )
}
