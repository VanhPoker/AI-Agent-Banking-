import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react'
import PropTypes from 'prop-types'
import { getSavedRecipients } from '@/integrations/supabase/userService'

export default function TransferWidgetComponent({
  state,
  onAction,
  flowId,
  onSetInputMessage
}) {
  const { step, recipient, amount, description, transactionId } = state

  // State cho các input, khởi tạo từ prop state (LiveKit)
  const [recipientName, setRecipientName] = useState(recipient?.name || '')
  const [accountNumber, setAccountNumber] = useState(
    recipient?.accountNumber || ''
  )
  const [transferAmount, setTransferAmount] = useState(amount || 0)
  const [transferDescription, setTransferDescription] = useState(
    description || ''
  )
  const [showFullAccount, setShowFullAccount] = useState(false)

  // Khi prop thay đổi (LiveKit gửi data mới), cập nhật input
  useEffect(() => {
    setRecipientName(recipient?.name || '')
    setAccountNumber(recipient?.accountNumber || '')
    setTransferAmount(amount || 0)
    setTransferDescription(description || '')
  }, [recipient, amount, description])

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(num)
  }

  const handleConfirm = () => {
    const payloadData = {
      recipientName,
      accountNumber,
      amount: Number(transferAmount),
      description: transferDescription,
      transactionId
    }

    window.dispatchEvent(
      new CustomEvent('banking-transaction-confirmed', {
        detail: {
          status: 'confirmed',
          more: ' Nếu đã đủ thông tin thì xác nhận chuyển luôn',
          ...payloadData
        }
      })
    )

    if (onAction) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: {
          actionName: 'confirmTransfer',
          data: payloadData
        }
      })
    }

    if (onSetInputMessage) {
      onSetInputMessage(``)
    }
  }

  if (step === 'confirm') {
    return (
      <Card className='p-4 bg-white/95 border-0 w-full max-w-sm'>
        <div className='space-y-4'>
          <div className='flex items-center gap-2'>
            <ArrowRight className='w-5 h-5 text-blue-500' />
            <h4 className='font-semibold text-gray-800'>
              Xác nhận chuyển khoản
            </h4>
          </div>

          <div className='space-y-2 text-sm'>
            <RecipientInput
              value={recipientName}
              setValue={setRecipientName}
              setAccountNumber={setAccountNumber}
            />
            <div className='flex items-center gap-2'>
              <span className='text-gray-500 w-32'>Số tài khoản:</span>
              <div className='flex-1 flex items-center'>
                <input
                  className='flex-1 border rounded px-2 py-1 text-right w-full'
                  value={
                    showFullAccount
                      ? accountNumber
                      : accountNumber
                        ? `****${accountNumber.slice(-4)}`
                        : ''
                  }
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder='Số tài khoản'
                  type={showFullAccount ? 'text' : 'password'}
                  style={{ fontFamily: 'monospace' }}
                />
                <button
                  type='button'
                  className='ml-1'
                  onClick={() => setShowFullAccount((v) => !v)}
                  tabIndex={-1}
                >
                  {showFullAccount ? (
                    <EyeOff className='w-4 h-4 text-gray-500' />
                  ) : (
                    <Eye className='w-4 h-4 text-gray-500' />
                  )}
                </button>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-gray-500 w-32'>Số tiền:</span>
              <input
                type='text'
                inputMode='numeric'
                className='flex-1 border rounded px-2 py-1 text-right w-full'
                value={
                  transferAmount
                    ? Number(transferAmount).toLocaleString('vi-VN')
                    : ''
                }
                onChange={(e) => {
                  // Bỏ hết ký tự không phải số
                  const raw = e.target.value.replace(/[^\d]/g, '')
                  setTransferAmount(raw)
                }}
                placeholder='Số tiền'
              />
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-gray-500 w-32'>Nội dung:</span>
              <input
                className='flex-1 border rounded px-2 py-1 text-right w-full'
                value={transferDescription}
                onChange={(e) => setTransferDescription(e.target.value)}
                placeholder='Nội dung chuyển khoản'
              />
            </div>
          </div>

          <div className='pt-2 flex gap-2'>
            <Button
              variant='outline'
              className='flex-1'
              onClick={() => {
                // Gửi "hủy" về LiveKit
                window.dispatchEvent(
                  new CustomEvent('banking-transaction-confirmed', {
                    detail: { status: 'cancel', message: 'hủy' }
                  })
                )
                // Đóng widget (ví dụ: gọi onAction với action đóng)
                if (onAction) {
                  onAction({
                    type: 'CLOSE_WIDGET',
                    flowId
                  })
                }
              }}
            >
              Hủy
            </Button>
            <Button
              onClick={handleConfirm}
              className='flex-1 bg-blue-500 hover:bg-blue-600'
            >
              Xác nhận
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  if (step === 'processing') {
    return (
      <Card className='p-4 bg-white/95 border-0 w-full max-w-sm'>
        <div className='space-y-4 text-center'>
          <Loader2 className='w-8 h-8 text-blue-500 animate-spin mx-auto' />
          <div>
            <p className='font-medium'>Đang xử lý giao dịch...</p>
            <p className='text-xs text-gray-500 mt-1'>
              Chờ xác nhận từ hệ thống ngân hàng
            </p>
            {transactionId && (
              <p className='text-xs text-gray-400 mt-1'>
                Mã giao dịch: {transactionId}
              </p>
            )}
          </div>
        </div>
      </Card>
    )
  }

  if (step === 'completed') {
    return (
      <Card className='p-4 bg-white/95 border-0 w-full max-w-sm'>
        <div className='space-y-4 text-center'>
          <div className='mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center'>
            <Check className='w-6 h-6 text-green-600' />
          </div>
          <div>
            <h4 className='font-medium text-green-600'>
              Chuyển khoản thành công!
            </h4>
            <p className='text-gray-500 text-sm mt-1'>
              Đã chuyển {formatCurrency(amount)} cho {recipient.name}
            </p>
          </div>
          {state.transactionId && (
            <p className='text-xs text-gray-400'>
              Mã giao dịch: {state.transactionId}
            </p>
          )}
        </div>
      </Card>
    )
  }

  // Default fallback
  return null
}

function RecipientInput({ value, setValue, setAccountNumber }) {
  const [recipients, setRecipients] = useState([])
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    getSavedRecipients().then(setRecipients)
  }, [])

  useEffect(() => {
    if (value.length > 0) {
      setSuggestions(
        recipients.filter(
          (r) =>
            r.nickname.toLowerCase().includes(value.toLowerCase()) ||
            r.recipient_name.toLowerCase().includes(value.toLowerCase())
        )
      )
    } else {
      setSuggestions([])
    }
  }, [value, recipients])

  return (
    <div className='flex items-center gap-2'>
      <span className='text-gray-500 w-32'>Người nhận:</span>
      <div className='flex-1 relative'>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder='Nhập tên người nhận'
          className='w-full border rounded px-2 py-1'
          autoComplete='off'
        />
        {suggestions.length > 0 && (
          <ul className='absolute left-0 right-0 z-10 border rounded bg-white max-h-40 overflow-y-auto'>
            {suggestions.map((r) => (
              <li
                key={r.id}
                onClick={() => {
                  setValue(r.recipient_name)
                  setAccountNumber(r.account_number)
                  setSuggestions([])
                }}
                className='cursor-pointer px-2 py-1 hover:bg-gray-100'
              >
                {r.recipient_name} ({r.nickname}) - {r.account_number}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

// Add PropTypes validation
TransferWidgetComponent.propTypes = {
  state: PropTypes.shape({
    step: PropTypes.string.isRequired,
    recipient: PropTypes.shape({
      name: PropTypes.string.isRequired,
      accountNumber: PropTypes.string
    }).isRequired,
    amount: PropTypes.number.isRequired,
    description: PropTypes.string,
    transactionId: PropTypes.string
  }).isRequired,
  onAction: PropTypes.func.isRequired,
  flowId: PropTypes.string.isRequired,
  onSetInputMessage: PropTypes.func // Thêm propType cho onSetInputMessage nếu cần thiết
}
