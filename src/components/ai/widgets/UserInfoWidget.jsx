import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, Mail, Phone, MapPin, Calendar, Edit } from 'lucide-react'
import PropTypes from 'prop-types'

export default function UserInfoWidget({ state = {}, onAction, flowId }) {
  const { userInfo = {}, action = 'showUserInfo' } = state

  console.log('👤 UserInfoWidget rendered:', {
    flowId,
    action,
    userInfo
  })

  const formatDate = (dateString) => {
    if (!dateString) return 'Chưa cập nhật'

    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
    } catch (error) {
      return dateString
    }
  }

  const handleEditInfo = () => {
    console.log('Edit user info clicked')

    onAction({
      type: 'TRIGGER_ACTION',
      flowId,
      payload: {
        actionName: 'editUserInfo',
        data: {
          userInfo: userInfo
        }
      }
    })
  }

  const handleUpdateInfo = (field) => {
    console.log(`Update ${field} clicked`)

    onAction({
      type: 'TRIGGER_ACTION',
      flowId,
      payload: {
        actionName: 'updateUserField',
        data: {
          field: field,
          currentValue: userInfo[field]
        }
      }
    })
  }

  if (!userInfo || Object.keys(userInfo).length === 0) {
    return (
      <Card className='p-4 bg-yellow-50 border border-yellow-200 w-full max-w-md'>
        <div className='text-center'>
          <User className='w-8 h-8 text-yellow-600 mx-auto mb-2' />
          <p className='text-yellow-700 font-medium'>Không có thông tin</p>
          <p className='text-xs text-yellow-600 mt-1'>
            Chưa có thông tin cá nhân để hiển thị
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className='p-4 bg-white/95 border-0 w-full max-w-md'>
      <div className='space-y-4'>
        <div className='flex items-center gap-2'>
          <User className='w-5 h-5 text-blue-500' />
          <h4 className='font-semibold text-gray-800'>Thông tin cá nhân</h4>
        </div>

        <div className='space-y-3'>
          {/* Họ tên */}
          {userInfo.full_name && (
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <User className='w-4 h-4 text-gray-500' />
                <div>
                  <p className='text-xs text-gray-500'>Họ và tên</p>
                  <p className='font-medium text-gray-800'>
                    {userInfo.full_name}
                  </p>
                </div>
              </div>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => handleUpdateInfo('full_name')}
              >
                <Edit className='w-3 h-3' />
              </Button>
            </div>
          )}

          {/* Email */}
          {userInfo.email && (
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <Mail className='w-4 h-4 text-gray-500' />
                <div>
                  <p className='text-xs text-gray-500'>Email</p>
                  <p className='font-medium text-gray-800'>{userInfo.email}</p>
                </div>
              </div>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => handleUpdateInfo('email')}
              >
                <Edit className='w-3 h-3' />
              </Button>
            </div>
          )}

          {/* Số điện thoại */}
          {userInfo.phone && (
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <Phone className='w-4 h-4 text-gray-500' />
                <div>
                  <p className='text-xs text-gray-500'>Số điện thoại</p>
                  <p className='font-medium text-gray-800'>{userInfo.phone}</p>
                </div>
              </div>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => handleUpdateInfo('phone')}
              >
                <Edit className='w-3 h-3' />
              </Button>
            </div>
          )}

          {/* Ngày sinh */}
          {userInfo.date_of_birth && (
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <Calendar className='w-4 h-4 text-gray-500' />
                <div>
                  <p className='text-xs text-gray-500'>Ngày sinh</p>
                  <p className='font-medium text-gray-800'>
                    {formatDate(userInfo.date_of_birth)}
                  </p>
                </div>
              </div>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => handleUpdateInfo('date_of_birth')}
              >
                <Edit className='w-3 h-3' />
              </Button>
            </div>
          )}

          {/* Địa chỉ */}
          {userInfo.address && (
            <div className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
              <div className='flex items-center gap-3'>
                <MapPin className='w-4 h-4 text-gray-500' />
                <div>
                  <p className='text-xs text-gray-500'>Địa chỉ</p>
                  <p className='font-medium text-gray-800 text-sm'>
                    {userInfo.address}
                  </p>
                </div>
              </div>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => handleUpdateInfo('address')}
              >
                <Edit className='w-3 h-3' />
              </Button>
            </div>
          )}
        </div>

        <div className='pt-2'>
          <Button
            onClick={handleEditInfo}
            className='w-full bg-blue-500 hover:bg-blue-600'
          >
            <Edit className='w-4 h-4 mr-2' />
            Chỉnh sửa thông tin
          </Button>
        </div>

        <div className='text-xs text-gray-500 text-center mt-3'>
          💡 Nhấn vào biểu tượng chỉnh sửa để cập nhật thông tin
        </div>
      </div>
    </Card>
  )
}

UserInfoWidget.propTypes = {
  state: PropTypes.shape({
    userInfo: PropTypes.shape({
      full_name: PropTypes.string,
      email: PropTypes.string,
      phone: PropTypes.string,
      date_of_birth: PropTypes.string,
      address: PropTypes.string
    }),
    action: PropTypes.string
  }),
  onAction: PropTypes.func.isRequired,
  flowId: PropTypes.string.isRequired
}
