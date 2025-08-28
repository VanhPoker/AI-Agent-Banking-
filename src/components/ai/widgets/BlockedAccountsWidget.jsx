import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function BlockedAccountsWidget({
  state = {},
  onAction,
  flowId
}) {
  const { accounts = [], removeSelf } = state

  const handleUnlock = (acc) => {
    window.dispatchEvent(
      new CustomEvent('livekit-blocked-account-unlock', {
        detail: acc
      })
    )
    onAction &&
      onAction({ type: 'BLOCKED_ACCOUNT_UNLOCK', payload: acc, flowId })
    if (removeSelf) removeSelf()
  }

  return (
    <Card className='p-4 bg-red-50 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-red-800 mb-3'>Tài khoản đã khóa</h4>
      <div className='space-y-2'>
        {accounts
          .filter(
            (acc) => acc.blockStatus !== 'done' && acc.unblockStatus !== 'done'
          )
          .map((acc, idx) => (
            <div
              key={acc.account_number || idx}
              className='flex items-center justify-between bg-white rounded p-2 border border-red-100'
            >
              <div>
                <div className='font-medium text-red-700'>
                  {acc.account_type}
                </div>
                <div className='text-xs text-gray-500'>
                  {acc.account_number}
                </div>
                <div className='text-xs text-gray-500'>
                  Số dư: {acc.balance?.toLocaleString()} VND
                </div>
                {acc.blockStatus && (
                  <div
                    className={`text-xs mt-1 ${acc.blockStatus === 'PENDING' ? 'text-yellow-600' : 'text-red-600'}`}
                  >
                    {acc.blockStatus === 'PENDING'
                      ? 'Đang chờ xử lý'
                      : 'Đã bị khóa'}
                  </div>
                )}
                {acc.unblockStatus && (
                  <div
                    className={`text-xs mt-1 ${
                      acc.unblockStatus === 'done'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {acc.unblockStatus === 'done'
                      ? acc.unblockMessage || 'Mở tài khoản thành công'
                      : acc.unblockMessage || 'Mở tài khoản thất bại'}
                  </div>
                )}
              </div>
              <Button
                size='sm'
                variant='outline'
                onClick={() => handleUnlock(acc)}
              >
                Mở khóa
              </Button>
            </div>
          ))}
      </div>
    </Card>
  )
}
