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
import { useIsMobile } from '@/hooks/use-mobile'

const Layout = ({ children, currentPageName }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const isMobile = useIsMobile()

  // Đổi tên tiếng Việt
  const menuItems = [
    { name: 'Trang chủ', icon: Home, path: '/' },
    { name: 'Trợ lý AI', icon: MessageSquare, path: '/AIChat' },
    { name: 'Thẻ', icon: CreditCard, path: '/Cards' },
    { name: 'Chuyển khoản', icon: ArrowLeftRight, path: '/Transfer' },
    { name: 'Thanh toán', icon: DollarSign, path: '/Payment' },
    { name: 'QR Pay', icon: QrCode, path: '/QRPay' },
    { name: 'Lịch sử', icon: History, path: '/History' },
    { name: 'Quy đổi', icon: ArrowLeftRight, path: '/Exchange' },
    { name: 'Tài khoản', icon: User, path: '/Profile' },
    { name: 'Cài đặt', icon: Settings, path: '/Settings' }
  ]

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.includes(path)) return true
    return false
  }

  const isDisabled = (itemName) => {
    return (
      itemName === 'QR Pay' ||
      itemName === 'Quy đổi' ||
      itemName === 'Chuyển khoản' ||
      itemName === 'Thanh toán'
    )
  }

  // THÊM: Filter items based on screen size
  const getVisibleMenuItems = () => {
    if (isMobile) {
      // Trên mobile: Ẩn hoàn toàn items disabled
      return menuItems.filter((item) => !isDisabled(item.name))
    } else {
      // Trên desktop: Hiển thị tất cả nhưng disable
      return menuItems
    }
  }

  if (isMobile) {
    return (
      <div className='min-h-screen bg-background flex flex-col'>
        {/* Mobile Header */}
        <header className='bg-card shadow-sm border-b border-border'>
          <div className='flex items-center justify-between px-4 py-3'>
            <div className='flex items-center gap-2'>
              <img
                src='/logo/icon-pvcombank.png'
                alt='PVcomBank Logo'
                className='h-8 w-8'
                style={{ objectFit: 'contain' }}
              />
              <h1 className='text-lg font-bold text-foreground'>PVcomBank</h1>
            </div>
            <UserMenu />
          </div>
        </header>

        {/* Main content */}
        <main className='flex-1 p-4 pb-20'>{children}</main>

        {/* Bottom Navigation */}
        <nav className='fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg'>
          <div className='mobile-nav-scroll overflow-x-auto'>
            <div className='flex items-center py-2 px-2 min-w-max'>
              {/* SỬA: Sử dụng getVisibleMenuItems() để ẩn items disabled */}
              {getVisibleMenuItems().map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.name}
                    onClick={() => navigate(item.path)}
                    className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors whitespace-nowrap flex-shrink-0 ${
                      isActive(item.path)
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className='h-5 w-5 mb-1' />
                    <span className='text-xs font-medium'>{item.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-background'>
      {/* Desktop Header */}
      <header className='bg-card shadow-sm border-b border-border'>
        <div className='flex items-center justify-between px-6 py-4'>
          <div className='flex items-center gap-3'>
            <img
              src='/logo/icon-pvcombank.png'
              alt='PVcomBank Logo'
              className='h-10 w-10'
              style={{ objectFit: 'contain' }}
            />
            <h1 className='text-2xl font-bold text-foreground'>PVcomBank</h1>
          </div>
          <div className='flex items-center space-x-4'>
            <UserMenu />
          </div>
        </div>
      </header>

      <div className='flex'>
        {/* Desktop Sidebar */}
        <nav className='w-64 bg-card shadow-lg min-h-screen border-r border-border'>
          <div className='p-4'>
            <div className='space-y-2'>
              {/* Desktop: Hiển thị tất cả items, disable những cái cần disable */}
              {menuItems.map((item) => {
                const Icon = item.icon
                const disabled = isDisabled(item.name)
                return (
                  <button
                    key={item.name}
                    onClick={() => !disabled && navigate(item.path)}
                    disabled={disabled}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      isActive(item.path)
                        ? 'bg-primary/10 text-primary border-r-4 border-primary'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    } ${disabled ? 'opacity-50 cursor-not-allowed hover:bg-card hover:text-muted-foreground' : ''}`}
                  >
                    <Icon className='h-5 w-5' />
                    <span className='font-medium'>{item.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Desktop Main content */}
        <main className='flex-1 p-6'>{children}</main>
      </div>
    </div>
  )
}

export default Layout
