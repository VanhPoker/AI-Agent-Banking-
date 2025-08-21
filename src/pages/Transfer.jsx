import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Send, Users, Clock, Search } from 'lucide-react'

const recentRecipients = [
  { name: 'Nguyễn Văn A', account: '123456789', bank: 'PVCombank' },
  { name: 'Trần Thị B', account: '987654321', bank: 'Vietcombank' },
  { name: 'Lê Văn C', account: '456789123', bank: 'Techcombank' }
]

const savedBeneficiaries = [
  {
    name: 'Mẹ',
    fullName: 'Nguyễn Thị D',
    account: '111222333',
    bank: 'PVCombank'
  },
  {
    name: 'Anh Trai',
    fullName: 'Nguyễn Văn E',
    account: '444555666',
    bank: 'ACB'
  }
]

export default function Transfer() {
  const [transferData, setTransferData] = useState({
    recipient: '',
    account: '',
    bank: 'PVCombank',
    amount: '',
    note: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Transfer:', transferData)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>Chuyển tiền</h1>
          <p className='text-gray-600'>Chuyển tiền nhanh chóng và an toàn</p>
        </div>

        <Tabs defaultValue='new' className='space-y-6'>
          <TabsList className='grid w-full grid-cols-3'>
            <TabsTrigger value='new'>Chuyển mới</TabsTrigger>
            <TabsTrigger value='recent'>Gần đây</TabsTrigger>
            <TabsTrigger value='saved'>Đã lưu</TabsTrigger>
          </TabsList>

          <TabsContent value='new'>
            <Card className='p-6 shadow-luxury border-0'>
              <form onSubmit={handleSubmit} className='space-y-6'>
                <div>
                  <Label htmlFor='bank'>Ngân hàng</Label>
                  <Select
                    value={transferData.bank}
                    onValueChange={(value) =>
                      setTransferData({ ...transferData, bank: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='PVCombank'>
                        PVCombank (Trong hệ thống)
                      </SelectItem>
                      <SelectItem value='Vietcombank'>Vietcombank</SelectItem>
                      <SelectItem value='Techcombank'>Techcombank</SelectItem>
                      <SelectItem value='ACB'>ACB</SelectItem>
                      <SelectItem value='VPBank'>VPBank</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor='account'>Số tài khoản</Label>
                  <Input
                    id='account'
                    value={transferData.account}
                    onChange={(e) =>
                      setTransferData({
                        ...transferData,
                        account: e.target.value
                      })
                    }
                    placeholder='Nhập số tài khoản người nhận'
                  />
                </div>

                <div>
                  <Label htmlFor='recipient'>Tên người nhận</Label>
                  <Input
                    id='recipient'
                    value={transferData.recipient}
                    onChange={(e) =>
                      setTransferData({
                        ...transferData,
                        recipient: e.target.value
                      })
                    }
                    placeholder='Tên sẽ hiển thị sau khi nhập STK'
                    disabled
                  />
                </div>

                <div>
                  <Label htmlFor='amount'>Số tiền (VND)</Label>
                  <Input
                    id='amount'
                    type='number'
                    value={transferData.amount}
                    onChange={(e) =>
                      setTransferData({
                        ...transferData,
                        amount: e.target.value
                      })
                    }
                    placeholder='Nhập số tiền cần chuyển'
                  />
                </div>

                <div>
                  <Label htmlFor='note'>Nội dung chuyển tiền</Label>
                  <Input
                    id='note'
                    value={transferData.note}
                    onChange={(e) =>
                      setTransferData({ ...transferData, note: e.target.value })
                    }
                    placeholder='Nhập nội dung (không bắt buộc)'
                  />
                </div>

                <Button
                  type='submit'
                  className='w-full gold-gradient text-white'
                >
                  <Send className='w-4 h-4 mr-2' />
                  Tiếp tục
                </Button>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value='recent'>
            <Card className='p-6 shadow-luxury border-0'>
              <div className='flex items-center gap-2 mb-4'>
                <Search className='w-5 h-5 text-gray-500' />
                <Input placeholder='Tìm kiếm người nhận...' />
              </div>

              <div className='space-y-3'>
                {recentRecipients.map((recipient, index) => (
                  <div
                    key={index}
                    className='flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center'>
                        <Users className='w-5 h-5 text-white' />
                      </div>
                      <div>
                        <p className='font-medium text-gray-900'>
                          {recipient.name}
                        </p>
                        <p className='text-sm text-gray-500'>
                          {recipient.account} - {recipient.bank}
                        </p>
                      </div>
                    </div>
                    <Button size='sm' variant='outline'>
                      Chọn
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value='saved'>
            <Card className='p-6 shadow-luxury border-0'>
              <div className='space-y-3'>
                {savedBeneficiaries.map((beneficiary, index) => (
                  <div
                    key={index}
                    className='flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 bg-green-500 rounded-full flex items-center justify-center'>
                        <span className='text-white font-bold'>
                          {beneficiary.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className='font-medium text-gray-900'>
                          {beneficiary.name}
                        </p>
                        <p className='text-sm text-gray-500'>
                          {beneficiary.fullName}
                        </p>
                        <p className='text-xs text-gray-400'>
                          {beneficiary.account} - {beneficiary.bank}
                        </p>
                      </div>
                    </div>
                    <Button size='sm' variant='outline'>
                      Chọn
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
