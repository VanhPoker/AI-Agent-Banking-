import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Shield,
  Bell,
  Eye,
  HelpCircle,
  User,
  ChevronRight,
  Lock
} from 'lucide-react'

const settingsSections = [
  {
    title: 'Tài khoản',
    icon: User,
    items: [
      {
        label: 'Thông tin cá nhân',
        description: 'Cập nhật thông tin cá nhân',
        action: 'profile'
      },
      {
        label: 'Xác thực sinh trắc học',
        description: 'Vân tay, khuôn mặt',
        toggle: true,
        enabled: true
      },
      {
        label: 'Đổi mật khẩu',
        description: 'Thay đổi mật khẩu đăng nhập',
        action: 'password'
      }
    ]
  },
  {
    title: 'Bảo mật',
    icon: Shield,
    items: [
      {
        label: 'Xác thực 2 lớp',
        description: 'SMS OTP cho giao dịch',
        toggle: true,
        enabled: true
      },
      {
        label: 'Cảnh báo đăng nhập',
        description: 'Thông báo khi có đăng nhập mới',
        toggle: true,
        enabled: true
      },
      {
        label: 'Khóa ứng dụng tự động',
        description: 'Sau 5 phút không sử dụng',
        toggle: true,
        enabled: false
      }
    ]
  },
  {
    title: 'Thông báo',
    icon: Bell,
    items: [
      {
        label: 'Thông báo giao dịch',
        description: 'Nhận thông báo khi có giao dịch',
        toggle: true,
        enabled: true
      },
      {
        label: 'Thông báo khuyến mãi',
        description: 'Ưu đãi và chương trình đặc biệt',
        toggle: true,
        enabled: false
      },
      {
        label: 'Báo cáo tài chính',
        description: 'Báo cáo hàng tháng',
        toggle: true,
        enabled: true
      }
    ]
  },
  {
    title: 'Hiển thị',
    icon: Eye,
    items: [
      {
        label: 'Ẩn số dư',
        description: 'Ẩn số dư trên màn hình chính',
        toggle: true,
        enabled: false
      },
      {
        label: 'Chủ đề tối',
        description: 'Giao diện tối cho ứng dụng',
        toggle: true,
        enabled: false
      },
      { label: 'Ngôn ngữ', description: 'Tiếng Việt', action: 'language' }
    ]
  }
]

export default function Settings() {
  const [settings, setSettings] = useState({})

  const toggleSetting = (section, item) => {
    const key = `${section}_${item}`
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>Cài đặt</h1>
          <p className='text-gray-600'>
            Quản lý tài khoản và tùy chỉnh ứng dụng
          </p>
        </div>

        <div className='space-y-6'>
          {settingsSections.map((section, sectionIndex) => {
            const SectionIcon = section.icon
            return (
              <Card key={sectionIndex} className='shadow-luxury border-0'>
                <div className='p-6'>
                  <div className='flex items-center gap-3 mb-4'>
                    <div className='w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center'>
                      <SectionIcon className='w-4 h-4 text-blue-600' />
                    </div>
                    <h3 className='text-lg font-semibold text-gray-900'>
                      {section.title}
                    </h3>
                  </div>

                  <div className='space-y-4'>
                    {section.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className='flex items-center justify-between py-2'
                      >
                        <div className='flex-1'>
                          <div className='font-medium text-gray-900'>
                            {item.label}
                          </div>
                          <div className='text-sm text-gray-500'>
                            {item.description}
                          </div>
                        </div>

                        {item.toggle ? (
                          <Switch
                            checked={
                              settings[`${sectionIndex}_${itemIndex}`] ??
                              item.enabled
                            }
                            onCheckedChange={() =>
                              toggleSetting(sectionIndex, itemIndex)
                            }
                          />
                        ) : (
                          <Button variant='ghost' size='sm'>
                            <ChevronRight className='w-4 h-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}

          {/* Additional Actions */}
          <Card className='shadow-luxury border-0'>
            <div className='p-6'>
              <div className='space-y-4'>
                <button className='w-full flex items-center justify-between py-3 text-left hover:bg-gray-50 rounded-lg px-3'>
                  <div className='flex items-center gap-3'>
                    <HelpCircle className='w-5 h-5 text-gray-600' />
                    <div>
                      <div className='font-medium text-gray-900'>
                        Trợ giúp & Hỗ trợ
                      </div>
                      <div className='text-sm text-gray-500'>
                        FAQ, liên hệ hỗ trợ
                      </div>
                    </div>
                  </div>
                  <ChevronRight className='w-4 h-4 text-gray-400' />
                </button>

                <button className='w-full flex items-center justify-between py-3 text-left hover:bg-gray-50 rounded-lg px-3'>
                  <div className='flex items-center gap-3'>
                    <Lock className='w-5 h-5 text-gray-600' />
                    <div>
                      <div className='font-medium text-gray-900'>
                        Điều khoản & Bảo mật
                      </div>
                      <div className='text-sm text-gray-500'>
                        Chính sách sử dụng
                      </div>
                    </div>
                  </div>
                  <ChevronRight className='w-4 h-4 text-gray-400' />
                </button>
              </div>
            </div>
          </Card>

          {/* Logout */}
          <Card className='shadow-luxury border-0'>
            <div className='p-6'>
              <Button
                variant='outline'
                className='w-full text-red-600 border-red-200 hover:bg-red-50'
              >
                Đăng xuất
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
