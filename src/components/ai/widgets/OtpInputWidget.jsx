import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function OtpInputWidget({ state = {}, onSubmit }) {
  const [otp, setOtp] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    setSubmitting(true)
    onSubmit(otp)
    // Sau khi xác nhận, chờ 2s rồi gọi removeSelf nếu có
    setTimeout(() => {
      if (state.removeSelf) state.removeSelf()
    }, 2000)
    setSubmitting(false)
  }

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <h4 className='font-semibold text-gray-800 mb-3'>Nhập mã OTP</h4>
      <input
        type='text'
        maxLength={6}
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className='border rounded px-2 py-1 w-full mb-3'
        placeholder='Nhập mã OTP'
        disabled={submitting}
      />
      <Button
        onClick={handleSubmit}
        disabled={!otp || submitting}
        className='w-full'
      >
        Xác nhận
      </Button>
    </Card>
  )
}
