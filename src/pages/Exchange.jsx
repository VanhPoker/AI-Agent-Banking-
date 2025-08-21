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
import { ArrowUpDown, TrendingUp, RefreshCw } from 'lucide-react'

const currencies = [
  { code: 'VND', name: 'Việt Nam Đồng', flag: '🇻🇳', rate: 1 },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', rate: 24350 },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', rate: 26580 },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', rate: 164 },
  { code: 'KRW', name: 'Korean Won', flag: '🇰🇷', rate: 18.2 },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', rate: 3350 },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', rate: 30820 },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', rate: 16250 }
]

export default function Exchange() {
  const [fromCurrency, setFromCurrency] = useState('VND')
  const [toCurrency, setToCurrency] = useState('USD')
  const [amount, setAmount] = useState('')
  const [convertedAmount, setConvertedAmount] = useState('')

  const formatDisplayCurrency = (amountStr, currency) => {
    if (!amountStr) return ''
    const number = parseFloat(amountStr)
    return new Intl.NumberFormat('vi-VN', {
      minimumFractionDigits: currency === 'VND' ? 0 : 2,
      maximumFractionDigits: currency === 'VND' ? 0 : 2
    }).format(number)
  }

  const convertCurrency = (currentAmount, from, to) => {
    if (!currentAmount) return ''
    const fromRate = currencies.find((c) => c.code === from)?.rate || 1
    const toRate = currencies.find((c) => c.code === to)?.rate || 1
    const result = (parseFloat(currentAmount) * fromRate) / toRate
    return result.toFixed(to === 'VND' ? 0 : 2)
  }

  const handleAmountChange = (e) => {
    const newAmount = e.target.value
    setAmount(newAmount)
    setConvertedAmount(convertCurrency(newAmount, fromCurrency, toCurrency))
  }

  const handleFromCurrencyChange = (newFrom) => {
    setFromCurrency(newFrom)
    setConvertedAmount(convertCurrency(amount, newFrom, toCurrency))
  }

  const handleToCurrencyChange = (newTo) => {
    setToCurrency(newTo)
    setConvertedAmount(convertCurrency(amount, fromCurrency, newTo))
  }

  const swapCurrencies = () => {
    const newFrom = toCurrency
    const newTo = fromCurrency
    setFromCurrency(newFrom)
    setToCurrency(newTo)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const getCurrentRate = () => {
    const fromRate = currencies.find((c) => c.code === fromCurrency)?.rate || 1
    const toRate = currencies.find((c) => c.code === toCurrency)?.rate || 1
    return toRate / fromRate
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>
            Đổi ngoại tệ
          </h1>
          <p className='text-gray-600'>
            Quy đổi và giao dịch ngoại tệ với tỷ giá cạnh tranh
          </p>
        </div>

        {/* Exchange Rate Info */}
        <Card className='p-6 shadow-luxury border-0 mb-6'>
          <div className='flex items-center justify-between mb-4'>
            <h3 className='text-lg font-semibold text-gray-900'>
              Tỷ giá hôm nay
            </h3>
            <Button variant='outline' size='sm'>
              <RefreshCw className='w-4 h-4 mr-2' />
              Cập nhật
            </Button>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {currencies.slice(1, 5).map((currency) => (
              <div
                key={currency.code}
                className='text-center p-3 bg-gray-50 rounded-lg'
              >
                <div className='text-2xl mb-1'>{currency.flag}</div>
                <div className='text-sm font-medium text-gray-900'>
                  {currency.code}
                </div>
                <div className='text-xs text-gray-600'>
                  {formatDisplayCurrency(currency.rate, 'VND')} VND
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Currency Converter */}
        <Card className='p-6 shadow-luxury border-0 mb-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Quy đổi ngoại tệ
          </h3>

          <div className='space-y-4'>
            {/* From Currency */}
            <div>
              <Label>Từ</Label>
              <div className='flex gap-2'>
                <Select
                  value={fromCurrency}
                  onValueChange={handleFromCurrencyChange}
                >
                  <SelectTrigger className='w-32'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        {currency.flag} {currency.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type='text'
                  value={formatDisplayCurrency(amount, fromCurrency)}
                  onChange={(e) => {
                    const value = e.target.value.replace(/,/g, '')
                    if (!isNaN(value)) {
                      handleAmountChange({ target: { value } })
                    }
                  }}
                  placeholder='Nhập số tiền'
                  className='flex-1'
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className='flex justify-center'>
              <Button
                variant='outline'
                size='sm'
                onClick={swapCurrencies}
                className='rounded-full w-10 h-10 p-0'
              >
                <ArrowUpDown className='w-4 h-4' />
              </Button>
            </div>

            {/* To Currency */}
            <div>
              <Label>Sang</Label>
              <div className='flex gap-2'>
                <Select
                  value={toCurrency}
                  onValueChange={handleToCurrencyChange}
                >
                  <SelectTrigger className='w-32'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        {currency.flag} {currency.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type='text'
                  value={formatDisplayCurrency(convertedAmount, toCurrency)}
                  readOnly
                  placeholder='Kết quả quy đổi'
                  className='flex-1 bg-gray-50'
                />
              </div>
            </div>

            {/* Current Rate */}
            {amount && (
              <div className='bg-blue-50 p-3 rounded-lg'>
                <p className='text-sm text-blue-800'>
                  <TrendingUp className='w-4 h-4 inline mr-1' />
                  Tỷ giá hiện tại: 1 {fromCurrency} ={' '}
                  {formatDisplayCurrency(getCurrentRate(), toCurrency)}{' '}
                  {toCurrency}
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Exchange Services */}
        <Card className='p-6 shadow-luxury border-0'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Dịch vụ ngoại tệ
          </h3>
          <div className='grid md:grid-cols-2 gap-4'>
            <Button
              variant='outline'
              className='h-16 flex flex-col items-center justify-center'
            >
              <span className='font-medium'>Mua ngoại tệ</span>
              <span className='text-xs text-gray-500'>Giao dịch tại quầy</span>
            </Button>
            <Button
              variant='outline'
              className='h-16 flex flex-col items-center justify-center'
            >
              <span className='font-medium'>Bán ngoại tệ</span>
              <span className='text-xs text-gray-500'>Giao dịch tại quầy</span>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
