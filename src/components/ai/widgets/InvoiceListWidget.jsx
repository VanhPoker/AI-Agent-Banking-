import React from 'react'
import { Card } from '@/components/ui/card'

function renderInvoiceList(title, invoices, color, bgColor) {
  if (!invoices || invoices.length === 0) return null
  return (
    <div className='mb-6'>
      <div className='flex items-center gap-2 mb-3'>
        <div className={`w-3 h-3 rounded-full ${bgColor}`}></div>
        <h5 className={`font-medium ${color} text-sm`}>
          {title} ({invoices.length})
        </h5>
      </div>
      <div className='space-y-3'>
        {invoices.map((inv, idx) => (
          <div
            key={inv.id || idx}
            className='p-3 rounded-lg bg-white border border-gray-100 hover:shadow-sm transition-shadow'
          >
            <div className='flex justify-between items-start mb-2'>
              <span className='font-medium text-gray-800 text-sm'>
                {inv.supplier_name}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  inv.payment_status === 'pending'
                    ? 'bg-yellow-100 text-yellow-700'
                    : inv.payment_status === 'done'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                }`}
              >
                {inv.invoice_type}
              </span>
            </div>

            <div className='flex justify-between items-center'>
              <div className='text-xs text-gray-500'>
                {inv.billing_month?.slice(0, 7)} • Hạn: {inv.due_date}
              </div>
              <div className='font-semibold text-gray-900 text-sm'>
                {inv.amount?.toLocaleString()} ₫
              </div>
            </div>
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

  const totalInvoices = _pending.length + _paid.length + _overdue.length

  return (
    <Card className='p-5 bg-gradient-to-br from-white to-gray-50 border border-gray-200 w-full max-w-lg shadow-sm'>
      <div className='flex items-center justify-between mb-4'>
        <h4 className='font-semibold text-gray-800 text-lg'>Hóa đơn</h4>
        <span className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full'>
          {totalInvoices} hóa đơn
        </span>
      </div>

      {renderInvoiceList(
        'Chưa thanh toán',
        _pending,
        'text-amber-700',
        'bg-amber-400'
      )}
      {renderInvoiceList('Quá hạn', _overdue, 'text-red-700', 'bg-red-400')}
      {renderInvoiceList(
        'Đã thanh toán',
        _paid,
        'text-emerald-700',
        'bg-emerald-400'
      )}

      {totalInvoices === 0 && (
        <div className='text-center py-8'>
          <div className='w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3'>
            <svg
              className='w-6 h-6 text-gray-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
              />
            </svg>
          </div>
          <p className='text-gray-500 text-sm'>Chưa có hóa đơn nào</p>
        </div>
      )}
    </Card>
  )
}
