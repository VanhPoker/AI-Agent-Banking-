import React from 'react'
import { Card } from '@/components/ui/card'

export default function InvoiceDetailWidget({ state = {} }) {
  const inv = state.invoice || {}

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Chi tiết hóa đơn</h4>
      <div className='space-y-2'>
        <div className='p-2 rounded bg-gray-50 flex flex-col border border-gray-100'>
          <span className='font-medium text-blue-700'>
            {inv.supplier_name} ({inv.invoice_type})
          </span>
          <span className='text-xs text-gray-500'>
            Tháng: {inv.billing_month?.slice(0, 7)}
          </span>
          <span className='text-xs text-gray-500'>
            Hạn thanh toán: {inv.due_date}
          </span>
          <span className='text-xs text-gray-500'>
            Trạng thái:{' '}
            {inv.payment_status === 'pending'
              ? 'Chưa thanh toán'
              : inv.payment_status === 'expired'
                ? 'Đã hết hạn'
                : inv.payment_status}
          </span>
          <span className='font-medium text-red-600'>
            Số tiền: {inv.amount?.toLocaleString()} VND
          </span>
          {inv.notes && (
            <span className='text-xs text-gray-400'>Ghi chú: {inv.notes}</span>
          )}
        </div>
      </div>
    </Card>
  )
}
