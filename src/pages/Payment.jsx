import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Zap,
  Wifi,
  Droplets,
  Phone,
  Car,
  GraduationCap,
  Heart,
  ShoppingCart,
  CreditCard,
  Receipt
} from 'lucide-react'

const billCategories = [
  {
    id: 'electricity',
    name: 'Điện',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'water',
    name: 'Nước',
    icon: Droplets,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'internet',
    name: 'Internet',
    icon: Wifi,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'phone',
    name: 'Điện thoại',
    icon: Phone,
    color: 'from-green-500 to-emerald-500'
  },
  { id: 'gas', name: 'Gas', icon: Car, color: 'from-red-500 to-pink-500' },
  {
    id: 'insurance',
    name: 'Bảo hiểm',
    icon: Heart,
    color: 'from-teal-500 to-blue-500'
  },
  {
    id: 'education',
    name: 'Học phí',
    icon: GraduationCap,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'shopping',
    name: 'Mua sắm',
    icon: ShoppingCart,
    color: 'from-pink-500 to-rose-500'
  }
]

const recentBills = [
  {
    id: 1,
    type: 'electricity',
    provider: 'EVN HCMC',
    amount: 850000,
    dueDate: '2024-08-15',
    status: 'pending'
  },
  {
    id: 2,
    type: 'water',
    provider: 'Sawaco',
    amount: 320000,
    dueDate: '2024-08-20',
    status: 'pending'
  },
  {
    id: 3,
    type: 'internet',
    provider: 'FPT Telecom',
    amount: 590000,
    dueDate: '2024-08-25',
    status: 'paid'
  }
]

export default function Payment() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [billCode, setBillCode] = useState('')

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Chưa thanh toán'
      case 'paid':
        return 'Đã thanh toán'
      case 'overdue':
        return 'Quá hạn'
      default:
        return 'Không xác định'
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>
            Thanh toán hóa đơn
          </h1>
          <p className='text-gray-600'>
            Thanh toán các hóa đơn dịch vụ một cách nhanh chóng
          </p>
        </div>

        {/* Bill Categories */}
        <Card className='p-6 shadow-luxury border-0 mb-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Chọn loại hóa đơn
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {billCategories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-2`}
                  >
                    <Icon className='w-6 h-6 text-white' />
                  </div>
                  <span className='text-sm font-medium text-gray-700'>
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Bill Input */}
        {selectedCategory && (
          <Card className='p-6 shadow-luxury border-0 mb-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Nhập thông tin hóa đơn
            </h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Mã khách hàng / Mã hóa đơn
                </label>
                <Input
                  value={billCode}
                  onChange={(e) => setBillCode(e.target.value)}
                  placeholder='Nhập mã khách hàng hoặc mã hóa đơn'
                />
              </div>
              <Button className='w-full gold-gradient text-white'>
                <Receipt className='w-4 h-4 mr-2' />
                Tra cứu hóa đơn
              </Button>
            </div>
          </Card>
        )}

        {/* Recent Bills */}
        <Card className='p-6 shadow-luxury border-0'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Hóa đơn gần đây
          </h3>
          <div className='space-y-4'>
            {recentBills.map((bill) => {
              const category = billCategories.find(
                (cat) => cat.id === bill.type
              )
              const Icon = category?.icon || Receipt

              return (
                <div
                  key={bill.id}
                  className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'
                >
                  <div className='flex items-center gap-3'>
                    <div
                      className={`w-10 h-10 bg-gradient-to-r ${category?.color || 'from-gray-500 to-gray-600'} rounded-xl flex items-center justify-center`}
                    >
                      <Icon className='w-5 h-5 text-white' />
                    </div>
                    <div>
                      <p className='font-medium text-gray-900'>
                        {bill.provider}
                      </p>
                      <p className='text-sm text-gray-500'>
                        Hạn thanh toán:{' '}
                        {new Date(bill.dueDate).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                  </div>
                  <div className='text-right'>
                    <p className='font-semibold text-gray-900'>
                      {formatCurrency(bill.amount)}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(bill.status)}`}
                    >
                      {getStatusText(bill.status)}
                    </span>
                  </div>
                  {bill.status === 'pending' && (
                    <Button
                      size='sm'
                      className='ml-4 bg-green-500 hover:bg-green-600'
                    >
                      <CreditCard className='w-4 h-4 mr-1' />
                      Thanh toán
                    </Button>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
