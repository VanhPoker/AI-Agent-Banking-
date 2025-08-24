import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Lightbulb,
  Award
} from 'lucide-react'

export default function CreditScoreWidgetComponent({
  state,
  onAction,
  flowId
}) {
  const { step, score, rating, factors, improvements, subIntent } = state

  useEffect(() => {
    // FIXED: Prevent infinite loops with proper state checking
    if (
      (step === 'loading' || (!score && step !== 'tips')) &&
      !state._initTriggered
    ) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, score, state._initTriggered, onAction, flowId])

  const getScoreColor = (score) => {
    if (score >= 750) return 'text-green-600'
    if (score >= 650) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreIcon = (score) => {
    if (score >= 750) return <Award className='w-8 h-8 text-green-500' />
    if (score >= 650) return <TrendingUp className='w-8 h-8 text-yellow-500' />
    return <AlertCircle className='w-8 h-8 text-red-500' />
  }

  if (step === 'loading') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3 text-center'>
        <div className='w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto'>
          <div className='w-4 h-4 bg-blue-500 rounded-full animate-pulse'></div>
        </div>
        <p className='text-sm text-gray-600'>Đang kiểm tra điểm tín dụng...</p>
      </Card>
    )
  }

  if (step === 'display') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-4'>
        <div className='text-center'>
          {getScoreIcon(score)}
          <h4 className='font-semibold text-gray-800'>
            ⭐ Điểm tín dụng của bạn
          </h4>
          <div className='mt-2'>
            <p className={`text-3xl font-bold ${getScoreColor(score)}`}>
              {score}
            </p>
            <p className='text-sm text-gray-600'>
              Xếp hạng: <strong>{rating}</strong>
            </p>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className='space-y-2'>
          <h6 className='text-sm font-semibold text-gray-700'>
            Các yếu tố ảnh hưởng:
          </h6>
          {factors?.map((factor, index) => (
            <div
              key={index}
              className='flex items-center justify-between p-2 bg-gray-50 rounded'
            >
              <div>
                <p className='text-sm font-medium'>{factor.factor}</p>
                <p className='text-xs text-gray-600'>{factor.description}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded ${
                  factor.impact === 'Tích cực'
                    ? 'bg-green-100 text-green-800'
                    : factor.impact === 'Trung tính'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                }`}
              >
                {factor.impact}
              </span>
            </div>
          ))}
        </div>

        {/* Personalized Action Buttons */}
        <div className='flex gap-2'>
          <Button
            size='sm'
            variant='outline'
            className='flex-1'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: { actionName: 'showTips' }
              })
            }
          >
            <Lightbulb className='w-4 h-4 mr-1' />
            Cải thiện điểm
          </Button>
          {score < 700 && (
            <Button size='sm' className='flex-1'>
              <TrendingUp className='w-4 h-4 mr-1' />
              Tư vấn
            </Button>
          )}
        </div>
      </Card>
    )
  }

  if (step === 'tips') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <Lightbulb className='w-8 h-8 text-yellow-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>
            💡 Cải thiện điểm tín dụng
          </h4>
          <p className='text-sm text-gray-600'>
            Dành riêng cho bạn (điểm hiện tại: {score})
          </p>
        </div>

        {/* Personalized Tips */}
        <div className='space-y-3'>
          <div className='bg-blue-50 border border-blue-200 p-3 rounded-lg'>
            <div className='flex items-start gap-2'>
              <div className='w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold'>
                1
              </div>
              <div>
                <p className='text-sm font-semibold text-blue-800'>
                  Ưu tiên hàng đầu
                </p>
                <p className='text-xs text-blue-700'>
                  Giảm tỷ lệ sử dụng thẻ tín dụng từ 45% xuống dưới 30%. Điều
                  này có thể tăng 15-25 điểm.
                </p>
              </div>
            </div>
          </div>

          <div className='bg-green-50 border border-green-200 p-3 rounded-lg'>
            <div className='flex items-start gap-2'>
              <div className='w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold'>
                2
              </div>
              <div>
                <p className='text-sm font-semibold text-green-800'>
                  Duy trì thế mạnh
                </p>
                <p className='text-xs text-green-700'>
                  Tiếp tục thanh toán đúng hạn như bạn đã làm. Điều này đang
                  giúp bạn rất nhiều!
                </p>
              </div>
            </div>
          </div>

          <div className='bg-yellow-50 border border-yellow-200 p-3 rounded-lg'>
            <div className='flex items-start gap-2'>
              <div className='w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold'>
                3
              </div>
              <div>
                <p className='text-sm font-semibold text-yellow-800'>
                  Cơ hội tăng điểm
                </p>
                <p className='text-xs text-yellow-700'>
                  Mở thêm 1 thẻ tín dụng khác để đa dạng hóa danh mục tín dụng.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className='bg-gray-50 p-3 rounded-lg'>
          <h6 className='text-sm font-semibold text-gray-700 mb-2'>
            📅 Kế hoạch cải thiện
          </h6>
          <div className='space-y-1 text-xs text-gray-600'>
            <div className='flex justify-between'>
              <span>• Tháng 1-2:</span>
              <span>Giảm sử dụng thẻ → +15 điểm</span>
            </div>
            <div className='flex justify-between'>
              <span>• Tháng 3-6:</span>
              <span>Duy trì thói quen → +10 điểm</span>
            </div>
            <div className='flex justify-between font-semibold'>
              <span>Điểm dự kiến sau 6 tháng:</span>
              <span className='text-green-600'>{score + 25}</span>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return <div>Đang tải...</div>
}
