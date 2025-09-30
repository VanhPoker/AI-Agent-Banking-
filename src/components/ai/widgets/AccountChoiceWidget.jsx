import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Check } from 'lucide-react'

export default function AccountChoiceWidget({ state = {}, onAction }) {
  const { accounts = [] } = state
  const [selectedId, setSelectedId] = useState(null)

  const formatAccountNumber = (accountNumber) => {
    if (!accountNumber) return ''
    const cleanNumber = accountNumber.toString().replace(/\s+/g, '')
    return cleanNumber.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const handleSelect = (acc, idx) => {
    setSelectedId(acc.id || idx)

    // Delay để show animation
    setTimeout(() => {
      // Bắn event cho backend (LiveKitVoiceRoom)
      window.dispatchEvent(
        new CustomEvent('livekit-account-selected', {
          detail: acc
        })
      )
      // Gọi onAction nếu cần xử lý thêm ở AIChat
      onAction && onAction({ type: 'ACCOUNT_SELECTED', payload: acc })
    }, 300)
  }

  return (
    <Card className='p-0 bg-white border-0 w-full max-w-md shadow-lg overflow-hidden'>
      {/* Header */}
      <div className='bg-gray-50 px-6 py-4 border-b border-gray-100'>
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center'>
            <CreditCard className='w-5 h-5 text-blue-600' />
          </div>
          <div>
            <h4 className='font-semibold text-gray-900'>Chọn tài khoản nhận</h4>
            <p className='text-sm text-gray-500'>{accounts.length} tài khoản</p>
          </div>
        </div>
      </div>

      {/* Account List */}
      <div className='p-4'>
        <div className='space-y-3'>
          {accounts.map((acc, idx) => {
            const isSelected = selectedId === (acc.id || idx)

            return (
              <div
                key={acc.id || idx}
                className={`relative border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
                onClick={() => handleSelect(acc, idx)}
              >
                {/* Selection indicator */}
                {isSelected && (
                  <div className='absolute top-3 right-3 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center'>
                    <Check className='w-3 h-3 text-white' />
                  </div>
                )}

                <div className='flex items-center justify-between'>
                  <div className='flex-1'>
                    <div className='font-medium text-gray-900 mb-1'>
                      {acc.account_name || acc.receiver || 'Tài khoản'}
                    </div>
                    <div className='text-sm text-gray-500 font-mono'>
                      {formatAccountNumber(acc.receiver_account_number)}
                    </div>
                  </div>

                  <Button
                    size='sm'
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSelect(acc, idx)
                    }}
                    className={
                      isSelected
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'hover:bg-gray-100'
                    }
                  >
                    {isSelected ? 'Xác nhận' : 'Chọn'}
                  </Button>
                </div>

                {/* Selection animation */}
                {isSelected && (
                  <div className='mt-2 text-sm text-blue-600 flex items-center gap-1'>
                    <div className='w-1 h-1 bg-blue-600 rounded-full animate-pulse'></div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
