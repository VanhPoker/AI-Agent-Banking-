import React, { useState, useEffect, useRef } from 'react'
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
  const [showMobileNav, setShowMobileNav] = useState(true)
  const lastScrollY = useRef(0)
  const touchStartY = useRef(0)

  // Đổi tên tiếng Việt
  const menuItems = [
    { name: 'Trang chủ', icon: Home, path: '/' },
    { name: 'Trợ lý AI', icon: MessageSquare, path: '/AIChat' },
    // { name: 'Thẻ', icon: CreditCard, path: '/Cards' },
    // { name: 'Chuyển khoản', icon: ArrowLeftRight, path: '/Transfer' },
    // { name: 'Thanh toán', icon: DollarSign, path: '/Payment' },
    // { name: 'QR Pay', icon: QrCode, path: '/QRPay' },
    // { name: 'Lịch sử', icon: History, path: '/History' },
    // { name: 'Quy đổi', icon: ArrowLeftRight, path: '/Exchange' },
    { name: 'Tài khoản', icon: User, path: '/Profile' }
    // { name: 'Cài đặt', icon: Settings, path: '/Settings' }
  ]

  // THÊM: Sử dụng scroll event để kiểm soát hiển thị nav trên mobile
  useEffect(() => {
    if (!isMobile) return

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Nếu cuộn xuống, ẩn nav
      if (currentScrollY > lastScrollY.current + 10) {
        setShowMobileNav(false)
      }
      // Nếu cuộn lên, hiện nav
      else if (currentScrollY < lastScrollY.current - 10) {
        setShowMobileNav(true)
      }

      lastScrollY.current = currentScrollY
    }

    // THÊM: Xử lý sự kiện touch để kiểm soát nav
    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
      const touchEndY = e.changedTouches[0].clientY

      // Vuốt lên (cuộn xuống) - ẩn nav
      if (touchEndY < touchStartY.current - 50) {
        setShowMobileNav(false)
      }
      // Vuốt xuống (cuộn lên) - hiện nav
      else if (touchEndY > touchStartY.current + 50) {
        setShowMobileNav(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    document.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [isMobile])

  // THÊM: Đảm bảo nav hiển thị ban đầu và sau khi chuyển trang
  useEffect(() => {
    setShowMobileNav(true)
  }, [location.pathname])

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

  // Filter items based on screen size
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
                alt='Techainer Logo'
                className='h-8 w-8'
                style={{ objectFit: 'contain' }}
              />
              <h1 className='text-lg font-bold text-foreground'>Techainer</h1>
            </div>
            <UserMenu />
          </div>
        </header>

        {/* Main content */}
        <main className='flex-1 p-4 pb-20'>{children}</main>

        {/* Bottom Navigation - Transition animation */}
        <nav
          className={`fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg transition-transform duration-300 ${
            showMobileNav ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className='mobile-nav-scroll overflow-x-auto'>
            <div className='flex items-center py-2 px-2 min-w-max'>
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

        {/* THÊM: nút hiển thị nav khi đang ẩn */}
        {!showMobileNav && (
          <button
            className='fixed bottom-4 right-4 w-12 h-12 rounded-full bg-primary text-white shadow-lg flex items-center justify-center'
            onClick={() => setShowMobileNav(true)}
          >
            <Home className='w-6 h-6' />
          </button>
        )}
      </div>
    )
  }

  // Desktop layout unchanged
  return (
    <div className='min-h-screen bg-background'>
      {/* Desktop Header */}
      <header className='bg-card shadow-sm border-b border-border'>
        <div className='flex items-center justify-between px-6 py-4'>
          <div className='flex items-center gap-3'>
            <img
              src='/logo/icon-pvcombank.png'
              alt='Techainer Logo'
              className='h-10 w-10'
              style={{ objectFit: 'contain' }}
            />
            <h1 className='text-2xl font-bold text-foreground'>Techainer</h1>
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
