import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Plus, Lock, Settings, AlertCircle } from 'lucide-react'
import { useUserAccounts } from '@/hooks/useUserAccounts'

export default function Cards() {
  const { accounts, loading, error } = useUserAccounts()

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(Math.abs(amount))
  }

  const getAccountTypeDisplay = (accountName) => {
    if (accountName === 'THANH_TOAN') return 'Thẻ thanh toán'
    if (accountName === 'TIET_KIEM') return 'Thẻ tiết kiệm'
    if (accountName === 'THE_TIN_DUNG') return 'Thẻ tín dụng'
    return 'Thẻ ngân hàng'
  }

  const maskAccountNumber = (number) => {
    if (!number) return '****'
    const str = number.toString()
    if (str.length <= 4) return str
    return str.slice(0, 4) + ' **** **** ' + str.slice(-4)
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
        <div className='px-6 py-8 max-w-4xl mx-auto'>
          <div className='flex items-center justify-center h-64'>
            <div className='text-center'>
              <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4'></div>
              <p className='text-gray-600'>Đang tải danh sách thẻ...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
        <div className='px-6 py-8 max-w-4xl mx-auto'>
          <Card className='p-6 text-center'>
            <AlertCircle className='w-12 h-12 text-red-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-gray-900 mb-2'>
              Lỗi tải dữ liệu
            </h3>
            <p className='text-gray-600'>{error}</p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-4 sm:px-6 py-6 sm:py-8 max-w-4xl mx-auto'>
        <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4'>
          <div>
            <h1 className='text-xl sm:text-2xl font-bold text-gray-900'>
              Quản lý thẻ
            </h1>
            <p className='text-sm sm:text-base text-gray-600'>
              Theo dõi và quản lý các thẻ của bạn
            </p>
          </div>
          <Button className='gold-gradient text-white w-full sm:w-auto'>
            <Plus className='w-4 h-4 mr-2' />
            Thêm thẻ mới
          </Button>
        </div>

        {accounts.length === 0 ? (
          <Card className='p-6 text-center'>
            <CreditCard className='w-12 h-12 text-gray-400 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-gray-900 mb-2'>
              Chưa có thẻ nào
            </h3>
            <p className='text-gray-600 mb-4'>
              Bạn chưa có thẻ nào trong hệ thống
            </p>
            <Button className='gold-gradient text-white'>
              <Plus className='w-4 h-4 mr-2' />
              Thêm thẻ mới
            </Button>
          </Card>
        ) : (
          <div className='space-y-4'>
            {accounts.map((account) => (
              <Card
                key={account.id}
                className='overflow-hidden shadow-luxury border-0'
              >
                <div className='p-4 sm:p-6'>
                  <div className='flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-3'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center gold-gradient flex-shrink-0'>
                        <CreditCard className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <h3 className='font-semibold text-gray-900 text-sm sm:text-base'>
                          Techainer{' '}
                          {getAccountTypeDisplay(account.account_name)}
                        </h3>
                        <p className='text-xs sm:text-sm text-gray-500'>
                          {getAccountTypeDisplay(account.account_name)}
                        </p>
                      </div>
                    </div>
                    <div className='flex gap-2 flex-shrink-0'>
                      <Button
                        variant='outline'
                        size='sm'
                        className='h-8 w-8 p-0'
                      >
                        <Settings className='w-3 h-3 sm:w-4 sm:h-4' />
                      </Button>
                      <Button
                        variant='outline'
                        size='sm'
                        className={`h-8 w-8 p-0 ${account.status === 'frozen' ? 'text-red-600' : ''}`}
                      >
                        <Lock className='w-3 h-3 sm:w-4 sm:h-4' />
                      </Button>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4'>
                    <div className='p-3 bg-gray-50 rounded-lg'>
                      <p className='text-xs sm:text-sm text-gray-500 mb-1'>
                        Số thẻ
                      </p>
                      <p className='font-mono text-sm sm:text-base font-medium'>
                        {maskAccountNumber(account.account_number)}
                      </p>
                    </div>
                    <div className='p-3 bg-gray-50 rounded-lg'>
                      <p className='text-xs sm:text-sm text-gray-500 mb-1'>
                        Số dư
                      </p>
                      <p className='text-sm sm:text-base font-semibold text-green-600'>
                        {formatCurrency(account.balance || 0)}
                      </p>
                    </div>
                    <div className='p-3 bg-gray-50 rounded-lg sm:col-span-2 lg:col-span-1'>
                      <p className='text-xs sm:text-sm text-gray-500 mb-1'>
                        Trạng thái
                      </p>
                      <p
                        className={`text-sm sm:text-base font-semibold ${
                          account.status === 'active'
                            ? 'text-green-600'
                            : account.status === 'frozen'
                              ? 'text-red-600'
                              : 'text-yellow-600'
                        }`}
                      >
                        {account.status === 'active'
                          ? 'Hoạt động'
                          : account.status === 'frozen'
                            ? 'Đã khóa'
                            : 'Chờ xử lý'}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
