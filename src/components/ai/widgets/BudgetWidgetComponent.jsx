import React, { useEffect, useState, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
// Slider is removed as per changes, so no longer needed
import { CheckCircle, Target, TrendingDown, DollarSign } from 'lucide-react'

export default function BudgetWidgetComponent({ state, onAction, flowId }) {
  const { step, category, amount, currentSpending, budgetId } = state
  // inputAmount will store the raw numeric string for the input field
  const [inputAmount, setInputAmount] = useState('')

  // Memoize formatCurrency for stable function reference
  const formatCurrency = useMemo(
    () => (num) =>
      new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
      }).format(num),
    []
  )

  // Helper function to convert raw string (e.g., '1000000') to a number
  const getNumericAmount = (str) => {
    return Number(str.replace(/\D/g, '') || 0)
  }

  useEffect(() => {
    // FIX: Only trigger init if needed, preventing loops.
    // Init action fetches categories. If categories are already in state, no need to init again.
    if (step === 'select_category' && !state.categories) {
      onAction({
        type: 'TRIGGER_ACTION',
        flowId,
        payload: { actionName: 'init' }
      })
    }
  }, [step, state.categories, onAction, flowId])

  // Initialize inputAmount when entering the 'input_amount' step
  useEffect(() => {
    if (
      step === 'input_amount' &&
      currentSpending !== undefined &&
      inputAmount === ''
    ) {
      // Set initial value for the input field to current spending, as a raw string
      setInputAmount(String(currentSpending))
    }
  }, [step, currentSpending, inputAmount]) // inputAmount as dependency to avoid re-setting if user already typed

  // Function to handle changes in the input field
  const handleInputChange = (e) => {
    const rawValue = e.target.value
    // Allow only digits
    const cleanedValue = rawValue.replace(/\D/g, '')
    setInputAmount(cleanedValue)
  }

  // Function to handle setting amount from suggestions
  const handleSetSuggestion = (suggestedValue) => {
    setInputAmount(String(suggestedValue))
  }

  // Calculate the numeric value for display and logic based on inputAmount state
  const displayAmount = getNumericAmount(inputAmount)

  // Define proactive suggestions for the 'input_amount' step
  const suggestedAmounts = useMemo(() => {
    if (!currentSpending) return []
    // Round current spending to nearest 100k for sensible base for suggestions
    const base = Math.round(currentSpending / 100000) * 100000
    let suggestions = new Set()

    // Add suggestions based on current spending percentage
    suggestions.add(
      Math.max(100000, Math.round((base * 0.7) / 100000) * 100000)
    ) // 70%
    suggestions.add(
      Math.max(100000, Math.round((base * 0.9) / 100000) * 100000)
    ) // 90%
    suggestions.add(base) // Current
    suggestions.add(Math.round((base * 1.1) / 100000) * 100000) // 110%
    suggestions.add(Math.round((base * 1.3) / 100000) * 100000) // 130%
    suggestions.add(Math.round((base * 1.5) / 100000) * 100000) // 150%
    suggestions.add(Math.round((base * 2.0) / 100000) * 100000) // 200%

    // Add some common round numbers if they are sufficiently distinct
    const addIfDistinct = (val) => {
      let isDistinct = true
      for (const existingVal of Array.from(suggestions)) {
        // Check if suggested value is too close to an existing one (e.g., within 50,000 VND)
        if (Math.abs(val - existingVal) < 50000) {
          isDistinct = false
          break
        }
      }
      if (isDistinct) suggestions.add(val)
    }

    addIfDistinct(1000000)
    addIfDistinct(2000000)
    addIfDistinct(5000000)
    addIfDistinct(10000000)

    return Array.from(suggestions)
      .filter((val) => val > 0)
      .sort((a, b) => a - b)
  }, [currentSpending])

  const categories = [
    { id: 'Mua sắm', icon: '🛍️', current: 3690000 },
    { id: 'Ăn uống', icon: '🍔', current: 4920000 },
    { id: 'Di chuyển', icon: '🚗', current: 1845000 },
    { id: 'Giải trí', icon: '🎬', current: 1230000 },
    { id: 'Hóa đơn', icon: '💡', current: 615000 }
  ]

  switch (step) {
    case 'select_category':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <Target className='w-8 h-8 text-blue-500 mx-auto mb-2' />
            <h4 className='font-semibold text-gray-800'>💰 Đặt ngân sách</h4>
            <p className='text-sm text-gray-600'>
              Chọn danh mục bạn muốn đặt ngân sách
            </p>
          </div>
          <div className='space-y-2'>
            {categories.map((cat) => (
              <div
                key={cat.id}
                className='flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer'
                onClick={() =>
                  onAction({
                    type: 'TRIGGER_ACTION',
                    flowId,
                    payload: {
                      actionName: 'selectCategory',
                      data: { category: cat.id }
                    }
                  })
                }
              >
                <div className='flex items-center gap-2'>
                  <span className='text-lg'>{cat.icon}</span>
                  <div>
                    <p className='font-medium'>{cat.id}</p>
                    <p className='text-xs text-gray-500'>
                      Hiện tại: {formatCurrency(cat.current)}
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
      )

    case 'input_amount':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-4'>
          <div className='text-center'>
            <DollarSign className='w-8 h-8 text-green-500 mx-auto mb-2' />
            <h4 className='font-semibold text-gray-800'>
              🛍️ Ngân sách {category}
            </h4>
            <div className='bg-yellow-50 p-2 rounded text-sm'>
              <p>
                Trung bình chi:{' '}
                <strong>{formatCurrency(currentSpending)}/tháng</strong>
              </p>
            </div>
          </div>

          <div className='space-y-4'>
            <div>
              <label className='text-sm font-medium mb-2 block'>
                Ngân sách mới (VND/tháng)
              </label>
              <Input
                type='text' // Use text type to allow custom formatting via onChange
                inputMode='numeric' // Hint for mobile keyboards to show numeric layout
                pattern='[0-9]*' // Pattern for basic validation (digits only)
                // Display formatted currency, removing "VND" for cleaner input
                value={
                  inputAmount
                    ? formatCurrency(displayAmount).replace('VND', '').trim()
                    : ''
                }
                onChange={handleInputChange}
                placeholder={
                  currentSpending
                    ? formatCurrency(currentSpending).replace('VND', '').trim()
                    : 'Nhập số tiền'
                }
                className='text-lg font-bold text-center h-12'
              />
            </div>

            {/* Proactive Suggestions */}
            {suggestedAmounts.length > 0 && (
              <div>
                <p className='text-sm font-medium mb-2 block'>Gợi ý:</p>
                <div className='flex flex-wrap gap-2 justify-center'>
                  {suggestedAmounts.map((sugg) => (
                    <Button
                      key={sugg}
                      variant='outline'
                      size='sm'
                      onClick={() => handleSetSuggestion(sugg)}
                    >
                      {formatCurrency(sugg).replace('VND', '').trim()}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div className='text-center'>
              <p className='text-lg font-bold text-blue-600'>
                {formatCurrency(displayAmount)}
              </p>
              <p className='text-sm text-gray-600'>
                {displayAmount < currentSpending
                  ? `🔽 Tiết kiệm ${formatCurrency(currentSpending - displayAmount)}`
                  : `🔼 Tăng ${formatCurrency(displayAmount - currentSpending)}`}
              </p>
            </div>
          </div>

          <Button
            className='w-full'
            onClick={() =>
              onAction({
                type: 'TRIGGER_ACTION',
                flowId,
                payload: {
                  actionName: 'setAmount',
                  data: { amount: displayAmount }
                }
              })
            }
            disabled={displayAmount <= 0} // Disable if amount is zero or negative
          >
            Đặt ngân sách
          </Button>
        </Card>
      )

    case 'confirm':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <h4 className='font-semibold text-gray-800'>Xác nhận ngân sách</h4>
          </div>
          <div className='space-y-3 bg-gray-50 p-3 rounded-lg text-sm'>
            <div className='flex justify-between'>
              <span>Danh mục:</span>
              <strong>{category}</strong>
            </div>
            <div className='flex justify-between'>
              <span>Ngân sách mới:</span>
              <strong className='text-blue-600'>
                {formatCurrency(amount)}
              </strong>
            </div>
            <div className='flex justify-between'>
              <span>Chi tiêu hiện tại:</span>
              <strong>{formatCurrency(currentSpending)}</strong>
            </div>
            <div className='flex justify-between'>
              <span>Chênh lệch:</span>
              <strong
                className={
                  amount < currentSpending ? 'text-green-600' : 'text-red-600'
                }
              >
                {amount < currentSpending ? '-' : '+'}
                {formatCurrency(Math.abs(amount - currentSpending))}
              </strong>
            </div>
          </div>
          <div className='flex gap-2'>
            <Button
              variant='outline'
              className='flex-1'
              onClick={() => window.location.reload()}
            >
              Hủy
            </Button>
            <Button
              className='flex-1'
              onClick={() =>
                onAction({
                  type: 'TRIGGER_ACTION',
                  flowId,
                  payload: { actionName: 'confirmBudget' }
                })
              }
            >
              Xác nhận
            </Button>
          </div>
        </Card>
      )

    case 'completed':
      return (
        <Card className='p-4 bg-white/90 border-0 w-full max-w-sm space-y-3'>
          <div className='text-center'>
            <CheckCircle className='w-8 h-8 text-green-500 mx-auto mb-2' />
            <h4 className='font-semibold text-green-700'>
              ✅ Đã thiết lập ngân sách!
            </h4>
            <p className='text-sm text-gray-600'>
              Ngân sách {category} đã được cập nhật thành công.
            </p>
          </div>
          <div className='bg-green-50 p-3 rounded-lg text-sm text-center'>
            <p>
              <strong>Ngân sách mới:</strong> {formatCurrency(amount)}/tháng
            </p>
            <p className='text-xs text-gray-600 mt-1'>
              Chúng tôi sẽ nhắc nhở khi gần đạt ngân sách
            </p>
          </div>
          <div className='flex gap-2'>
            <Button
              variant='outline'
              className='flex-1'
              onClick={() => window.location.reload()}
            >
              Đặt ngân sách khác
            </Button>
            <Button className='flex-1' onClick={() => window.location.reload()}>
              Hoàn tất
            </Button>
          </div>
        </Card>
      )

    default:
      return <div className='p-2 text-xs'>Đang khởi tạo ngân sách...</div>
  }
}
