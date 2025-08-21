import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  CreditCard,
  Send,
  ArrowDownToLine,
  ArrowUpFromLine,
  History
} from 'lucide-react'
import PropTypes from 'prop-types'

export default function AccountDetailWidget({ state = {}, onAction, flowId }) {
  const { account = {}, action = 'showAccount' } = state

  console.log('💳 AccountDetailWidget rendered:', {
    flowId,
    action,
    account
  })

  const formatCurrency = (amount, currency = 'VND') => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getAccountIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'thanh toán':
      case 'payment':
        return '💳'
      case 'tiết kiệm':
      case 'savings':
        return '🏦'
      case 'đầu tư':
      case 'investment':
        return '📈'
      default:
        return '💰'
    }
  }

  const getAccountColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'thanh toán':
      case 'payment':
        return 'from-blue-500 to-blue-600'
      case 'tiết kiệm':
      case 'savings':
        return 'from-green-500 to-green-600'
      case 'đầu tư':
      case 'investment':
        return 'from-purple-500 to-purple-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const handleAction = (actionType) => {
    console.log(`Account ${actionType} clicked:`, account)

    onAction({
      type: 'TRIGGER_ACTION',
      flowId,
      payload: {
        actionName: actionType,
        data: {
          account: account,
          actionType: actionType
        }
      }
    })
  }

  if (!account || Object.keys(account).length === 0) {
    return (
      <Card className='p-4 bg-yellow-50 border border-yellow-200 w-full max-w-md'>
        <div className='text-center'>
          <CreditCard className='w-8 h-8 text-yellow-600 mx-auto mb-2' />
          <p className='text-yellow-700 font-medium'>
            Không có thông tin tài khoản
          </p>
          <p className='text-xs text-yellow-600 mt-1'>
            Chưa có dữ liệu tài khoản để hiển thị
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <div className='space-y-4'>
        {/* Header */}
        <div className='flex items-center gap-2'>
          <CreditCard className='w-5 h-5 text-blue-500' />
          <h4 className='font-semibold text-gray-800'>Chi tiết tài khoản</h4>
        </div>

        {/* Account Card */}
        <div
          className={`p-4 rounded-xl bg-gradient-to-r ${getAccountColor(account.type)} text-white`}
        >
          <div className='flex items-center justify-between mb-3'>
            <div className='flex items-center gap-2'>
              <span className='text-2xl'>{getAccountIcon(account.type)}</span>
              <div>
                <p className='font-medium'>{account.type}</p>
                <p className='text-xs opacity-80'>
                  {account.currency_type || 'VND'}
                </p>
              </div>
            </div>
            <div className='text-right'>
              <p className='text-xs opacity-80'>Số dư khả dụng</p>
              <p className='text-xl font-bold'>
                {formatCurrency(account.amount, account.currency_type)}
              </p>
            </div>
          </div>

          {/* Account Number (if available) */}
          {account.account_number && (
            <div className='mt-3 pt-3 border-t border-white/20'>
              <p className='text-xs opacity-80'>Số tài khoản</p>
              <p className='font-mono text-sm'>
                **** **** **** {account.account_number.slice(-4)}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className='grid grid-cols-2 gap-3'>
          <Button
            onClick={() => handleAction('transfer')}
            className='flex flex-col items-center p-4 h-auto bg-blue-500 hover:bg-blue-600'
          >
            <Send className='w-5 h-5 mb-1' />
            <span className='text-xs'>Chuyển khoản</span>
          </Button>

          <Button
            onClick={() => handleAction('deposit')}
            variant='outline'
            className='flex flex-col items-center p-4 h-auto'
          >
            <ArrowDownToLine className='w-5 h-5 mb-1' />
            <span className='text-xs'>Nạp tiền</span>
          </Button>

          <Button
            onClick={() => handleAction('withdraw')}
            variant='outline'
            className='flex flex-col items-center p-4 h-auto'
          >
            <ArrowUpFromLine className='w-5 h-5 mb-1' />
            <span className='text-xs'>Rút tiền</span>
          </Button>

          <Button
            onClick={() => handleAction('history')}
            variant='outline'
            className='flex flex-col items-center p-4 h-auto'
          >
            <History className='w-5 h-5 mb-1' />
            <span className='text-xs'>Lịch sử</span>
          </Button>
        </div>

        {/* Account Info */}
        <div className='bg-gray-50 rounded-lg p-3'>
          <h5 className='font-medium text-gray-800 mb-2'>
            Thông tin tài khoản
          </h5>
          <div className='space-y-1 text-sm'>
            <div className='flex justify-between'>
              <span className='text-gray-500'>Loại tài khoản:</span>
              <span className='font-medium'>{account.type}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-gray-500'>Đơn vị tiền tệ:</span>
              <span className='font-medium'>
                {account.currency_type || 'VND'}
              </span>
            </div>
            {account.interest_rate && (
              <div className='flex justify-between'>
                <span className='text-gray-500'>Lãi suất:</span>
                <span className='font-medium text-green-600'>
                  {account.interest_rate}%/năm
                </span>
              </div>
            )}
          </div>
        </div>

        <div className='text-xs text-gray-500 text-center mt-3'>
          💡 Chọn thao tác bạn muốn thực hiện với tài khoản này
        </div>
      </div>
    </Card>
  )
}

AccountDetailWidget.propTypes = {
  state: PropTypes.shape({
    account: PropTypes.shape({
      type: PropTypes.string,
      amount: PropTypes.number,
      currency_type: PropTypes.string,
      account_number: PropTypes.string,
      interest_rate: PropTypes.number
    }),
    action: PropTypes.string
  }),
  onAction: PropTypes.func.isRequired,
  flowId: PropTypes.string.isRequired
}
