import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Check,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react'
import PropTypes from 'prop-types'
import { getSavedRecipients } from '@/integrations/supabase/userService'

export default function TransferWidgetComponent({
  state,
  onAction,
  flowId,
  onSetInputMessage
}) {
  const {
    step,
    recipient,
    sender,
    amount,
    description,
    transactionId,
    bankName
  } = state

  // State cho các input
  const [recipientName, setRecipientName] = useState(recipient?.name || '')
  const [accountNumber, setAccountNumber] = useState(
    recipient?.accountNumber || ''
  )
  const [transferAmount, setTransferAmount] = useState(amount || 0)
  const [transferDescription, setTransferDescription] = useState(
    description || ''
  )
  const [showFullAccount, setShowFullAccount] = useState(false)
  const [showFullSenderAccount, setShowFullSenderAccount] = useState(false) // THÊM

  // Khi prop thay đổi, cập nhật input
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

  // THÊM: Function để format số tiền theo kiểu VN (dấu phẩy)
  const formatAmount = (num) => {
    if (!num) return ''
    return Number(num).toLocaleString('vi-VN')
  }

  // THÊM: Function để lấy logo ngân hàng
  const getBankLogo = (bankName) => {
    switch (bankName?.toLowerCase()) {
      case 'pvcombank':
        return '/logo/icon-pvcombank.png'
      case 'bidv':
        return '/logo/bidv-logo.jpg'
      case 'agribank':
        return '/logo/agribank-logo.png'
      case 'vietcombank':
        return '/logo/vietcombank-logo.png'
      case 'techcombank':
        return '/logo/techcombank-logo.png'
      case 'mb bank':
        return '/logo/mbbank-logo.png'
      case 'vp bank':
        return '/logo/vpbank-logo.png'
      default:
        // Default banking icon
        return (
          <div className='w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center'>
            <Check className='w-4 h-4 text-white' />
          </div>
        )
    }
  }

  const handleConfirm = () => {
    const payloadData = {
      recipientName,
      accountNumber,
      amount: Number(transferAmount),
      description: transferDescription,
      transactionId,
      bankName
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

  const handleCancel = () => {
    window.dispatchEvent(
      new CustomEvent('banking-transaction-confirmed', {
        detail: { status: 'cancel', message: 'hủy' }
      })
    )

    if (onAction) {
      onAction({
        type: 'CLOSE_WIDGET',
        flowId
      })
    }
  }

  if (step === 'confirm') {
    return (
      <div className='w-full max-w-sm bg-white rounded-lg shadow-lg overflow-hidden'>
        {/* Header giống ảnh */}
        <div className='bg-white px-4 py-3 border-b border-gray-200 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <button onClick={handleCancel} className='p-1'>
              <ArrowLeft className='w-5 h-5 text-gray-600' />
            </button>
            <h4 className='text-lg font-medium text-gray-900'>
              Xác nhận thông tin
            </h4>
          </div>
          <button
            onClick={handleCancel}
            className='text-blue-500 font-medium text-sm'
          >
            Huỷ
          </button>
        </div>

        <div className='p-4 space-y-4'>
          {/* THÊM: Tài khoản nguồn (bản thân) */}
          <div className='bg-blue-50 rounded-lg p-4'>
            <div className='text-sm text-blue-700 font-medium mb-2'>
              Từ tài khoản
            </div>
            <div className='flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-200'>
              <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-400 rounded-lg flex items-center justify-center'>
                <img
                  src='/logo/icon-pvcombank.png'
                  alt='PVcomBank'
                  className='w-8 h-8 object-contain'
                />
              </div>
              <div className='flex-1'>
                <div className='font-medium text-gray-900 text-sm'>
                  {(sender?.name || 'Tài khoản của bạn').toUpperCase()}
                </div>
                <div className='text-gray-500 text-sm'>
                  PVcomBank - {sender?.accountType || 'Thanh toán'}
                </div>
                <div className='text-gray-500 text-sm font-mono'>
                  {sender?.accountNumber
                    ? showFullSenderAccount
                      ? sender.accountNumber
                      : `${sender.accountNumber.slice(0, 4)} ${sender.accountNumber.slice(4, 8)} ${sender.accountNumber.slice(8)}`
                    : '••••'}
                </div>
              </div>
              <button
                type='button'
                className='p-1'
                onClick={() => setShowFullSenderAccount((v) => !v)}
              >
                {showFullSenderAccount ? (
                  <EyeOff className='w-4 h-4 text-gray-500' />
                ) : (
                  <Eye className='w-4 h-4 text-gray-500' />
                )}
              </button>
            </div>
          </div>

          {/* Danh sách người nhận - giống ảnh */}
          <div className='bg-gray-50 rounded-lg p-4'>
            <div className='text-sm text-gray-700 font-medium mb-2'>
              Đến tài khoản
            </div>
            <div className='space-y-4'>
              {/* Recipient 1 - Current selection */}
              <div className='flex items-center gap-3 p-3 bg-white rounded-lg border-2 border-blue-500'>
                <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-400 rounded-lg flex items-center justify-center'>
                  {getBankLogo(bankName) ? (
                    <img
                      src={getBankLogo(bankName)}
                      alt={bankName}
                      className='w-8 h-8 object-contain'
                    />
                  ) : (
                    getBankLogo(bankName)
                  )}
                </div>
                <div className='flex-1'>
                  <div className='font-medium text-gray-900 text-sm'>
                    {recipientName.toUpperCase()}
                  </div>
                  <div className='text-gray-500 text-sm'>
                    {bankName || 'PVcomBank'}
                  </div>
                  <div className='text-gray-500 text-sm font-mono'>
                    {showFullAccount
                      ? accountNumber
                      : `${accountNumber.slice(0, 4)} ${accountNumber.slice(4, 8)} ${accountNumber.slice(8)}`}
                  </div>
                </div>
                <div className='w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-white rounded-full'></div>
                </div>
              </div>

              {/* Recipient 2 - Example (disabled) */}
            </div>
          </div>

          {/* Số tiền cần chuyển - giống ảnh */}
          <div className='bg-gray-50 rounded-lg p-4 text-center'>
            <div className='text-gray-600 text-sm mb-2'>Số tiền cần chuyển</div>
            <div className='text-3xl font-bold text-gray-900 mb-4'>
              {formatAmount(transferAmount)} <span className='text-lg'>₫</span>
            </div>

            <div className='space-y-3'>
              <div className='flex justify-between text-sm'>
                <span className='text-gray-600'>Phí giao dịch</span>
                <span className='text-green-500 font-medium'>Miễn phí</span>
              </div>

              <div className='flex justify-between text-sm'>
                <span className='text-gray-600'>Hình thức</span>
                <span className='text-gray-900 font-medium'>
                  Chuyển nhanh{' '}
                  <span className='text-blue-500 font-bold'>napas 24/7</span>
                </span>
              </div>

              <div className='flex justify-between text-sm'>
                <span className='text-gray-600'>Nội dung</span>
                <span className='text-gray-900 font-medium text-right flex-1 ml-4'>
                  {transferDescription || 'Chuyển tiền'}
                </span>
              </div>
            </div>
          </div>

          {/* Xác thực - giống ảnh */}
          <div className='flex items-center gap-2 p-3 bg-green-50 rounded-lg'>
            <div className='w-5 h-5 bg-green-500 rounded-full flex items-center justify-center'>
              <Check className='w-3 h-3 text-white' />
            </div>
            <span className='text-green-700 text-sm font-medium'>
              Được xác thực và bảo mật bởi PVcomBank
            </span>
          </div>

          {/* Nút xác nhận - giống ảnh */}
          <Button
            onClick={handleConfirm}
            className='w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium py-3 rounded-lg text-base'
          >
            Xác nhận
          </Button>
        </div>
      </div>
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
      <Card className='p-0 bg-white/95 border-0 w-full max-w-sm shadow-lg'>
        <div className='rounded-t-xl bg-amber-400 flex flex-col items-center py-4'>
          <div className='w-14 h-14 bg-white rounded-full flex items-center justify-center mb-2 overflow-hidden p-1'>
            <img
              src='/logo/icon-pvcombank.png'
              alt='PVcomBank Logo'
              className='w-12 h-12 object-contain'
            />
          </div>
          <div className='text-white font-semibold text-lg'>
            Chuyển tiền thành công
          </div>
          <div className='text-xl font-bold text-white mt-1'>
            {formatCurrency(amount)}
          </div>
          <div className='text-xs text-white/80 mt-1'>
            {new Date().toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit'
            })}{' '}
            - {new Date().toLocaleDateString('vi-VN')}
          </div>
        </div>

        <div className='px-5 py-4 space-y-3'>
          <div className='flex justify-between items-center'>
            <span className='text-gray-500 text-sm'>Tên người nhận</span>
            <div className='flex items-center'>
              <span className='font-medium text-gray-900 text-sm'>
                {recipient.name}
              </span>
              <button
                className='ml-2 text-blue-500 text-xs opacity-50 cursor-not-allowed flex items-center'
                disabled
              >
                + Lưu người nhận
              </button>
            </div>
          </div>

          <div className='flex justify-between items-center'>
            <span className='text-gray-500 text-sm'>Ngân hàng nhận</span>
            <span className='flex items-center gap-1 font-medium text-gray-900 text-sm'>
              {/* SỬA: Thay check icon bằng logo ngân hàng */}
              <div className='w-6 h-6 rounded-full flex items-center justify-center overflow-hidden bg-white border border-gray-200'>
                {typeof getBankLogo(bankName) === 'string' ? (
                  <img
                    src={getBankLogo(bankName)}
                    alt={bankName}
                    className='w-5 h-5 object-contain'
                  />
                ) : (
                  getBankLogo(bankName)
                )}
              </div>
              {bankName || 'PVcomBank'}
            </span>
          </div>

          <div className='flex justify-between items-center'>
            <span className='text-gray-500 text-sm'>Số tài khoản nhận</span>
            <div className='flex items-center'>
              <span className='font-mono font-semibold text-gray-900 text-sm'>
                {showFullAccount
                  ? recipient.accountNumber
                  : `****${recipient.accountNumber.slice(-4)}`}
              </span>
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

          <div className='flex justify-between items-center'>
            <span className='text-gray-500 text-sm'>Nội dung</span>
            <span className='text-gray-900 text-sm text-right'>
              {description}
            </span>
          </div>

          {state.transactionId && (
            <div className='flex justify-between items-center'>
              <span className='text-gray-500 text-sm'>Mã giao dịch</span>
              <span className='text-gray-900 text-sm'>
                {state.transactionId}
              </span>
            </div>
          )}

          <div className='flex justify-between items-center'>
            <span className='text-gray-500 text-sm'>Hình thức</span>
            <span className='text-gray-900 text-sm font-medium'>
              Chuyển nhanh Napas
            </span>
          </div>
        </div>
      </Card>
    )
  }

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
