import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AccountChoiceWidget({ state = {}, onAction }) {
  const { accounts = [] } = state

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Chọn tài khoản nhận</h4>
      <div className='space-y-2'>
        {accounts.map((acc, idx) => (
          <div
            key={acc.id || idx}
            className='flex items-center justify-between bg-gray-50 rounded p-2'
          >
            <div>
              <div className='font-medium'>
                {acc.account_name || acc.receiver || 'Tài khoản'}
              </div>
              <div className='text-xs text-gray-500'>
                {acc.receiver_account_number}
              </div>
            </div>
            <Button
              size='sm'
              onClick={() => {
                // Bắn event cho backend (LiveKitVoiceRoom)
                window.dispatchEvent(
                  new CustomEvent('livekit-account-selected', {
                    detail: acc
                  })
                )
                // Gọi onAction nếu cần xử lý thêm ở AIChat
                onAction && onAction({ type: 'ACCOUNT_SELECTED', payload: acc })
              }}
            >
              Chọn
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
