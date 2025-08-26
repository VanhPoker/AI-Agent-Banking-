
import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, AlertTriangle, Clock } from 'lucide-react'

interface SecurityWidgetComponentProps {
  state: any
  onAction: (action: any) => void
  flowId: string
  onSetInputMessage?: (message: string) => void
}

export default function SecurityWidgetComponent({ 
  state, 
  onAction, 
  flowId, 
  onSetInputMessage 
}: SecurityWidgetComponentProps) {
  const { alerts = [], step = 'overview' } = state

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200'
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'low': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getSeverityIcon = (type: string) => {
    switch (type) {
      case 'login': return <Shield className='w-4 h-4' />
      case 'transaction': return <AlertTriangle className='w-4 h-4' />
      default: return <Clock className='w-4 h-4' />
    }
  }

  return (
    <Card className='p-4 bg-white/90 border-0 w-full max-w-md space-y-3'>
      <div className='flex items-center gap-3 mb-3'>
        <Shield className='w-6 h-6 text-red-600' />
        <h4 className='font-semibold text-gray-800'>🔐 Cảnh báo bảo mật</h4>
      </div>

      <div className='space-y-3'>
        {alerts.map((alert: any, index: number) => (
          <div
            key={alert.id || index}
            className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
          >
            <div className='flex items-start gap-2'>
              {getSeverityIcon(alert.type)}
              <div className='flex-1'>
                <p className='text-sm font-medium'>{alert.description}</p>
                <p className='text-xs opacity-75 mt-1'>{alert.time}</p>
              </div>
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className='text-center py-4 text-gray-500'>
            <Shield className='w-8 h-8 mx-auto mb-2 text-green-500' />
            <p className='text-sm'>Không có cảnh báo bảo mật nào</p>
          </div>
        )}
      </div>

      <div className='flex gap-2 mt-4'>
        <Button
          size='sm'
          variant='outline'
          className='flex-1'
          onClick={() => onSetInputMessage?.('Thiết lập bảo mật hai lớp')}
        >
          Cài đặt bảo mật
        </Button>
        <Button
          size='sm'
          className='flex-1'
          onClick={() => onSetInputMessage?.('Xem lịch sử đăng nhập')}
        >
          Lịch sử đăng nhập
        </Button>
      </div>
    </Card>
  )
}
