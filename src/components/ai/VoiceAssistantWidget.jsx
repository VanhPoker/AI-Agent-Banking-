
import React, { useState, useRef, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import LiveKitVoiceRoom from './LiveKitVoiceRoom'
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react'

const VoiceAssistantWidget = ({ onWidgetData }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const roomRef = useRef(null)

  const handleConnect = () => {
    setIsConnected(true)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
  }

  const handleMute = () => {
    setIsMuted(!isMuted)
    if (roomRef.current) {
      roomRef.current.toggleMute()
    }
  }

  return (
    <Card className='p-4 w-full max-w-md mx-auto'>
      <div className='space-y-4'>
        <div className='text-center'>
          <h3 className='text-lg font-semibold mb-2'>Trợ lý AI bằng giọng nói</h3>
          <p className='text-sm text-gray-600'>
            {isConnected ? 'Đang kết nối...' : 'Nhấn để bắt đầu trò chuyện'}
          </p>
        </div>

        <div className='flex justify-center space-x-2'>
          {!isConnected ? (
            <Button
              onClick={handleConnect}
              className='bg-green-500 hover:bg-green-600'
            >
              <Phone className='w-4 h-4 mr-2' />
              Kết nối
            </Button>
          ) : (
            <>
              <Button
                onClick={handleMute}
                variant={isMuted ? 'destructive' : 'outline'}
              >
                {isMuted ? (
                  <MicOff className='w-4 h-4' />
                ) : (
                  <Mic className='w-4 h-4' />
                )}
              </Button>
              <Button onClick={handleDisconnect} variant='destructive'>
                <PhoneOff className='w-4 h-4 mr-2' />
                Ngắt kết nối
              </Button>
            </>
          )}
        </div>

        {isConnected && (
          <LiveKitVoiceRoom
            ref={roomRef}
            onDisconnect={handleDisconnect}
            onWidgetData={onWidgetData}
          />
        )}
      </div>
    </Card>
  )
}

export default VoiceAssistantWidget
