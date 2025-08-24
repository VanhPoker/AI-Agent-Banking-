import React from 'react'
import {
  Send,
  CreditCard,
  PiggyBank,
  Receipt,
  QrCode,
  Phone
} from 'lucide-react'

const quickActions = [
  { icon: Send, label: 'Chuyển tiền', color: 'bg-blue-50 text-blue-600' },
  { icon: QrCode, label: 'QR Pay', color: 'bg-green-50 text-green-600' },
  { icon: Receipt, label: 'Thanh toán', color: 'bg-purple-50 text-purple-600' },
  {
    icon: PiggyBank,
    label: 'Tiết kiệm',
    color: 'bg-orange-50 text-orange-600'
  },
  { icon: CreditCard, label: 'Quản lý thẻ', color: 'bg-pink-50 text-pink-600' },
  { icon: Phone, label: 'Nạp tiền', color: 'bg-indigo-50 text-indigo-600' }
]

export default function QuickActions({ onActionClick }) {
  return (
    <div className='grid grid-cols-3 gap-4 px-6'>
      {quickActions.map((action, index) => (
        <button
          key={index}
          onClick={() => onActionClick && onActionClick(action.label)}
          className='flex flex-col items-center p-4 glass-effect rounded-2xl shadow-luxury border-0 hover:scale-105 transition-all duration-300 active:scale-95'
        >
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${action.color}`}
          >
            <action.icon className='w-6 h-6' />
          </div>
          <span className='text-sm font-medium text-gray-700'>
            {action.label}
          </span>
        </button>
      ))}
    </div>
  )
}
