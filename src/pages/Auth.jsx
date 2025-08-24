import React, { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { ToastAction } from '@/components/ui/toast'
import { cleanupAuthState } from '@/utils/authCleanup'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('') // Thêm state cho tên
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    // Kiểm tra nếu user đã đăng nhập thì chuyển về trang chính
    const checkUser = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession()
      if (session) {
        navigate('/')
      }
    }
    checkUser()
  }, [navigate])

  const handleSignIn = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      toast({
        title: 'Lỗi',
        description: 'Vui lòng nhập đầy đủ email và mật khẩu',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
      return
    }

    setLoading(true)
    // Dọn dẹp trước khi đăng nhập để tránh limbo
    cleanupAuthState()
    try {
      // Cố gắng sign out toàn cục trước khi sign in (bỏ qua lỗi nếu có)
      await supabase.auth.signOut({ scope: 'global' }).catch(() => {})
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          toast({
            title: 'Đăng nhập thất bại',
            description: 'Email hoặc mật khẩu không chính xác',
            variant: 'destructive',
            action: <ToastAction altText='Đóng'>Đóng</ToastAction>
          })
        } else {
          toast({
            title: 'Đăng nhập thất bại',
            description: error.message,
            variant: 'destructive',
            action: <ToastAction altText='Đóng'>Đóng</ToastAction>
          })
        }
      } else {
        toast({
          title: 'Đăng nhập thành công',
          description: 'Chào mừng bạn quay trở lại!',
          action: <ToastAction altText='Đóng'>Đóng</ToastAction>
        })
        // Refresh cứng để đảm bảo trạng thái sạch
        window.location.href = '/'
      }
    } catch (error) {
      toast({
        title: 'Lỗi',
        description: 'Có lỗi xảy ra khi đăng nhập',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    if (!email || !password || !confirmPassword || !fullName) {
      toast({
        title: 'Lỗi',
        description: 'Vui lòng nhập đầy đủ thông tin',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
      return
    }

    if (password !== confirmPassword) {
      toast({
        title: 'Lỗi',
        description: 'Mật khẩu xác nhận không khớp',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
      return
    }

    if (password.length < 6) {
      toast({
        title: 'Lỗi',
        description: 'Mật khẩu phải có ít nhất 6 ký tự',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
      return
    }

    setLoading(true)
    // Dọn dẹp trước khi đăng ký để tránh limbo
    cleanupAuthState()
    try {
      // Cố gắng sign out toàn cục trước khi sign up (bỏ qua lỗi nếu có)
      await supabase.auth.signOut({ scope: 'global' }).catch(() => {})
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: {
            full_name: fullName // Truyền tên vào user metadata
          }
        }
      })

      if (error) {
        if (error.message.includes('User already registered')) {
          toast({
            title: 'Đăng ký thất bại',
            description:
              'Email này đã được đăng ký. Vui lòng sử dụng email khác hoặc đăng nhập.',
            variant: 'destructive',
            action: <ToastAction altText='Đóng'>Đóng</ToastAction>
          })
        } else {
          toast({
            title: 'Đăng ký thất bại',
            description: error.message,
            variant: 'destructive',
            action: <ToastAction altText='Đóng'>Đóng</ToastAction>
          })
        }
      } else {
        toast({
          title: 'Đăng ký thành công!',
          description:
            'Tài khoản của bạn đã được tạo. Bạn có thể đăng nhập ngay bây giờ.',
          action: <ToastAction altText='Đóng'>Đóng</ToastAction>
        })
        // Chuyển sang tab đăng nhập
        document.querySelector('[value="signin"]')?.click()
      }
    } catch (error) {
      toast({
        title: 'Lỗi',
        description: 'Có lỗi xảy ra khi đăng ký',
        variant: 'destructive',
        action: <ToastAction altText='Đóng'>Đóng</ToastAction>
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4'>
      <Card className='w-full max-w-md'>
        <CardHeader className='text-center'>
          <CardTitle className='text-2xl font-bold text-gray-900'>
            Chào mừng
          </CardTitle>
          <CardDescription>
            Đăng nhập hoặc tạo tài khoản để tiếp tục
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue='signin' className='w-full'>
            <TabsList className='grid w-full grid-cols-2'>
              <TabsTrigger value='signin'>Đăng nhập</TabsTrigger>
              <TabsTrigger value='signup'>Đăng ký</TabsTrigger>
            </TabsList>

            <TabsContent value='signin'>
              <form onSubmit={handleSignIn} className='space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='signin-email'>Email</Label>
                  <Input
                    id='signin-email'
                    type='email'
                    placeholder='Nhập email của bạn'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signin-password'>Mật khẩu</Label>
                  <div className='relative'>
                    <Input
                      id='signin-password'
                      type={showPassword ? 'text' : 'password'}
                      placeholder='Nhập mật khẩu'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className='h-4 w-4' />
                      ) : (
                        <Eye className='h-4 w-4' />
                      )}
                    </Button>
                  </div>
                </div>
                <Button type='submit' className='w-full' disabled={loading}>
                  {loading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
                  Đăng nhập
                </Button>
              </form>
            </TabsContent>

            <TabsContent value='signup'>
              <form onSubmit={handleSignUp} className='space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='signup-fullname'>Họ và tên</Label>
                  <Input
                    id='signup-fullname'
                    type='text'
                    placeholder='Nhập họ và tên của bạn'
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signup-email'>Email</Label>
                  <Input
                    id='signup-email'
                    type='email'
                    placeholder='Nhập email của bạn'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signup-password'>Mật khẩu</Label>
                  <div className='relative'>
                    <Input
                      id='signup-password'
                      type={showPassword ? 'text' : 'password'}
                      placeholder='Nhập mật khẩu (ít nhất 6 ký tự)'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className='h-4 w-4' />
                      ) : (
                        <Eye className='h-4 w-4' />
                      )}
                    </Button>
                  </div>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='confirm-password'>Xác nhận mật khẩu</Label>
                  <div className='relative'>
                    <Input
                      id='confirm-password'
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder='Nhập lại mật khẩu'
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className='h-4 w-4' />
                      ) : (
                        <Eye className='h-4 w-4' />
                      )}
                    </Button>
                  </div>
                </div>
                <Button type='submit' className='w-full' disabled={loading}>
                  {loading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
                  Đăng ký
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
