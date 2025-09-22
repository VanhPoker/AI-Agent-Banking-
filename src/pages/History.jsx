import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  Search,
  Filter,
  Download,
  Calendar as CalendarIcon,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft
} from 'lucide-react'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'
import { usePaginatedTransactions } from '@/hooks/useTransactions'
import { Skeleton } from '@/components/ui/skeleton'

export default function History() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [dateRange, setDateRange] = useState({ from: null, to: null })

  // Sử dụng pagination với 15 giao dịch mỗi trang
  const {
    transactions,
    loading,
    error,
    currentPage,
    totalCount,
    totalPages,
    pageSize,
    goToPage,
    nextPage,
    prevPage
  } = usePaginatedTransactions(15)

  const formatCurrency = (amount, transactionType) => {
    let displayAmount = amount
    if (transactionType === 'expense' && amount > 0) {
      displayAmount = -amount
    }

    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(displayAmount)
  }

  const getTransactionIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'income':
      case 'credit':
        return <ArrowDownLeft className='w-4 h-4 text-green-600' />
      case 'expense':
      case 'debit':
        return <ArrowUpRight className='w-4 h-4 text-red-600' />
      case 'transfer':
        return <ArrowRightLeft className='w-4 h-4 text-blue-600' />
      default:
        return <ArrowRightLeft className='w-4 h-4 text-gray-600' />
    }
  }

  const getAmountColor = (amount, transactionType) => {
    if (transactionType === 'expense') return 'text-red-600'
    if (transactionType === 'income') return 'text-green-600'
    if (amount > 0) return 'text-green-600'
    if (amount < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  const getTransactionTypeLabel = (type) => {
    switch (type?.toLowerCase()) {
      case 'income':
        return 'Thu nhập'
      case 'expense':
        return 'Chi tiêu'
      case 'transfer':
        return 'Chuyển tiền'
      default:
        return 'Khác'
    }
  }

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.merchant?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false
    const matchesType =
      selectedType === 'all' || transaction.transaction_type === selectedType

    let matchesDate = true
    if (dateRange.from && dateRange.to) {
      const transactionDate = new Date(
        transaction.transaction_date || transaction.created_at
      )
      matchesDate =
        transactionDate >= dateRange.from && transactionDate <= dateRange.to
    }

    return matchesSearch && matchesType && matchesDate
  })

  const generateTransactionId = (transaction) => {
    if (transaction.transaction_code) {
      return transaction.transaction_code
    }
    // Fallback nếu không có transaction_code
    const date = new Date(transaction.created_at)
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
    return `TXN${dateStr}${String(transaction.id).slice(0, 3)}`
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
        <div className='px-6 py-8 max-w-4xl mx-auto'>
          <div className='flex items-center justify-between mb-8'>
            <div>
              <h1 className='text-2xl font-bold text-gray-900 mb-2'>
                Lịch sử giao dịch
              </h1>
              <p className='text-gray-600'>
                Xem và quản lý các giao dịch của bạn
              </p>
            </div>
          </div>

          <Card className='p-6 shadow-luxury border-0 mb-6'>
            <div className='grid md:grid-cols-4 gap-4'>
              {[...Array(4)].map((_, index) => (
                <Skeleton key={index} className='h-10 w-full' />
              ))}
            </div>
          </Card>

          <Card className='shadow-luxury border-0'>
            <div className='divide-y divide-gray-100'>
              {[...Array(5)].map((_, index) => (
                <div key={index} className='p-6'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                      <Skeleton className='w-10 h-10 rounded-full' />
                      <div className='space-y-2'>
                        <Skeleton className='h-4 w-48' />
                        <Skeleton className='h-3 w-32' />
                      </div>
                    </div>
                    <div className='text-right space-y-2'>
                      <Skeleton className='h-5 w-24' />
                      <Skeleton className='h-3 w-20' />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
        <div className='px-6 py-8 max-w-4xl mx-auto'>
          <Card className='p-8 shadow-luxury border-0'>
            <div className='text-center'>
              <p className='text-red-500 mb-4'>{error}</p>
              <Button onClick={() => window.location.reload()}>Thử lại</Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
        <div className='px-4 sm:px-6 py-6 sm:py-8 max-w-4xl mx-auto'>
        <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4'>
          <div>
            <h1 className='text-xl sm:text-2xl font-bold text-gray-900 mb-2'>
              Lịch sử giao dịch
            </h1>
            <p className='text-sm sm:text-base text-gray-600'>
              Xem và quản lý các giao dịch của bạn ({totalCount} giao dịch)
            </p>
          </div>
          <Button className='gold-gradient text-white w-full sm:w-auto'>
            <Download className='w-4 h-4 mr-2' />
            Xuất Excel
          </Button>
        </div>

        {/* Filters */}
        <Card className='p-4 sm:p-6 shadow-luxury border-0 mb-6'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
              <Input
                placeholder='Tìm kiếm giao dịch...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='pl-10'
              />
            </div>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder='Loại giao dịch' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>Tất cả</SelectItem>
                <SelectItem value='income'>Thu nhập</SelectItem>
                <SelectItem value='expense'>Chi tiêu</SelectItem>
                <SelectItem value='transfer'>Chuyển tiền</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='justify-start text-left font-normal'
                >
                  <CalendarIcon className='mr-2 h-4 w-4' />
                  {dateRange.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, 'dd/MM', { locale: vi })} -{' '}
                        {format(dateRange.to, 'dd/MM', { locale: vi })}
                      </>
                    ) : (
                      format(dateRange.from, 'dd/MM/yyyy', { locale: vi })
                    )
                  ) : (
                    <span>Chọn ngày</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className='w-auto p-0' align='start'>
                <Calendar
                  initialFocus
                  mode='range'
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>

            <Button variant='outline'>
              <Filter className='w-4 h-4 mr-2' />
              Bộ lọc
            </Button>
          </div>
        </Card>

        {/* Transaction List */}
        <Card className='shadow-luxury border-0'>
          <div className='divide-y divide-gray-100'>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className='p-4 sm:p-6 hover:bg-gray-50 transition-colors'
                >
                  <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
                    <div className='flex items-center gap-3 sm:gap-4'>
                      <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0'>
                        {getTransactionIcon(transaction.transaction_type)}
                      </div>
                      <div className='min-w-0 flex-1'>
                        <p className='font-medium text-gray-900 text-sm sm:text-base truncate'>
                          {transaction.merchant ||
                            transaction.description ||
                            'Giao dịch'}
                        </p>
                        <div className='flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mt-1'>
                          <span>
                            {format(
                              new Date(
                                transaction.transaction_date ||
                                  transaction.created_at
                              ),
                              'dd/MM/yyyy',
                              { locale: vi }
                            )}
                          </span>
                          <span className='hidden sm:inline'>ID: {generateTransactionId(transaction)}</span>
                          <span className='px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs'>
                            Thành công
                          </span>
                          {transaction.category && (
                            <span className='px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs capitalize'>
                              {transaction.category}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className='text-right sm:text-right flex-shrink-0'>
                      <p
                        className={`text-base sm:text-lg font-semibold ${getAmountColor(transaction.amount, transaction.transaction_type)}`}
                      >
                        {formatCurrency(
                          transaction.amount,
                          transaction.transaction_type
                        )}
                      </p>
                      <p className='text-xs sm:text-sm text-gray-500'>
                        {getTransactionTypeLabel(transaction.transaction_type)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className='p-8 text-center'>
                <p className='text-gray-500'>Không tìm thấy giao dịch nào</p>
              </div>
            )}
          </div>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <Card className='shadow-luxury border-0 mt-6'>
            <div className='p-4 sm:p-6'>
              <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
                <div className='text-sm text-gray-600'>
                  Hiển thị {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, totalCount)} của {totalCount} giao dịch
                </div>
                
                <div className='flex items-center gap-2'>
                  <Button
                    variant='outline'
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className='h-8 w-8 p-0'
                  >
                    ‹
                  </Button>
                  
                  <div className='flex items-center gap-1 max-w-xs overflow-x-auto'>
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(pageNum => {
                        // Show first page, last page, current page and adjacent pages
                        return pageNum === 1 || 
                               pageNum === totalPages || 
                               Math.abs(pageNum - currentPage) <= 1
                      })
                      .map((pageNum, index, array) => {
                        const prevPageNum = array[index - 1]
                        const showEllipsis = prevPageNum && pageNum - prevPageNum > 1
                        
                        return (
                          <React.Fragment key={pageNum}>
                            {showEllipsis && (
                              <span className='px-2 py-1 text-gray-400'>...</span>
                            )}
                            <Button
                              variant={currentPage === pageNum ? 'default' : 'outline'}
                              onClick={() => goToPage(pageNum)}
                              className='h-8 w-8 p-0 text-sm'
                            >
                              {pageNum}
                            </Button>
                          </React.Fragment>
                        )
                      })}
                  </div>
                  
                  <Button
                    variant='outline'
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className='h-8 w-8 p-0'
                  >
                    ›
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
