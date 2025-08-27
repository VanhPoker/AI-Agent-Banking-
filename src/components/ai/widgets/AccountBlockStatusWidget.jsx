import React from 'react'
import { Card } from '@/components/ui/card'

export default function AccountBlockStatusWidget({ state = {} }) {
  const { account_number, status, message, actionType } = state
  const isSuccess = status === 'done'
  return (
    <Card className={`p-4 border-0 w-full max-w-md ${isSuccess ? 'bg-green-50' : 'bg-red-50'}`}>
      <div className={`font-semibold mb-1 ${isSuccess ? 'text-green-700' : 'text-red-700'}`}>
        {actionType === 'unblock'
          ? (isSuccess ? 'Mở khóa tài khoản thành công' : 'Mở khóa tài khoản thất bại')
          : (isSuccess ? 'Khóa tài khoản thành công' : 'Khóa tài khoản thất bại')}
      </div>
      <div className="text-sm text-gray-700">
        Số tài khoản: <b>{account_number}</b>
      </div>
      <div className="text-xs text-gray-500 mt-1">{message}</div>
    </Card>
  )
}