
import React from 'react'
import { Card } from '@/components/ui/card'
import { HelpCircle } from 'lucide-react'

interface HelpWidgetComponentProps {
  state: any
  onAction: (action: any) => void
  flowId: string
}

export default function HelpWidgetComponent({ state, onAction, flowId }: HelpWidgetComponentProps) {
  return (
    <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
      <div className='flex items-center gap-3 mb-2'>
        <HelpCircle className='w-6 h-6 text-green-600' />
        <h4 className='font-semibold text-gray-800'>❓ Trợ giúp & Hướng dẫn</h4>
      </div>
      <p className='text-sm text-gray-600'>
        Bạn có thể hỏi tôi bất cứ điều gì! Ví dụ:
      </p>
      <ul className='list-disc list-inside text-sm text-gray-600 space-y-1'>
        <li>"Chuyển 500k cho mẹ"</li>
        <li>"Tháng này tôi tiêu bao nhiêu?"</li>
        <li>"Mở tài khoản tiết kiệm"</li>
        <li>"Điểm tín dụng của tôi"</li>
      </ul>
    </Card>
  )
}
