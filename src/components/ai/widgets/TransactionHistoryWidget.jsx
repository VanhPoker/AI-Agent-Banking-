import React from 'react'
import { Card } from '@/components/ui/card'

export default function TransactionHistoryWidget({
  state = {},
  onAction,
  flowId
}) {
  const { transactions = [] } = state

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Lịch sử giao dịch</h4>
      <div className='space-y-2'>
        {transactions.map((tx, idx) => (
          <div key={idx} className='p-2 rounded bg-gray-50 flex flex-col'>
            <span className='text-xs text-gray-500'>{tx.description}</span>
            <span className='font-medium text-blue-700'>
              {tx.amount?.toLocaleString()} {tx.currency}
            </span>
            <span className='text-xs text-gray-400'>
              Từ: {tx.from_account_id} → {tx.to_account_id}
            </span>
            {tx.receiver_name && (
              <span className='text-xs text-gray-500'>
                Người nhận: {tx.receiver_name}
              </span>
            )}
          </div>
        ))}
        {transactions.length === 0 && (
          <div className='text-gray-500 text-sm'>Không có giao dịch nào.</div>
        )}
      </div>
    </Card>
  )
}
