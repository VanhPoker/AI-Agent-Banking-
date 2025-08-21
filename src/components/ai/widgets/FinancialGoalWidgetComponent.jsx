import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Target,
  TrendingUp,
  Shield,
  CreditCard,
  Umbrella,
  Sun
} from 'lucide-react'

export default function FinancialGoalWidgetComponent({
  state,
  onAction,
  flowId
}) {
  const { step, goalTypes, goalType, goalName, targetAmount, timeline } = state
  const [localGoalName, setLocalGoalName] = useState('')
  const [localAmount, setLocalAmount] = useState('')
  const [localTimeline, setLocalTimeline] = useState('')

  useEffect(() => {
    if (step === 'select_type') {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, onAction, flowId])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num)

  const getGoalIcon = (type) => {
    switch (type) {
      case 'savings':
        return <Target className='w-6 h-6 text-green-500' />
      case 'investment':
        return <TrendingUp className='w-6 h-6 text-blue-500' />
      case 'debt_payoff':
        return <CreditCard className='w-6 h-6 text-red-500' />
      case 'emergency_fund':
        return <Shield className='w-6 h-6 text-purple-500' />
      case 'retirement':
        return <Sun className='w-6 h-6 text-orange-500' />
      default:
        return <Target className='w-6 h-6 text-gray-500' />
    }
  }

  switch (step) {
    case 'select_type':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <Target className='w-8 h-8 text-blue-500 mx-auto mb-2' />
            <h4 className='font-semibold text-gray-800'>
              🎯 Mục tiêu tài chính
            </h4>
            <p className='text-sm text-gray-600'>
              Chọn loại mục tiêu bạn muốn thiết lập
            </p>
          </div>

          <div className='space-y-2'>
            {goalTypes?.map((type) => (
              <div
                key={type.id}
                className='flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer'
                onClick={() =>
                  onAction({
                    type: 'TRIGGER_ACTION',
                    flowId,
                    payload: {
                      actionName: 'selectGoalType',
                      data: { goalType: type.id }
                    }
                  })
                }
              >
                <span className='text-2xl'>{type.icon}</span>
                <div className='flex-1'>
                  <p className='font-medium'>{type.name}</p>
                </div>
                <Button size='sm' variant='outline'>
                  Chọn
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )

    case 'input_details':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            {getGoalIcon(goalType)}
            <h4 className='font-semibold text-gray-800'>
              📝 Chi tiết mục tiêu
            </h4>
            <p className='text-sm text-gray-600'>Nhập thông tin cụ thể</p>
          </div>

          <div className='space-y-3'>
            <div>
              <label className='text-sm font-medium text-gray-700'>
                Tên mục tiêu
              </label>
              <Input
                placeholder='Ví dụ: Mua nhà, Du lịch châu Âu...'
                value={localGoalName}
                onChange={(e) => setLocalGoalName(e.target.value)}
              />
            </div>

            <div>
              <label className='text-sm font-medium text-gray-700'>
                Số tiền cần thiết (VND)
              </label>
              <Input
                placeholder='Ví dụ: 500000000'
                value={localAmount}
                onChange={(e) => setLocalAmount(e.target.value)}
                type='number'
              />
            </div>

            <div>
              <label className='text-sm font-medium text-gray-700'>
                Thời gian (tháng)
              </label>
              <Input
                placeholder='Ví dụ: 36'
                value={localTimeline}
                onChange={(e) => setLocalTimeline(e.target.value)}
                type='number'
              />
            </div>

            <Button
              className='w-full'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: {
                    actionName: 'setGoalDetails',
                    data: {
                      goalName: localGoalName,
                      targetAmount: parseInt(localAmount),
                      timeline: parseInt(localTimeline)
                    }
                  }
                })
              }
              disabled={!localGoalName || !localAmount || !localTimeline}
            >
              Tiếp tục
            </Button>
          </div>
        </Card>
      )

    case 'confirm':
      const monthlyAmount = targetAmount / timeline
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <h4 className='font-semibold text-gray-800'>
              🔄 Xác nhận mục tiêu
            </h4>
          </div>

          <div className='space-y-3 bg-gray-50 p-3 rounded-lg'>
            <div className='flex justify-between'>
              <span>Mục tiêu:</span>
              <strong>{goalName}</strong>
            </div>
            <div className='flex justify-between'>
              <span>Số tiền:</span>
              <strong className='text-green-600'>
                {formatCurrency(targetAmount)}
              </strong>
            </div>
            <div className='flex justify-between'>
              <span>Thời gian:</span>
              <strong>{timeline} tháng</strong>
            </div>
            <div className='flex justify-between'>
              <span>Hàng tháng cần:</span>
              <strong className='text-blue-600'>
                {formatCurrency(monthlyAmount)}
              </strong>
            </div>
          </div>

          <div className='flex gap-2'>
            <Button variant='outline' className='flex-1'>
              Chỉnh sửa
            </Button>
            <Button
              className='flex-1'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: { actionName: 'confirmGoal' }
                })
              }
            >
              Xác nhận
            </Button>
          </div>
        </Card>
      )

    case 'completed':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <Target className='w-10 h-10 text-green-500 mx-auto mb-2' />
            <h4 className='font-semibold text-green-700'>
              ✅ Đã tạo mục tiêu!
            </h4>
          </div>

          <div className='bg-green-50 p-3 rounded-lg text-sm'>
            <p className='font-medium text-green-700'>🎉 Thành công!</p>
            <p className='text-gray-700'>Mục tiêu "{goalName}" đã được tạo</p>
          </div>

          <Button className='w-full' onClick={() => window.location.reload()}>
            Hoàn tất
          </Button>
        </Card>
      )

    default:
      return <div className='p-2 text-xs'>Đang khởi tạo...</div>
  }
}
