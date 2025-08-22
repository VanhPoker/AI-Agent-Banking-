import React from 'react'
import { Card } from '@/components/ui/card'

export default function UnpaidInvoiceWidget({ state = {} }) {
  const { invoices = [] } = state

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>
        Hóa đơn chưa thanh toán
      </h4>
      <div className='space-y-2'>
        {invoices.map((inv, idx) => (
          <div
            key={idx}
            className='p-2 rounded bg-gray-50 flex flex-col border border-gray-100'
          >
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
                : 'Đã hết hạn'}
            </span>
            <span className='font-medium text-red-600'>
              Số tiền: {inv.amount?.toLocaleString()} VND
            </span>
            {inv.notes && (
              <span className='text-xs text-gray-400'>
                Ghi chú: {inv.notes}
              </span>
            )}
          </div>
        ))}
        {invoices.length === 0 && (
          <div className='text-gray-500 text-sm'>Không có hóa đơn nào.</div>
        )}
      </div>
    </Card>
  )
}
