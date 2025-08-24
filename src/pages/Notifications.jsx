import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Bell,
  Check,
  Trash2,
  Settings,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  AlertTriangle,
  Gift
} from 'lucide-react'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

const notifications = [
  {
    id: 1,
    type: 'transaction',
    icon: ArrowUpRight,
    title: 'Giao dịch chuyển tiền',
    message: 'Bạn đã chuyển 1,000,000 VND cho Nguyễn Văn A thành công',
    time: new Date('2024-07-15T10:30:00'),
    read: false,
    color: 'text-red-600 bg-red-100'
  },
  {
    id: 2,
    type: 'income',
    icon: ArrowDownLeft,
    title: 'Nhận tiền',
    message: 'Bạn đã nhận 500,000 VND từ Trần Thị B',
    time: new Date('2024-07-14T15:20:00'),
    read: false,
    color: 'text-green-600 bg-green-100'
  },
  {
    id: 3,
    type: 'card',
    icon: CreditCard,
    title: 'Thanh toán thẻ tín dụng',
    message: 'Thanh toán 250,000 VND tại Starbucks Coffee',
    time: new Date('2024-07-14T14:15:00'),
    read: true,
    color: 'text-blue-600 bg-blue-100'
  },
  {
    id: 4,
    type: 'alert',
    icon: AlertTriangle,
    title: 'Cảnh báo bảo mật',
    message: 'Phát hiện đăng nhập từ thiết bị mới',
    time: new Date('2024-07-13T22:00:00'),
    read: false,
    color: 'text-orange-600 bg-orange-100'
  },
  {
    id: 5,
    type: 'promotion',
    icon: Gift,
    title: 'Ưu đãi đặc biệt',
    message: 'Miễn phí chuyển tiền liên ngân hàng trong tháng 7',
    time: new Date('2024-07-13T09:00:00'),
    read: true,
    color: 'text-purple-600 bg-purple-100'
  }
]

export default function Notifications() {
  const [notificationList, setNotificationList] = useState(notifications)
  const [filter, setFilter] = useState('all')

  const markAsRead = (id) => {
    setNotificationList((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    )
  }

  const deleteNotification = (id) => {
    setNotificationList((prev) => prev.filter((notif) => notif.id !== id))
  }

  const markAllAsRead = () => {
    setNotificationList((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    )
  }

  const filteredNotifications = notificationList.filter((notif) => {
    if (filter === 'unread') return !notif.read
    if (filter === 'read') return notif.read
    return true
  })

  const unreadCount = notificationList.filter((n) => !n.read).length

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div className='flex items-center gap-3'>
            <h1 className='text-2xl font-bold text-gray-900'>Thông báo</h1>
            {unreadCount > 0 && (
              <Badge className='bg-red-500 text-white'>{unreadCount} mới</Badge>
            )}
          </div>
          <div className='flex items-center gap-2'>
            <Button variant='outline' size='sm' onClick={markAllAsRead}>
              <Check className='w-4 h-4 mr-2' />
              Đánh dấu đã đọc
            </Button>
            <Button variant='outline' size='sm'>
              <Settings className='w-4 h-4' />
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <Card className='p-4 shadow-luxury border-0 mb-6'>
          <div className='flex gap-2'>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setFilter('all')}
            >
              Tất cả ({notificationList.length})
            </Button>
            <Button
              variant={filter === 'unread' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setFilter('unread')}
            >
              Chưa đọc ({unreadCount})
            </Button>
            <Button
              variant={filter === 'read' ? 'default' : 'outline'}
              size='sm'
              onClick={() => setFilter('read')}
            >
              Đã đọc ({notificationList.length - unreadCount})
            </Button>
          </div>
        </Card>

        {/* Notifications List */}
        <div className='space-y-3'>
          {filteredNotifications.map((notification) => {
            const Icon = notification.icon
            return (
              <Card
                key={notification.id}
                className={`shadow-luxury border-0 transition-all hover:shadow-lg ${
                  !notification.read
                    ? 'bg-blue-50 border-l-4 border-l-blue-500'
                    : ''
                }`}
              >
                <div className='p-4'>
                  <div className='flex items-start justify-between'>
                    <div className='flex items-start gap-4'>
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.color}`}
                      >
                        <Icon className='w-5 h-5' />
                      </div>
                      <div className='flex-1'>
                        <div className='flex items-center gap-2 mb-1'>
                          <h3 className='font-semibold text-gray-900'>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                          )}
                        </div>
                        <p className='text-gray-600 mb-2'>
                          {notification.message}
                        </p>
                        <p className='text-xs text-gray-500'>
                          {format(notification.time, 'dd/MM/yyyy HH:mm', {
                            locale: vi
                          })}
                        </p>
                      </div>
                    </div>
                    <div className='flex items-center gap-2'>
                      {!notification.read && (
                        <Button
                          variant='ghost'
                          size='sm'
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className='w-4 h-4' />
                        </Button>
                      )}
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => deleteNotification(notification.id)}
                        className='text-red-600 hover:text-red-700 hover:bg-red-50'
                      >
                        <Trash2 className='w-4 h-4' />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {filteredNotifications.length === 0 && (
          <Card className='p-8 shadow-luxury border-0 text-center'>
            <Bell className='w-12 h-12 text-gray-400 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-gray-900 mb-2'>
              Không có thông báo
            </h3>
            <p className='text-gray-600'>
              {filter === 'unread'
                ? 'Bạn đã đọc hết tất cả thông báo'
                : 'Chưa có thông báo nào'}
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
