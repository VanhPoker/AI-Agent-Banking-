import React from 'react'
import { Card } from '@/components/ui/card'

function renderInvoiceList(title, invoices, color) {
  if (!invoices || invoices.length === 0) return null
  return (
    <div className='mb-4'>
      <h5 className={`font-semibold mb-2 ${color}`}>{title}</h5>
      <div className='space-y-2'>
        {invoices.map((inv, idx) => (
          <div
            key={inv.id || idx}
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
                : inv.payment_status === 'done'
                  ? 'Đã thanh toán'
                  : 'Khác'}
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
      </div>
    </div>
  )
}

export default function InvoiceListWidget({ state = {} }) {
  const { invoices = [], paid = [], pending = [], overdue = [] } = state

  // Nếu backend chỉ trả về invoices, tự phân loại
  const allInvoices = invoices.length
    ? invoices
    : [...(paid || []), ...(pending || []), ...(overdue || [])]

  const _pending = pending.length
    ? pending
    : allInvoices.filter((inv) => inv.payment_status === 'pending')
  const _paid = paid.length
    ? paid
    : allInvoices.filter((inv) => inv.payment_status === 'done')
  const _overdue = overdue.length
    ? overdue
    : allInvoices.filter((inv) => inv.payment_status === 'overdue')

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Danh sách hóa đơn</h4>
      {renderInvoiceList('Chưa thanh toán', _pending, 'text-yellow-600')}
      {renderInvoiceList('Đã thanh toán', _paid, 'text-green-600')}
      {renderInvoiceList('Quá hạn', _overdue, 'text-red-600')}
      {_pending.length === 0 && _paid.length === 0 && _overdue.length === 0 && (
        <div className='text-gray-500 text-sm'>Không có hóa đơn nào.</div>
      )}
    </Card>
  )
}
