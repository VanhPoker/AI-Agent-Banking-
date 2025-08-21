import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Award, Info, ArrowRight } from 'lucide-react'

export default function InterestInfoWidgetComponent({
  state,
  onAction,
  flowId
}) {
  const { step, products, marketComparison } = state

  useEffect(() => {
    if (step === 'display' && !products?.length) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, products, onAction, flowId])

  if (step === 'display') {
    return (
      <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-4'>
        <div className='text-center'>
          <TrendingUp className='w-8 h-8 text-blue-500 mx-auto mb-2' />
          <h4 className='font-semibold text-gray-800'>💹 Lãi suất mới nhất</h4>
        </div>

        {/* Market Advantage */}
        <div className='bg-green-50 border border-green-200 p-3 rounded-lg'>
          <div className='flex items-center gap-2 mb-2'>
            <Award className='w-4 h-4 text-green-600' />
            <span className='text-sm font-semibold text-green-800'>
              Lãi suất ưu đãi!
            </span>
          </div>
          <div className='grid grid-cols-3 gap-2 text-xs'>
            <div className='text-center'>
              <p className='text-gray-600'>PVCombank</p>
              <p className='font-bold text-green-600'>
                {marketComparison?.pvcombank}
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-600'>Thị trường</p>
              <p className='font-medium text-gray-700'>
                {marketComparison?.market_avg}
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-600'>Ưu đãi</p>
              <p className='font-bold text-green-600'>
                {marketComparison?.advantage}
              </p>
            </div>
          </div>
        </div>

        {/* Interest Rate Products */}
        <div className='space-y-3'>
          {products?.map((product, index) => (
            <div key={index} className='border rounded-lg p-3'>
              <h6 className='font-semibold text-sm text-gray-800 mb-2'>
                {product.name}
              </h6>
              <div className='space-y-1'>
                {product.rates.map((rate, rateIndex) => (
                  <div
                    key={rateIndex}
                    className={`flex justify-between items-center py-1 px-2 rounded ${
                      rate.highlight ? 'bg-blue-50 border border-blue-200' : ''
                    }`}
                  >
                    <span className='text-sm'>{rate.period}</span>
                    <div className='flex items-center gap-1'>
                      <strong
                        className={`text-sm ${rate.highlight ? 'text-blue-600' : 'text-gray-700'}`}
                      >
                        {rate.rate}
                      </strong>
                      {rate.highlight && (
                        <Award className='w-3 h-3 text-yellow-500' />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className='flex gap-2'>
          <Button size='sm' variant='outline' className='flex-1'>
            <Info className='w-4 h-4 mr-1' />
            Chi tiết
          </Button>
          <Button size='sm' className='flex-1'>
            <ArrowRight className='w-4 h-4 mr-1' />
            Đăng ký ngay
          </Button>
        </div>
      </Card>
    )
  }

  return <div>Đang tải...</div>
}
