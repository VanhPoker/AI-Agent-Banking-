import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { QrCode, Scan, Upload, Download } from 'lucide-react'

export default function QRPay() {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [qrCode, setQrCode] = useState('')

  const generateQR = () => {
    // Generate QR code logic
    setQrCode(
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PVCOMBANK_PAY_' +
        amount
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50'>
      <div className='px-6 py-8 max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>QR Pay</h1>
          <p className='text-gray-600'>Thanh toán nhanh chóng bằng mã QR</p>
        </div>

        <Tabs defaultValue='generate' className='space-y-6'>
          <TabsList className='grid w-full grid-cols-2'>
            <TabsTrigger value='generate'>Tạo mã QR</TabsTrigger>
            <TabsTrigger value='scan'>Quét mã QR</TabsTrigger>
          </TabsList>

          <TabsContent value='generate'>
            <Card className='p-6 shadow-luxury border-0'>
              <div className='space-y-6'>
                <div>
                  <Label htmlFor='amount'>Số tiền (VND)</Label>
                  <Input
                    id='amount'
                    type='number'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder='Nhập số tiền'
                  />
                </div>

                <div>
                  <Label htmlFor='note'>Nội dung thanh toán</Label>
                  <Input
                    id='note'
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder='Nhập nội dung (không bắt buộc)'
                  />
                </div>

                <Button
                  onClick={generateQR}
                  className='w-full gold-gradient text-white'
                >
                  <QrCode className='w-4 h-4 mr-2' />
                  Tạo mã QR
                </Button>

                {qrCode && (
                  <div className='text-center space-y-4'>
                    <div className='bg-white p-6 rounded-lg inline-block shadow-lg'>
                      <img
                        src={qrCode}
                        alt='QR Code'
                        className='w-48 h-48 mx-auto'
                      />
                    </div>
                    <div className='space-y-2'>
                      <p className='text-sm text-gray-600'>
                        Số tiền:{' '}
                        <span className='font-semibold'>
                          {parseInt(amount).toLocaleString('vi-VN')} VND
                        </span>
                      </p>
                      {note && (
                        <p className='text-sm text-gray-600'>
                          Nội dung:{' '}
                          <span className='font-semibold'>{note}</span>
                        </p>
                      )}
                    </div>
                    <Button variant='outline' className='mr-2'>
                      <Download className='w-4 h-4 mr-2' />
                      Tải về
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value='scan'>
            <Card className='p-6 shadow-luxury border-0'>
              <div className='text-center space-y-6'>
                <div className='w-64 h-64 bg-gray-100 rounded-lg mx-auto flex items-center justify-center'>
                  <div className='text-gray-400'>
                    <Scan className='w-16 h-16 mx-auto mb-4' />
                    <p>Camera sẽ hiển thị ở đây</p>
                  </div>
                </div>

                <div className='space-y-4'>
                  <Button className='w-full gold-gradient text-white'>
                    <Scan className='w-4 h-4 mr-2' />
                    Bật camera quét QR
                  </Button>

                  <div className='text-gray-500'>hoặc</div>

                  <Button variant='outline' className='w-full'>
                    <Upload className='w-4 h-4 mr-2' />
                    Tải ảnh QR từ thư viện
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
