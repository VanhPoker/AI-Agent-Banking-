import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { BellRing, CheckCircle } from 'lucide-react'

export default function ReminderWidgetComponent({ 
  state = {}, 
  onAction, 
  flowId 
}) {
  const { step, task: initialTask } = state
  const [task, setTask] = useState(initialTask || '')
  const [date, setDate] = useState('')

  useEffect(() => {
    setTask(initialTask)
  }, [initialTask])

  if (step === 'setup') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
        <div className='text-center mb-2'>
          <BellRing className='w-8 h-8 text-yellow-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>🔔 Đặt lời nhắc</h4>
        </div>
        <div className='space-y-2'>
          <div>
            <Label htmlFor='task'>Nội dung nhắc nhở</Label>
            <Input
              id='task'
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder='VD: Thanh toán hóa đơn điện'
            />
          </div>
          <div>
            <Label htmlFor='date'>Ngày nhắc</Label>
            <Input
              id='date'
              type='date'
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
        <Button
          className='w-full'
          disabled={!task || !date}
          onClick={() =>
            onAction({
              type: 'TRIGGER_ACTION',
              flowId,
              payload: { actionName: 'setReminder', data: { task, date } }
            })
          }
        >
          Đặt lời nhắc
        </Button>
      </Card>
    )
  }

  if (step === 'confirmation') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm text-center space-y-3'>
        <CheckCircle className='w-8 h-8 text-green-500 mx-auto mb-2' />
        <h4 className='font-semibold text-gray-800'>Đã đặt lời nhắc!</h4>
        <p className='text-sm text-gray-600'>
          Chúng tôi sẽ nhắc bạn "{state.task}" vào ngày{' '}
          {new Date(state.date).toLocaleDateString('vi-VN')}.
        </p>
      </Card>
    )
  }

  return null
}
