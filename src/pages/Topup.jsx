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
import { Smartphone, Wifi, Gamepad2, Gift } from 'lucide-react'

const topupCategories = [
  {
    id: 'mobile',
    name: 'Nạp điện thoại',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    providers: ['Viettel', 'Mobifone', 'Vinaphone', 'Vietnamobile']
  },
  {
    id: 'data',
    name: 'Nạp data',
    icon: Wifi,
    color: 'from-green-500 to-emerald-500',
    providers: ['Viettel', 'Mobifone', 'Vinaphone', 'Vietnamobile']
  },
  {
    id: 'game',
    name: 'Thẻ game',
    icon: Gamepad2,
    color: 'from-purple-500 to-indigo-500',
    providers: ['Garena', 'VTC', 'Gate', 'Zing']
  },
  {
    id: 'gift',
    name: 'Thẻ quà tặng',
    icon: Gift,
    color: 'from-pink-500 to-rose-500',
    providers: ['iTunes', 'Google Play', 'Steam', 'Netflix']
  }
]

const quickAmounts = [
  { mobile: [10000, 20000, 50000, 100000, 200000, 500000] },
  { data: [50000, 100000, 150000, 200000, 300000, 500000] },
  { game: [20000, 50000, 100000, 200000, 500000, 1000000] },
  { gift: [100000, 200000, 500000, 1000000, 2000000, 5000000] }
]

export default function Topup() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [provider, setProvider] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [amount, setAmount] = useState('')

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const selectedCategoryData = topupCategories.find(
    (cat) => cat.id === selectedCategory
  )
  const currentQuickAmounts =
    quickAmounts.find((q) => q[selectedCategory])?.[selectedCategory] || []

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>Nạp tiền</h1>
          <p className='text-gray-600'>
            Nạp tiền điện thoại, data, thẻ game và quà tặng
          </p>
        </div>

        {/* Categories */}
        <Card className='p-6 shadow-luxury border-0 mb-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Chọn loại dịch vụ
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {topupCategories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-2`}
                  >
                    <Icon className='w-6 h-6 text-white' />
                  </div>
                  <span className='text-sm font-medium text-gray-700'>
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Topup Form */}
        {selectedCategory && (
          <Card className='p-6 shadow-luxury border-0 mb-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Thông tin nạp tiền
            </h3>
            <div className='space-y-4'>
              <div>
                <Label>Nhà cung cấp</Label>
                <Select value={provider} onValueChange={setProvider}>
                  <SelectTrigger>
                    <SelectValue placeholder='Chọn nhà cung cấp' />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCategoryData?.providers.map((prov) => (
                      <SelectItem key={prov} value={prov}>
                        {prov}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(selectedCategory === 'mobile' ||
                selectedCategory === 'data') && (
                <div>
                  <Label htmlFor='phone'>Số điện thoại</Label>
                  <Input
                    id='phone'
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder='Nhập số điện thoại'
                  />
                </div>
              )}

              <div>
                <Label>Mệnh giá</Label>
                <div className='grid grid-cols-3 gap-2 mt-2'>
                  {currentQuickAmounts.map((quickAmount) => (
                    <Button
                      key={quickAmount}
                      variant={
                        amount === quickAmount.toString()
                          ? 'default'
                          : 'outline'
                      }
                      size='sm'
                      onClick={() => setAmount(quickAmount.toString())}
                    >
                      {formatCurrency(quickAmount)}
                    </Button>
                  ))}
                </div>
                <Input
                  className='mt-2'
                  type='number'
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder='Hoặc nhập số tiền khác'
                />
              </div>

              <Button className='w-full gold-gradient text-white'>
                Xác nhận nạp tiền
              </Button>
            </div>
          </Card>
        )}

        {/* Recent Topups */}
        <Card className='p-6 shadow-luxury border-0'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Giao dịch gần đây
          </h3>
          <div className='space-y-3'>
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center'>
                  <Smartphone className='w-4 h-4 text-white' />
                </div>
                <div>
                  <p className='font-medium text-gray-900'>
                    Nạp Viettel 0987654321
                  </p>
                  <p className='text-sm text-gray-500'>Hôm qua, 14:30</p>
                </div>
              </div>
              <div className='text-right'>
                <p className='font-semibold text-gray-900'>100,000 VND</p>
                <span className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full'>
                  Thành công
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
