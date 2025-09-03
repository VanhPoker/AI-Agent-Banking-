import React from 'react'
import {
  User,
  Bell,
  Settings,
  CreditCard,
  PieChart,
  BarChart3,
  ArrowLeftRight,
  History,
  QrCode,
  PiggyBank,
  DollarSign,
  MessageSquare,
  Home,
  RefreshCw
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { UserMenu } from '@/components/UserMenu'

const Layout = ({ children, currentPageName }) => {
  const navigate = useNavigate()
  const location = useLocation()

  // Đổi tên tiếng Việt
  const menuItems = [
    { name: 'Trang chủ', icon: Home, path: '/' },
    { name: 'Trợ lý AI', icon: MessageSquare, path: '/AIChat' },
    { name: 'Thẻ', icon: CreditCard, path: '/Cards' },
    { name: 'Chuyển khoản', icon: ArrowLeftRight, path: '/Transfer' },
    { name: 'Thanh toán', icon: DollarSign, path: '/Payment' },
    { name: 'QR Pay', icon: QrCode, path: '/QRPay' },
    { name: 'Nạp tiền', icon: RefreshCw, path: '/Topup' },
    { name: 'Lịch sử', icon: History, path: '/History' },
    { name: 'Phân tích', icon: BarChart3, path: '/Analytics' },
    { name: 'Báo cáo', icon: PieChart, path: '/Reports' },
    { name: 'Tiết kiệm', icon: PiggyBank, path: '/Savings' },
    { name: 'Quy đổi', icon: ArrowLeftRight, path: '/Exchange' },
    { name: 'Thông báo', icon: Bell, path: '/Notifications' },
    { name: 'Tài khoản', icon: User, path: '/Profile' },
    { name: 'Cài đặt', icon: Settings, path: '/Settings' }
  ]

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.includes(path)) return true
    return false
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <header className='bg-white shadow-sm border-b'>
        <div className='flex items-center justify-between px-6 py-4'>
          <div className='flex items-center gap-3'>
            <img
              src='/logo/icon-pvcombank.png'
              alt='PVcomBank Logo'
              className='h-10 w-10'
              style={{ objectFit: 'contain' }}
            />
            <h1 className='text-2xl font-bold text-gray-900'>PVcomBank</h1>
          </div>
          <div className='flex items-center space-x-4'>
            <UserMenu />
          </div>
        </div>
      </header>

      <div className='flex'>
        {/* Sidebar */}
        <nav className='w-64 bg-white shadow-lg min-h-screen'>
          <div className='p-4'>
            <div className='space-y-2'>
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.name}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className='h-5 w-5' />
                    <span className='font-medium'>{item.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className='flex-1 p-6'>{children}</main>
      </div>
    </div>
  )
}

export default Layout
