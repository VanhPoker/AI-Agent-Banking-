
import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useToast } from '@/components/ui/use-toast'
import { useAuth } from '@/hooks/useAuth'
import { getCurrentUserProfile, updateUserProfile } from '@/integrations/supabase/userService'
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Camera,
  Edit3,
  Save,
  X,
  Loader2
} from 'lucide-react'

export default function Profile() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [userInfo, setUserInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    joinDate: ''
  })
  const [originalUserInfo, setOriginalUserInfo] = useState({})

  useEffect(() => {
    loadUserProfile()
  }, [user])

  const loadUserProfile = async () => {
    if (!user) return

    setLoading(true)
    try {
      const profile = await getCurrentUserProfile()
      
      if (profile) {
        const profileData = {
          fullName: profile.full_name || '',
          email: profile.email || user.email || '',
          phone: profile.phone || '',
          address: profile.address || '',
          dateOfBirth: profile.date_of_birth || '',
          joinDate: profile.created_at || user.created_at || ''
        }
        setUserInfo(profileData)
        setOriginalUserInfo(profileData)
      } else {
        // If no profile exists, use auth user data
        const authData = {
          fullName: user.user_metadata?.full_name || '',
          email: user.email || '',
          phone: user.user_metadata?.phone || '',
          address: '',
          dateOfBirth: '',
          joinDate: user.created_at || ''
        }
        setUserInfo(authData)
        setOriginalUserInfo(authData)
      }
    } catch (error) {
      console.error('Error loading profile:', error)
      toast({
        title: 'Lỗi',
        description: 'Không thể tải thông tin hồ sơ',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const result = await updateUserProfile({
        full_name: userInfo.fullName,
        phone: userInfo.phone,
        address: userInfo.address,
        date_of_birth: userInfo.dateOfBirth || null
      })

      if (result.success) {
        setIsEditing(false)
        setOriginalUserInfo(userInfo)
        toast({
          title: 'Thành công',
          description: 'Cập nhật thông tin thành công'
        })
      } else {
        toast({
          title: 'Lỗi',
          description: result.error || 'Không thể cập nhật thông tin',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      toast({
        title: 'Lỗi',
        description: 'Có lỗi xảy ra khi lưu thông tin',
        variant: 'destructive'
      })
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setUserInfo(originalUserInfo)
    setIsEditing(false)
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin' />
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900 mb-2'>
              Hồ sơ cá nhân
            </h1>
            <p className='text-gray-600'>Quản lý thông tin tài khoản của bạn</p>
          </div>
          {!isEditing ? (
            <Button
              onClick={() => setIsEditing(true)}
              className='gold-gradient text-white'
            >
              <Edit3 className='w-4 h-4 mr-2' />
              Chỉnh sửa
            </Button>
          ) : (
            <div className='flex gap-2'>
              <Button variant='outline' onClick={handleCancel} disabled={saving}>
                <X className='w-4 h-4 mr-2' />
                Hủy
              </Button>
              <Button onClick={handleSave} className='gold-gradient text-white' disabled={saving}>
                {saving ? (
                  <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                ) : (
                  <Save className='w-4 h-4 mr-2' />
                )}
                Lưu
              </Button>
            </div>
          )}
        </div>

        <div className='grid lg:grid-cols-3 gap-6'>
          {/* Profile Picture */}
          <Card className='p-6 shadow-luxury border-0 lg:col-span-1'>
            <div className='text-center'>
              <div className='relative inline-block mb-4'>
                <Avatar className='w-24 h-24'>
                  <AvatarImage src='' />
                  <AvatarFallback className='text-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white'>
                    {userInfo.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <button className='absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600'>
                    <Camera className='w-4 h-4' />
                  </button>
                )}
              </div>
              <h3 className='text-lg font-semibold text-gray-900 mb-1'>
                {userInfo.fullName || 'Chưa cập nhật'}
              </h3>
              <p className='text-sm text-gray-500 mb-4'>ID: {user?.id.slice(0, 8)}...</p>

              <div className='space-y-2 text-sm'>
                <div className='flex items-center justify-center gap-2 text-gray-600'>
                  <Calendar className='w-4 h-4' />
                  <span>
                    Tham gia từ {userInfo.joinDate ? new Date(userInfo.joinDate).getFullYear() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <Card className='p-6 shadow-luxury border-0 lg:col-span-2'>
            <h3 className='text-lg font-semibold text-gray-900 mb-6'>
              Thông tin cá nhân
            </h3>

            <div className='grid md:grid-cols-2 gap-6'>
              <div>
                <Label htmlFor='fullName'>Họ và tên</Label>
                <div className='relative'>
                  <User className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                  <Input
                    id='fullName'
                    value={userInfo.fullName}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, fullName: e.target.value })
                    }
                    disabled={!isEditing}
                    className='pl-10'
                    placeholder='Nhập họ và tên'
                  />
                </div>
              </div>

              <div>
                <Label htmlFor='email'>Email</Label>
                <div className='relative'>
                  <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                  <Input
                    id='email'
                    type='email'
                    value={userInfo.email}
                    disabled={true}
                    className='pl-10 bg-gray-50'
                    title='Email không thể thay đổi'
                  />
                </div>
                <p className='text-xs text-gray-500 mt-1'>Email không thể thay đổi</p>
              </div>

              <div>
                <Label htmlFor='phone'>Số điện thoại</Label>
                <div className='relative'>
                  <Phone className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                  <Input
                    id='phone'
                    value={userInfo.phone}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, phone: e.target.value })
                    }
                    disabled={!isEditing}
                    className='pl-10'
                    placeholder='Nhập số điện thoại'
                  />
                </div>
              </div>

              <div>
                <Label htmlFor='dateOfBirth'>Ngày sinh</Label>
                <div className='relative'>
                  <Calendar className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                  <Input
                    id='dateOfBirth'
                    type='date'
                    value={userInfo.dateOfBirth}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, dateOfBirth: e.target.value })
                    }
                    disabled={!isEditing}
                    className='pl-10'
                  />
                </div>
              </div>

              <div className='md:col-span-2'>
                <Label htmlFor='address'>Địa chỉ</Label>
                <div className='relative'>
                  <MapPin className='absolute left-3 top-3 text-gray-400 w-4 h-4' />
                  <Input
                    id='address'
                    value={userInfo.address}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, address: e.target.value })
                    }
                    disabled={!isEditing}
                    className='pl-10'
                    placeholder='Nhập địa chỉ'
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Account Security */}
        <Card className='p-6 shadow-luxury border-0 mt-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-6'>
            Bảo mật tài khoản
          </h3>
          <div className='grid md:grid-cols-2 gap-4'>
            <Button variant='outline' className='h-12'>
              Đổi mật khẩu
            </Button>
            <Button variant='outline' className='h-12'>
              Cài đặt xác thực 2 lớp
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
