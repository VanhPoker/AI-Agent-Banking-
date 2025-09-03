import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Eye, EyeOff, Send } from 'lucide-react'
import PropTypes from 'prop-types'

export default function AccountListWidget({ state = {}, onAction, flowId }) {
  const { accounts = [], action = 'showAll' } = state

  const [pendingAccounts, setPendingAccounts] = useState([])
  const [showFullAccount, setShowFullAccount] = useState({})

  console.log('🏦 AccountListWidget rendered:', {
    flowId,
    accountCount: accounts.length,
    action,
    accounts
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
        return 'bg-blue-50 border-blue-200 text-blue-800'
      case 'tiết kiệm':
      case 'savings':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'đầu tư':
      case 'investment':
        return 'bg-purple-50 border-purple-200 text-purple-800'
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800'
    }
  }

  const handleAccountAction = (account, actionType) => {
    console.log(`Account ${actionType} clicked:`, account)

    if (actionType === 'transfer') {
      // Gửi sự kiện sang LiveKit
      window.dispatchEvent(
        new CustomEvent('livekit-account-selected', {
          detail: {
            ...account,
            message: `Tôi muốn chuyển khoản bằng tài khoản ${account.account_number} , type: ${account.type}`
          }
        })
      )
    }

    onAction &&
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: {
          actionName: `account${actionType.charAt(0).toUpperCase() + actionType.slice(1)}`,
          data: {
            account: account,
            actionType: actionType
          }
        }
      })
  }

  const handleLockUnlock = (account, isLock) => {
    setPendingAccounts((prev) => [...prev, account.account_number])
    window.dispatchEvent(
      new CustomEvent('livekit-account-selected', {
        detail: {
          ...account,
          message: `${isLock ? 'khoa' : 'mở'} tai khoan ${account.account_number}`
        }
      })
    )
  }

  const toggleShowAccount = (account_number) => {
    setShowFullAccount((prev) => ({
      ...prev,
      [account_number]: !prev[account_number]
    }))
  }

  if (!accounts || accounts.length === 0) {
    return (
      <Card className='p-4 bg-yellow-50 border border-yellow-200 w-full max-w-md'>
        <div className='text-center'>
          <CreditCard className='w-8 h-8 text-yellow-600 mx-auto mb-2' />
          <p className='text-yellow-700 font-medium'>Không có tài khoản</p>
          <p className='text-xs text-yellow-600 mt-1'>
            Chưa có thông tin tài khoản để hiển thị
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <div className='space-y-4'>
        <div className='flex items-center gap-2'>
          <CreditCard className='w-5 h-5 text-blue-500' />
          <h4 className='font-semibold text-gray-800'>
            {action === 'showAll' ? 'Danh sách tài khoản' : 'Tài khoản của bạn'}
          </h4>
        </div>

        <div className='space-y-3'>
          {accounts
            .filter(
              (account) => !pendingAccounts.includes(account.account_number)
            )
            .map((account, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${getAccountColor(account.type)}`}
              >
                <div className='flex items-center justify-between mb-2'>
                  <div className='flex items-center gap-2'>
                    <span className='text-lg'>
                      {getAccountIcon(account.type)}
                    </span>
                    <span className='font-medium'>{account.type}</span>
                  </div>
                  <span className='text-xs bg-white/70 px-2 py-1 rounded'>
                    {account.currency_type || 'VND'}
                  </span>
                </div>
                <div className='text-xs text-gray-600 mb-1 flex items-center gap-2'>
                  Số tài khoản:{' '}
                  <b>
                    {showFullAccount[account.account_number]
                      ? account.account_number
                      : `****${account.account_number.slice(-4)}`}
                  </b>
                  <button
                    type='button'
                    className='ml-1'
                    onClick={() => toggleShowAccount(account.account_number)}
                    tabIndex={-1}
                  >
                    {showFullAccount[account.account_number] ? (
                      <EyeOff className='w-4 h-4 text-gray-500' />
                    ) : (
                      <Eye className='w-4 h-4 text-gray-500' />
                    )}
                  </button>
                </div>
                <div className='text-right'>
                  <p className='text-lg font-bold'>
                    {formatCurrency(account.amount, account.currency_type)}
                  </p>
                </div>

                <div className='flex gap-2 mt-3'>
                  <Button
                    size='sm'
                    className='flex-1 text-xs bg-blue-500 hover:bg-blue-600'
                    onClick={() => handleAccountAction(account, 'transfer')}
                  >
                    <Send className='w-3 h-3 mr-1' />
                    Chuyển khoản
                  </Button>
                  {/* Nút Khóa/Mở tài khoản */}
                  {account.status === 'active' ? (
                    <Button
                      size='sm'
                      className='flex-1 text-xs bg-red-500 hover:bg-red-600'
                      onClick={() => handleLockUnlock(account, true)}
                    >
                      Khóa
                    </Button>
                  ) : (
                    <Button
                      size='sm'
                      className='flex-1 text-xs bg-green-500 hover:bg-green-600'
                      onClick={() => handleLockUnlock(account, false)}
                    >
                      Mở
                    </Button>
                  )}
                </div>
              </div>
            ))}
        </div>

        <div className='text-xs text-gray-500 text-center mt-3'>
          💡 Chọn tài khoản để thực hiện giao dịch
        </div>
      </div>
    </Card>
  )
}

AccountListWidget.propTypes = {
  state: PropTypes.shape({
    accounts: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.string,
        amount: PropTypes.number,
        currency_type: PropTypes.string
      })
    ),
    action: PropTypes.string
  }),
  onAction: PropTypes.func.isRequired,
  flowId: PropTypes.string.isRequired
}
