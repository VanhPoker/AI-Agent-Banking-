import React, { useRef, useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import { Card } from '@/components/ui/card'

export default function EkycCameraWidget({ onDone }) {
  const webcamRef = useRef(null)
  const [countdown, setCountdown] = useState(3)
  const [captured, setCaptured] = useState(false)
  const [image, setImage] = useState(null)

  useEffect(() => {
    if (captured) return
    if (countdown === 0) {
      // Chụp ảnh và gửi kết quả
      const img = webcamRef.current.getScreenshot()
      setImage(img)
      setCaptured(true)
      setTimeout(() => {
        if (onDone) onDone({ selfie: img })
      }, 500)
      return
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown, captured, onDone])

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md text-center'>
      <div className='flex flex-col items-center'>
        <div className='mb-3 w-full'>
          {!captured ? (
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat='image/jpeg'
              className='w-full rounded-lg'
            />
          ) : (
            image && (
              <img
                src={image}
                alt='EKYC selfie'
                className='w-full rounded-lg'
              />
            )
          )}
        </div>
        {!captured ? (
          <>
            <div className='text-gray-700 font-medium mb-1'>
              Vui lòng nhìn vào camera để xác thực khuôn mặt
            </div>
            <div className='text-xs text-gray-500 mb-2'>
              Hệ thống sẽ tự động chụp ảnh sau {countdown} giây...
            </div>
          </>
        ) : (
          <div className='text-green-600 font-semibold mb-2'>
            Đã chụp ảnh xác thực thành công!
          </div>
        )}
      </div>
    </Card>
  )
}
