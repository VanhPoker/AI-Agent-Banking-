import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AccountChoicesWidget({ state = {}, onAction, flowId }) {
  const { accounts = [], removeSelf } = state

  const handleSelect = (acc) => {
    // Gửi về backend qua custom event
    window.dispatchEvent(
      new CustomEvent('livekit-account-choices-selected', {
        detail: acc
      })
    )
    // Gọi onAction nếu cần
    onAction &&
      onAction({ type: 'ACCOUNT_CHOICES_SELECTED', payload: acc, flowId })
    // Đóng widget sau khi chọn
    if (removeSelf) removeSelf()
  }

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Chọn tài khoản</h4>
      <div className='space-y-2'>
        {accounts
          .filter(
            (acc) => acc.blockStatus !== 'done' && acc.unblockStatus !== 'done'
          )
          .map((acc, idx) => (
            <div
              key={acc.account_number || idx}
              className='flex items-center justify-between bg-gray-50 rounded p-2'
            >
              <div>
                <div className='font-medium'>{acc.account_type}</div>
                <div className='text-xs text-gray-500'>
                  {acc.account_number}
                </div>
                <div className='text-xs text-gray-500'>
                  Số dư: {acc.balance?.toLocaleString()} VND
                </div>
                {acc.blockStatus && (
                  <div
                    className={`text-xs mt-1 ${
                      acc.blockStatus === 'done'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {acc.blockStatus === 'done'
                      ? acc.blockMessage || 'Khóa tài khoản thành công'
                      : acc.blockMessage || 'Khóa tài khoản thất bại'}
                  </div>
                )}
              </div>
              <Button
                size='sm'
                onClick={() => handleSelect(acc)}
                disabled={acc.blockStatus === 'done'}
              >
                Chọn
              </Button>
            </div>
          ))}
      </div>
    </Card>
  )
}
