import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'
import { useInvoices } from '@/hooks/useInvoices'
import { updateInvoicePaymentStatus } from '@/integrations/supabase/invoiceService'
import {
  Zap,
  Wifi,
  Droplets,
  Phone,
  Car,
  GraduationCap,
  Heart,
  ShoppingCart,
  CreditCard,
  Receipt,
  Loader2
} from 'lucide-react'

const billCategories = [
  {
    id: 'electricity',
    name: 'Điện',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'water',
    name: 'Nước',
    icon: Droplets,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'internet',
    name: 'Internet',
    icon: Wifi,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'phone',
    name: 'Điện thoại',
    icon: Phone,
    color: 'from-green-500 to-emerald-500'
  },
  { id: 'gas', name: 'Gas', icon: Car, color: 'from-red-500 to-pink-500' },
  {
    id: 'insurance',
    name: 'Bảo hiểm',
    icon: Heart,
    color: 'from-teal-500 to-blue-500'
  }
]

export default function Payment() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [billCode, setBillCode] = useState('')
  const [payingInvoices, setPayingInvoices] = useState(new Set())
  const { invoices, loading, error, reload } = useInvoices()
  const { toast } = useToast()

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'paid':
      case 'done': // Thêm dòng này
        return 'bg-green-100 text-green-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Chưa thanh toán'
      case 'paid':
      case 'done': // Thêm dòng này
        return 'Đã thanh toán'
      case 'overdue':
        return 'Quá hạn'
      default:
        return 'Không xác định'
    }
  }

  const handlePayInvoice = async (invoiceId) => {
    setPayingInvoices((prev) => new Set([...prev, invoiceId]))
    try {
      await updateInvoicePaymentStatus(invoiceId, 'paid')
      toast({
        title: 'Thanh toán thành công',
        description: 'Hóa đơn đã được thanh toán'
      })
      reload() // Reload to get updated data
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Lỗi thanh toán',
        description: error.message || 'Có lỗi xảy ra khi thanh toán'
      })
    } finally {
      setPayingInvoices((prev) => {
        const newSet = new Set(prev)
        newSet.delete(invoiceId)
        return newSet
      })
    }
  }

  const getCategoryIcon = (invoiceType) => {
    const category = billCategories.find((cat) => cat.id === invoiceType)
    return category ? category.icon : Receipt
  }

  const getCategoryColor = (invoiceType) => {
    const category = billCategories.find((cat) => cat.id === invoiceType)
    return category ? category.color : 'from-gray-500 to-gray-600'
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex items-center justify-center'>
        <Card className='p-6 text-center'>
          <p className='text-red-600 mb-4'>Có lỗi xảy ra: {error}</p>
          <Button onClick={reload}>Thử lại</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>
            Thanh toán hóa đơn
          </h1>
          <p className='text-gray-600'>
            Thanh toán các hóa đơn dịch vụ một cách nhanh chóng
          </p>
        </div>

        {/* Bill Categories */}
        <Card className='p-6 shadow-luxury border-0 mb-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Chọn loại hóa đơn
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
            {billCategories.map((category) => {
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

        {/* Bill Input */}
        {selectedCategory && (
          <Card className='p-6 shadow-luxury border-0 mb-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Nhập thông tin hóa đơn
            </h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Mã khách hàng / Mã hóa đơn
                </label>
                <Input
                  value={billCode}
                  onChange={(e) => setBillCode(e.target.value)}
                  placeholder='Nhập mã khách hàng hoặc mã hóa đơn'
                />
              </div>
              <Button className='w-full gold-gradient text-white'>
                <Receipt className='w-4 h-4 mr-2' />
                Tra cứu hóa đơn
              </Button>
            </div>
          </Card>
        )}

        {/* User Invoices */}
        <Card className='p-6 shadow-luxury border-0'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Hóa đơn của bạn
          </h3>

          {loading ? (
            <div className='flex items-center justify-center py-8'>
              <Loader2 className='w-6 h-6 animate-spin mr-2' />
              <span>Đang tải hóa đơn...</span>
            </div>
          ) : invoices.length === 0 ? (
            <div className='text-center py-8 text-gray-500'>
              Bạn chưa có hóa đơn nào cần thanh toán
            </div>
          ) : (
            <div className='space-y-4'>
              {invoices.map((invoice) => {
                const Icon = getCategoryIcon(invoice.invoice_type)
                const isPaymentProcessing = payingInvoices.has(invoice.id)

                return (
                  <div
                    key={invoice.id}
                    className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'
                  >
                    <div className='flex items-center gap-3'>
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${getCategoryColor(invoice.invoice_type)} rounded-xl flex items-center justify-center`}
                      >
                        <Icon className='w-5 h-5 text-white' />
                      </div>
                      <div>
                        <p className='font-medium text-gray-900'>
                          {invoice.supplier_name}
                        </p>
                        <p className='text-sm text-gray-500'>
                          Mã HĐ: {invoice.invoice_code}
                        </p>
                        <p className='text-sm text-gray-500'>
                          Hạn thanh toán:{' '}
                          {new Date(invoice.due_date).toLocaleDateString(
                            'vi-VN'
                          )}
                        </p>
                        {invoice.notes && (
                          <p className='text-xs text-gray-400'>
                            Ghi chú: {invoice.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className='text-right'>
                      <p className='font-semibold text-gray-900'>
                        {formatCurrency(invoice.amount)}
                      </p>
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(invoice.payment_status)}`}
                      >
                        {getStatusText(invoice.payment_status)}
                      </span>
                    </div>
                    {invoice.payment_status === 'pending' && (
                      <Button
                        size='sm'
                        className='ml-4 bg-green-500 hover:bg-green-600'
                        onClick={() => handlePayInvoice(invoice.id)}
                        disabled={isPaymentProcessing}
                      >
                        {isPaymentProcessing ? (
                          <Loader2 className='w-4 h-4 animate-spin mr-1' />
                        ) : (
                          <CreditCard className='w-4 h-4 mr-1' />
                        )}
                        {isPaymentProcessing ? 'Đang xử lý...' : 'Thanh toán'}
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
