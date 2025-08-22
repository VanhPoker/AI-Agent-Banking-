import React, { useEffect } from 'react'
import { Card } from '@/components/ui/card'

export default function EkycCameraWidget({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone()
    }, 5000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md text-center'>
      <div className='flex flex-col items-center'>
        <div className='w-24 h-24 rounded-full bg-gray-200 animate-pulse mb-3 flex items-center justify-center'>
          <span role='img' aria-label='camera' className='text-4xl'>
            📷
          </span>
        </div>
        <div className='text-gray-700 font-medium mb-1'>
          Đang quay khuôn mặt...
        </div>
        <div className='text-xs text-gray-500'>Vui lòng nhìn vào camera</div>
      </div>
    </Card>
  )
}
