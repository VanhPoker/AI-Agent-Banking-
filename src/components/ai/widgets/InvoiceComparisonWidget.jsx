import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function InvoiceComparisonWidget({ state = {}, flowId }) {
  const { comparison, removeSelf } = state
  if (!comparison) return null

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>
        So sánh hóa đơn {comparison.comparison_direction}
      </h4>
      <div className='mb-2'>
        <div className='text-sm text-gray-700 mb-1'>
          <b>Tháng {comparison.month1}:</b>{' '}
          {comparison.month1_data.total_amount?.toLocaleString()} VND (
          {comparison.month1_data.total_count} hóa đơn)
        </div>
        <div className='text-sm text-gray-700 mb-1'>
          <b>Tháng {comparison.month2}:</b>{' '}
          {comparison.month2_data.total_amount?.toLocaleString()} VND (
          {comparison.month2_data.total_count} hóa đơn)
        </div>
        <div className='text-sm text-blue-700 mt-2'>
          <b>Chênh lệch:</b>{' '}
          {comparison.delta?.total_amount?.abs?.toLocaleString()} VND
          {comparison.delta?.total_amount?.pct !== null &&
            ` (${comparison.delta.total_amount.pct > 0 ? '+' : ''}${Number(comparison.delta.total_amount.pct).toFixed(2)}%)`}
        </div>
      </div>
      <div className='text-xs text-gray-500 mb-2'>
        {comparison.filters?.invoice_type
          ? `Loại hóa đơn: ${comparison.filters.invoice_type}`
          : 'Tất cả các loại hóa đơn'}
      </div>
      {removeSelf && (
        <Button size='sm' variant='outline' onClick={removeSelf}>
          Đóng
        </Button>
      )}
    </Card>
  )
}
