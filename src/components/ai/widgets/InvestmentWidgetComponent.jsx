import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { TrendingUp, Shield, AlertTriangle, CheckCircle } from 'lucide-react'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

export default function InvestmentWidgetComponent({ state, onAction, flowId }) {
  const { step, riskLevel, portfolio, investmentAmount, personalizedInsights } =
    state

  useEffect(() => {
    if (step === 'risk_assessment' && !state._initTriggered) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, state._initTriggered, onAction, flowId])

  const formatCurrency = (num) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num)

  const getRiskIcon = (level) => {
    switch (level) {
      case 'safe':
        return <Shield className='w-5 h-5 text-green-500' />
      case 'moderate':
        return <TrendingUp className='w-5 h-5 text-blue-500' />
      case 'aggressive':
        return <AlertTriangle className='w-5 h-5 text-red-500' />
      default:
        return <Shield className='w-5 h-5 text-gray-500' />
    }
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'safe':
        return 'bg-green-50 border-green-200'
      case 'moderate':
        return 'bg-blue-50 border-blue-200'
      case 'aggressive':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  if (step === 'risk_assessment') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <TrendingUp className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>📈 Tư vấn đầu tư</h4>
          <p className='text-sm text-gray-600'>
            Dựa trên tình hình tài chính của bạn
          </p>
        </div>

        {/* Personalized Financial Overview */}
        <div className='bg-blue-50 border border-blue-200 p-3 rounded-lg'>
          <div className='flex items-center gap-2 mb-2'>
            <TrendingUp className='w-4 h-4 text-blue-600' />
            <span className='text-sm font-semibold text-blue-800'>
              Phân tích tài chính cá nhân
            </span>
          </div>
          <div className='text-xs text-blue-700 space-y-1'>
            <div className='flex justify-between'>
              <span>Thu nhập hàng tháng:</span>
              <strong>25,000,000 VND</strong>
            </div>
            <div className='flex justify-between'>
              <span>Chi tiêu trung bình:</span>
              <strong>12,300,000 VND</strong>
            </div>
            <div className='flex justify-between'>
              <span>Khả năng đầu tư:</span>
              <strong className='text-green-600'>
                5,000,000 - 8,000,000 VND/tháng
              </strong>
            </div>
          </div>
        </div>

        <div className='space-y-3'>
          <div
            className='border rounded-lg p-4 hover:bg-green-50 cursor-pointer transition-colors relative'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: { actionName: 'setRiskLevel', data: { level: 'safe' } }
              })
            }
          >
            <div className='flex items-center gap-3 mb-2'>
              <Shield className='w-6 h-6 text-green-500' />
              <div>
                <h5 className='font-semibold text-gray-800'>An toàn</h5>
                <p className='text-sm text-gray-600'>Ưu tiên bảo vệ vốn</p>
              </div>
              <div className='absolute top-2 right-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded'>
                Phù hợp
              </div>
            </div>
            <p className='text-xs text-gray-500'>
              Lợi nhuận dự kiến: 4-6%/năm • Có thể đầu tư: 3-5 triệu/tháng
            </p>
            <p className='text-xs text-blue-600 mt-1'>
              💡 Phù hợp với thu nhập ổn định của bạn
            </p>
          </div>

          <div
            className='border rounded-lg p-4 hover:bg-blue-50 cursor-pointer transition-colors relative'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: {
                  actionName: 'setRiskLevel',
                  data: { level: 'moderate' }
                }
              })
            }
          >
            <div className='flex items-center gap-3 mb-2'>
              <TrendingUp className='w-6 h-6 text-blue-500' />
              <div>
                <h5 className='font-semibold text-gray-800'>Cân bằng</h5>
                <p className='text-sm text-gray-600'>
                  Cân bằng rủi ro và lợi nhuận
                </p>
              </div>
              <div className='absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded'>
                Được đề xuất
              </div>
            </div>
            <p className='text-xs text-gray-500'>
              Lợi nhuận dự kiến: 6-10%/năm • Có thể đầu tư: 5-8 triệu/tháng
            </p>
            <p className='text-xs text-blue-600 mt-1'>
              💡 Dựa trên khả năng tiết kiệm 12.7 triệu/tháng của bạn
            </p>
          </div>

          <div
            className='border rounded-lg p-4 hover:bg-red-50 cursor-pointer transition-colors'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: {
                  actionName: 'setRiskLevel',
                  data: { level: 'aggressive' }
                }
              })
            }
          >
            <div className='flex items-center gap-3 mb-2'>
              <AlertTriangle className='w-6 h-6 text-red-500' />
              <div>
                <h5 className='font-semibold text-gray-800'>Tăng trưởng</h5>
                <p className='text-sm text-gray-600'>
                  Chấp nhận rủi ro để tối đa hóa lợi nhuận
                </p>
              </div>
            </div>
            <p className='text-xs text-gray-500'>
              Lợi nhuận dự kiến: 10-15%/năm • Chỉ nên đầu tư 20-30% tổng tài sản
            </p>
            <p className='text-xs text-orange-600 mt-1'>
              ⚠️ Cần có quỹ dự phòng trước khi chọn mức này
            </p>
          </div>
        </div>
      </Card>
    )
  }

  if (step === 'portfolio_suggestion') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${getRiskColor(riskLevel)}`}
          >
            {getRiskIcon(riskLevel)}
          </div>
          <h4 className='font-semibold text-gray-800'>{portfolio?.name}</h4>
          <p className='text-sm text-gray-600'>
            Được đề xuất dựa trên hồ sơ tài chính của bạn
          </p>
        </div>

        {/* Removed PieChart and related components as per the outline */}

        {/* Portfolio Allocation with personalized amounts */}
        <div className='space-y-2'>
          <h6 className='text-sm font-semibold text-gray-700'>
            Phân bổ đầu tư đề xuất:
          </h6>
          {portfolio?.allocation.map((item, index) => (
            <div
              key={index}
              className='flex justify-between items-center p-2 bg-gray-50 rounded'
            >
              <span className='text-sm'>{item.type}</span>
              <div className='text-right'>
                <p className='text-sm font-semibold'>{item.percentage}%</p>
                <p className='text-xs text-gray-500'>
                  ≈ {formatCurrency((5000000 * item.percentage) / 100)}/tháng
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Personalized Investment Input */}
        <div className='bg-yellow-50 border border-yellow-200 p-3 rounded-lg'>
          <h6 className='text-sm font-semibold text-yellow-800 mb-2'>
            💰 Bạn muốn đầu tư bao nhiêu?
          </h6>
          <div className='flex gap-2 flex-wrap'>
            {['3 triệu', '5 triệu', '8 triệu', '10 triệu'].map((amount) => (
              <Button
                key={amount}
                size='sm'
                variant='outline'
                className='text-xs'
                onClick={() => {
                  const numAmount = parseInt(amount) * 1000000
                  onAction({
                    type: 'TRIGGER_ACTION',
                    flowId,
                    payload: {
                      actionName: 'confirmInvestment',
                      data: { amount: numAmount }
                    }
                  })
                }}
              >
                {amount}
              </Button>
            ))}
          </div>
          <p className='text-xs text-yellow-700 mt-2'>
            💡 Dựa trên khả năng tiết kiệm {formatCurrency(12700000)}/tháng, bạn
            nên đầu tư tối đa {formatCurrency(8000000)}/tháng
          </p>
        </div>

        <div className='bg-gray-50 p-3 rounded-lg'>
          <div className='flex justify-between text-sm'>
            <span>Lợi nhuận dự kiến:</span>
            <strong className='text-green-600'>
              {portfolio?.expectedReturn}
            </strong>
          </div>
          <div className='flex justify-between text-sm'>
            <span>Mức độ rủi ro:</span>
            <strong>{portfolio?.risk}</strong>
          </div>
        </div>
      </Card>
    )
  }

  if (step === 'confirmation') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <CheckCircle className='w-8 h-8 text-green-500 mx-auto mb-2' />
          <h4 className='font-semibold text-green-700'>
            ✅ Gợi ý đầu tư hoàn tất!
          </h4>
        </div>

        <div className='space-y-3 bg-gray-50 p-3 rounded-lg text-sm'>
          <div className='flex justify-between'>
            <span>Danh mục:</span>
            <strong>{portfolio?.name}</strong>
          </div>
          <div className='flex justify-between'>
            <span>Số tiền đầu tư:</span>
            <strong className='text-green-600'>
              {formatCurrency(investmentAmount)}
            </strong>
          </div>
          <div className='flex justify-between'>
            <span>Lợi nhuận dự kiến:</span>
            <strong>{portfolio?.expectedReturn}</strong>
          </div>
          <div className='flex justify-between'>
            <span>Mức độ rủi ro:</span>
            <strong>{portfolio?.risk}</strong>
          </div>
        </div>

        <div className='bg-yellow-50 p-3 rounded-lg text-sm'>
          <p className='font-medium text-yellow-700'>⚠️ Lưu ý quan trọng:</p>
          <p className='text-gray-700 text-xs mt-1'>
            Đây chỉ là gợi ý đầu tư. Vui lòng tham khảo ý kiến chuyên gia trước
            khi đưa ra quyết định cuối cùng.
          </p>
        </div>

        <div className='flex gap-2'>
          <Button
            variant='outline'
            className='flex-1'
            onClick={() => window.location.reload()}
          >
            Tư vấn khác
          </Button>
          <Button className='flex-1' onClick={() => window.location.reload()}>
            Liên hệ tư vấn viên
          </Button>
        </div>
      </Card>
    )
  }

  return <div className='p-2 text-xs'>Đang khởi tạo tư vấn đầu tư...</div>
}
