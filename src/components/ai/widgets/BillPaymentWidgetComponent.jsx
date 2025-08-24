import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock, Calendar, Bell } from 'lucide-react'

export default function BillPaymentWidgetComponent({
  state,
  onAction,
  flowId
}) {
  const { step, selectedBills, availableBills, schedule } = state

  useEffect(() => {
    if (step === 'select_bills') {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, onAction, flowId])

  switch (step) {
    case 'select_bills':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <Bell className='w-8 h-8 text-blue-500 mx-auto mb-2' />
            <h4 className='font-semibold text-gray-800'>
              💡 Thanh toán hóa đơn tự động
            </h4>
            <p className='text-sm text-gray-600'>
              Chọn các hóa đơn bạn muốn thiết lập
            </p>
          </div>

          <div className='space-y-2'>
            {availableBills?.map((bill) => (
              <div
                key={bill.id}
                className='flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer'
                onClick={() =>
                  onAction({
                    type: 'TRIGGER_ACTION',
                    flowId,
                    payload: {
                      actionName: 'selectBill',
                      data: { billId: bill.id }
                    }
                  })
                }
              >
                <div className='flex items-center gap-3'>
                  <span className='text-2xl'>{bill.icon}</span>
                  <div>
                    <p className='font-medium'>{bill.name}</p>
                    <p className='text-sm text-gray-500'>{bill.provider}</p>
                  </div>
                </div>
                <Button size='sm' variant='outline'>
                  Chọn
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )

    case 'setup_schedule':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <Calendar className='w-8 h-8 text-blue-500 mx-auto mb-2' />
            <h4 className='font-semibold text-gray-800'>
              📅 Thiết lập lịch thanh toán
            </h4>
            <p className='text-sm text-gray-600'>
              Chọn thời gian thanh toán tự động
            </p>
          </div>

          <div className='space-y-3'>
            <div className='bg-blue-50 p-3 rounded-lg'>
              <p className='text-sm font-medium'>
                Đã chọn {selectedBills?.length} hóa đơn
              </p>
            </div>

            <div className='space-y-2'>
              {[
                'Ngày 5 hàng tháng',
                'Ngày 15 hàng tháng',
                'Ngày 25 hàng tháng'
              ].map((option) => (
                <Button
                  key={option}
                  variant='outline'
                  className='w-full justify-start'
                  onClick={() =>
                    onAction({
                      type: 'TRIGGER_ACTION',
                      flowId,
                      payload: {
                        actionName: 'confirmSchedule',
                        data: { schedule: option }
                      }
                    })
                  }
                >
                  <Clock className='w-4 h-4 mr-2' />
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </Card>
      )

    case 'confirmation':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <CheckCircle className='w-10 h-10 text-green-500 mx-auto mb-2' />
            <h4 className='font-semibold text-green-700'>
              ✅ Thiết lập thành công!
            </h4>
          </div>

          <div className='bg-green-50 p-3 rounded-lg space-y-2 text-sm'>
            <p>
              <strong>Lịch thanh toán:</strong> {schedule}
            </p>
            <p>
              <strong>Số hóa đơn:</strong> {selectedBills?.length}
            </p>
            <p className='text-green-600'>
              Hệ thống sẽ tự động thanh toán vào thời gian đã chọn
            </p>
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
