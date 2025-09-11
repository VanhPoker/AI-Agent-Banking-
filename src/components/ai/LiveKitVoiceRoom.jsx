import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { supabase } from '@/integrations/supabase/client'
import OtpInputWidget from './widgets/OtpInputWidget'
import EkycCameraWidget from './widgets/EkycCameraWidget'
import { Switch } from '@/components/ui/switch' // Thêm dòng này nếu dùng shadcn/ui
// import { RpcError, RpcInvocationData } from 'livekit-client'
import { useTrackVolume } from '@livekit/components-react'

import {
  AudioTrack,
  BarVisualizer,
  LiveKitRoom,
  useChat,
  useLocalParticipant,
  useParticipants,
  useRoomContext,
  useVoiceAssistant,
  useTracks
} from '@livekit/components-react'
import { Track } from 'livekit-client'

import { RoomEvent } from 'livekit-client'
import { Mic } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { TranscriptionTile } from './TranscriptionTile'

export default function LiveKitVoiceRoom({
  onConnectionChange,
  onMessageReceived,
  sendMessageRef,
  handleSendMessage,
  addMessage,
  onTranscriptReceived,
  onVoiceStateChange
}) {
  const [token, setToken] = useState(null)
  const [wsUrl, setWsUrl] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)
  const messageCallbackRef = useRef(onMessageReceived)
  const internalSendMessageRef = useRef(null)
  const [roomSession, setRoomSession] = useState(null)
  const { user } = useAuth()
  // hoặc lấy đúng track bạn cần
  // Tự động kết nối khi component mount và user có sẵn
  useEffect(() => {
    if (user) {
      generateToken()
    }
  }, [user])

  // Expose send message function to the parent component
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = (message) => {
        if (internalSendMessageRef.current) {
          internalSendMessageRef.current(message)
          return true
        }
        return false
      }
    }
  }, [sendMessageRef])

  // Tạo một room ID mới mỗi khi kết nối
  const generateUniqueRoomName = () => {
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 10)
    // SỬA: Include user_id in room name để có thể track
    const userId = user?.id ? user.id.substring(0, 8) : 'anonymous'
    return `ai-assistant-room-${userId}-${timestamp}-${randomString}`
  }

  const generateToken = async () => {
    try {
      setIsConnecting(true)
      setError(null)

      // Kiểm tra user trước khi tạo token
      if (!user) {
        throw new Error('User not authenticated')
      }

      // Tạo tên phòng mới mỗi lần kết nối
      const roomName = generateUniqueRoomName()
      const participantName = `user_${Math.random().toString(36).substr(2, 9)}`

      // THÊM: Chuẩn bị metadata bổ sung
      const additionalMetadata = {
        user_email: user.email,
        user_created_at: user.created_at,
        session_type: 'ai_chat',
        device_info: {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          language: navigator.language
        }
      }

      // Lưu thông tin phiên kết nối để theo dõi
      setRoomSession({
        roomName,
        participantName,
        connectedAt: new Date(),
        userId: user?.id
      })

      console.log('🚀 Generating token with user metadata:', {
        roomName,
        participantName,
        user_id: user.id,
        user_email: user.email
      })

      // SỬA: Gửi user_id và metadata trong request
      const { data, error } = await supabase.functions.invoke('livekit-token', {
        body: {
          roomName,
          participantName,
          user_id: user?.id,
          metadata: {
            user_id: user?.id,
            user_email: user.email,
            user_created_at: user.created_at,
            session_type: 'ai_chat',
            device_info: {
              userAgent: navigator.userAgent,
              platform: navigator.platform,
              language: navigator.language
            }
          }
        }
      })

      if (error) throw error

      console.log('✅ Token generated successfully with metadata:', {
        user_id: data.user_id,
        participantName: data.participantName,
        metadata: data.metadata
      })

      setToken(data.token)
      setWsUrl(data.wsUrl)
    } catch (err) {
      console.error('Error generating token:', err)
      setError('Không thể kết nối voice chat: ' + err.message)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleDisconnect = () => {
    // Khi disconnect, xóa hoàn toàn token và thông tin phòng
    setToken(null)
    setWsUrl(null)
    setRoomSession(null)
    onConnectionChange?.(false)
  }

  // SỬA: Hiển thị thông tin user khi chưa có token
  if (!token) {
    if (error) {
      return (
        <div className='p-4 bg-red-50 border border-red-200 rounded-lg mb-4'>
          <p className='text-sm font-medium text-red-700'>
            Lỗi kết nối Voice Chat
          </p>
          <p className='text-xs text-red-600 mt-1'>{error}</p>
          <Button
            onClick={generateToken}
            className='mt-2 w-full bg-red-500 hover:bg-red-600 text-white'
            disabled={isConnecting || !user}
          >
            Thử lại kết nối
          </Button>
        </div>
      )
    }

    if (!user) {
      return (
        <div className='p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4'>
          <p className='text-sm font-medium text-yellow-700'>Chưa đăng nhập</p>
          <p className='text-xs text-yellow-600 mt-1'>
            Vui lòng đăng nhập để sử dụng voice chat
          </p>
        </div>
      )
    }

    return (
      <div className='p-4 bg-white/90 rounded-lg border border-gray-200 mb-4 flex items-center justify-center gap-3'>
        <div className='w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin'></div>
        <span className='text-sm font-medium text-gray-700'>
          Đang kết nối voice chat cho {user.email}...
        </span>
      </div>
    )
  }

  return (
    <div className='mb-4'>
      <LiveKitRoom
        token={token}
        serverUrl={wsUrl}
        connect={true}
        audio={true}
        video={false}
        onConnected={() => onConnectionChange?.(true)}
        onDisconnected={handleDisconnect}
        style={{ height: 'auto' }}
      >
        <AgentTranscriptionTile onAgentTranscript={onTranscriptReceived} />
        <VoiceAssistantWidget
          onDisconnect={handleDisconnect}
          onMessageReceived={messageCallbackRef.current}
          sendMessageRef={internalSendMessageRef}
          externalSendMessage={handleSendMessage}
          roomSession={roomSession}
          addMessage={addMessage}
          onTranscriptReceived={onTranscriptReceived}
          onVoiceStateChange={onVoiceStateChange}
        />
      </LiveKitRoom>
    </div>
  )
}

function VoiceAssistantWidget({
  onDisconnect,
  onMessageReceived,
  sendMessageRef,
  externalSendMessage,
  roomSession,
  addMessage,
  onTranscriptReceived,
  onVoiceStateChange
}) {
  const { state, audioTrack } = useVoiceAssistant()
  const [showOtpWidget, setShowOtpWidget] = useState(false)
  const [otpResolve, setOtpResolve] = useState(null)
  const [showEkycWidget, setShowEkycWidget] = useState(false)
  const [ekycResolve, setEkycResolve] = useState(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isDeafened, setIsDeafened] = useState(false)
  const pendingTransactions = useRef(new Map())
  const room = useRoomContext()
  const { localParticipant } = useLocalParticipant()
  const participants = useParticipants()
  const { send } = useChat()
  const messageCallbackRef = useRef(onMessageReceived)
  // Thêm state mới để theo dõi audio level
  const [audioLevel, setAudioLevel] = useState(0)
  const [isAudioActive, setIsAudioActive] = useState(false)
  // Track audio level với useTrackVolume
  const volume = useTrackVolume(audioTrack, {
    fftSize: 32,
    smoothingTimeConstant: 0.8
  })
  useEffect(() => {
    onVoiceStateChange && onVoiceStateChange(state)
  }, [state, onVoiceStateChange])

  useEffect(() => {
    messageCallbackRef.current = onMessageReceived
  }, [onMessageReceived])
  useEffect(() => {
    if (localParticipant) {
      localParticipant.registerRpcMethod('getEkycCode', async (data) => {
        let params = null
        try {
          params = JSON.parse(data.payload)
          console.log('params rpc :', params)
          if (params.mode === 'otp') {
            // Phát event cho AIChat
            return await new Promise((resolve) => {
              window.dispatchEvent(
                new CustomEvent('livekit-show-otp-widget', {
                  detail: { resolve }
                })
              )
            })
          } else if (params.mode === 'ekyc') {
            // Phát event cho AIChat
            return await new Promise((resolve) => {
              window.dispatchEvent(
                new CustomEvent('livekit-show-ekyc-widget', {
                  detail: { resolve }
                })
              )
            })
          } else {
            return JSON.stringify({
              ekycCode: 'EKYC-123456',
              mode: params.mode
            })
          }
        } catch (error) {
          console.error('Lỗi khi xử lý yêu cầu getEkycCode:', error)
        }
      })
    }
  }, [localParticipant])
  const handleOtpSubmit = (otp) => {
    setShowOtpWidget(false)
    if (otpResolve) {
      otpResolve(JSON.stringify({ otp }))
      setOtpResolve(null)
    }
  }
  // Hàm gọi khi widget quay khuôn mặt xong
  const handleEkycDone = () => {
    setShowEkycWidget(false)
    if (ekycResolve) {
      ekycResolve(JSON.stringify({ ekycResult: 'ekyc thành công' }))
      setEkycResolve(null)
    }
  }

  // Hiển thị thông tin phòng với user metadata
  useEffect(() => {
    if (roomSession) {
      console.log(`Connected to room: ${roomSession.roomName}`)
      console.log(`Participant name: ${roomSession.participantName}`)
      console.log(`User ID: ${roomSession.user_id}`)
      console.log(`Connected at: ${roomSession.connectedAt}`)
      console.log(`Metadata:`, roomSession.metadata)
    }
  }, [roomSession])

  // THÊM: Log participant metadata khi connected
  useEffect(() => {
    if (localParticipant && roomSession) {
      console.log('🔍 Local participant metadata:', {
        identity: localParticipant.identity,
        name: localParticipant.name,
        metadata: localParticipant.metadata,
        user_id: roomSession.user_id
      })
    }
  }, [localParticipant, roomSession])

  // Thêm hàm kiểm tra kết nối bot
  const checkBotConnection = () => {
    // Kiểm tra danh sách participants
    const remoteParticipants = participants.filter(
      (p) =>
        p.identity !== localParticipant?.identity &&
        (p.identity.startsWith('agent') ||
          p.identity.startsWith('bot') ||
          p.identity.toLowerCase().includes('assistant'))
    )

    if (remoteParticipants.length > 0) {
      console.log(
        'Bot đã kết nối:',
        remoteParticipants.map((p) => p.identity)
      )
    } else {
      console.log('Chưa phát hiện bot trong phòng. Đang chờ kết nối...')
    }
  }

  // Check if bot participant exists
  const botExists = participants.some(
    (p) =>
      p.identity === 'bot_ai' ||
      p.identity.startsWith('agent') ||
      p.identity.toLowerCase().includes('bot') ||
      p.identity.toLowerCase().includes('assistant')
  )

  // Đăng ký hàm gửi tin nhắn thông qua Chat API
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = (message) => {
        if (send) {
          try {
            const msg =
              typeof message === 'object' ? JSON.stringify(message) : message
            send(msg)
            console.log('Message sent via LiveKit Chat API:', msg)
            return true
          } catch (error) {
            console.error('Error sending message via Chat API:', error)
            return false
          }
        }
        return false
      }
    }
  }, [sendMessageRef, send])

  window.myLiveKitRoom = room

  // Xử lý chat message thông thường
  useEffect(() => {
    if (!room) return

    const handleChatMessage = (message) => {
      console.log('LiveKit Chat Message received:', message)

      // Gửi lên AIChat thông qua callback
      if (
        onMessageReceived &&
        message.from?.identity !== localParticipant.identity
      ) {
        onMessageReceived({
          content: message.content,
          sender: 'ai',
          timestamp: new Date()
        })
      }
    }

    room.on(RoomEvent.ChatMessage, handleChatMessage)

    return () => {
      room.off(RoomEvent.ChatMessage, handleChatMessage)
    }
  }, [room, localParticipant, onMessageReceived])

  // Xử lý sự kiện banking-transaction-confirmed
  useEffect(() => {
    const handleTransactionConfirm = (event) => {
      const detail = event.detail
      console.log('Banking transaction confirmed:', detail)

      if (send) {
        // Gửi toàn bộ thông tin giao dịch sang LiveKit
        send(JSON.stringify(detail))
        console.log('Sent transaction detail via useChat:', detail)
      }
    }

    window.addEventListener(
      'banking-transaction-confirmed',
      handleTransactionConfirm
    )

    return () => {
      window.removeEventListener(
        'banking-transaction-confirmed',
        handleTransactionConfirm
      )
    }
  }, [send])

  // Xử lý sự kiện khi người dùng chọn tài khoản từ danh sách
  useEffect(() => {
    const handleAccountSelection = (event) => {
      const selectedAccount = event.detail
      if (selectedAccount && send) {
        // Gửi đúng message sang LiveKit
        send(
          selectedAccount.message ||
            `Chuyển cho stk ${selectedAccount.receiver_account_number}`
        )
      }
    }
    window.addEventListener('livekit-account-selected', handleAccountSelection)
    return () => {
      window.removeEventListener(
        'livekit-account-selected',
        handleAccountSelection
      )
    }
  }, [send])
  useEffect(() => {
    const handleBlockedAccountUnlock = (event) => {
      const selectedAccount = event.detail
      if (selectedAccount && send) {
        // Gửi thông tin tài khoản cần mở khóa về backend
        send(`Mở khóa tài khoản ${selectedAccount.account_number}`)
      }
    }
    window.addEventListener(
      'livekit-blocked-account-unlock',
      handleBlockedAccountUnlock
    )
    return () => {
      window.removeEventListener(
        'livekit-blocked-account-unlock',
        handleBlockedAccountUnlock
      )
    }
  }, [send])
  // Đăng ký TextStreamHandler để nhận metadata-topic
  useEffect(() => {
    const handleAccountChoicesSelected = (event) => {
      const selectedAccount = event.detail
      if (selectedAccount && send) {
        // Gửi thông tin tài khoản đã chọn về backend
        send(`Chọn tài khoản ${selectedAccount.account_number} để khóa `)
      }
    }
    window.addEventListener(
      'livekit-account-choices-selected',
      handleAccountChoicesSelected
    )
    return () => {
      window.removeEventListener(
        'livekit-account-choices-selected',
        handleAccountChoicesSelected
      )
    }
  }, [send])
  useEffect(() => {
    if (!room) return

    const registerHandler = () => {
      console.log('Đang đăng ký text stream handler cho metadata-topic')

      try {
        // Đăng ký handler cho metadata-topic
        room.registerTextStreamHandler(
          'metadata-topic',
          async (reader, participantInfo) => {
            const info = reader.info

            console.log(
              `Nhận được metadata stream từ ${participantInfo.identity}\n` +
                `  Topic: ${info.topic}\n` +
                `  Timestamp: ${info.timestamp}\n` +
                `  ID: ${info.id}\n` +
                `  Size: ${info.size || 'không xác định'}`
            )

            try {
              // Đọc toàn bộ nội dung stream
              const text = await reader.readAll()
              console.log(`Nội dung metadata nhận được: ${text}`)

              // Parse JSON metadata
              const metadata = JSON.parse(text)

              // Xác nhận nhận metadata thành công
              console.log('Đã parse metadata thành công:', metadata)

              // Xử lý metadata dựa vào method_name
              switch (metadata.method_name) {
                case 'initTransaction':
                  // Xử lý initTransaction - phát sự kiện để hiện widget (không qua RPC)
                  if (metadata.data) {
                    const {
                      receiver,
                      amount,
                      description,
                      transaction_id,
                      receiver_account_number,
                      bank_name,
                      // THÊM: Lấy thông tin tài khoản nguồn
                      source_account_type,
                      sender_account_number,
                      sender_name
                    } = metadata.data

                    if (!transaction_id) {
                      console.error(
                        'initTransaction missing transaction_id from backend'
                      )
                      return
                    }

                    console.log(
                      `Received initTransaction with transaction_id: ${transaction_id}`,
                      metadata.data
                    )

                    // THÊM: Lưu cả thông tin sender và receiver
                    pendingTransactions.current.set(transaction_id, {
                      data: {
                        // Receiver info
                        receiver: receiver || 'Người nhận không xác định',
                        amount: amount || 0,
                        description: description || '',
                        timestamp: new Date().toISOString(),
                        transaction_id: transaction_id,
                        accountNumber: receiver_account_number,
                        bankName: bank_name || 'PVcomBank',
                        // THÊM: Sender info
                        senderAccountNumber: sender_account_number,
                        senderName: sender_name,
                        sourceAccountType: source_account_type
                      },
                      createdAt: new Date()
                    })

                    console.log(
                      `Created transaction with backend ID: ${transaction_id}`,
                      metadata.data
                    )

                    // SỬA: Truyền cả sender info vào event
                    window.dispatchEvent(
                      new CustomEvent('livekit-rpc-transaction', {
                        detail: {
                          action: 'getBankingTransaction',
                          params: {
                            // Receiver info
                            receiver: receiver || 'Người nhận không xác định',
                            amount: amount || 0,
                            description: description || '',
                            accountNumber: receiver_account_number
                              ? receiver_account_number
                              : '(Không có số tài khoản)',
                            bankName: bank_name || 'PVcomBank',
                            // THÊM: Sender info
                            senderAccountNumber: sender_account_number,
                            senderName: sender_name,
                            sourceAccountType: source_account_type
                          },
                          transactionId: transaction_id
                        }
                      })
                    )
                  }
                  break

                case 'doneTransaction':
                  console.log(
                    '🎯 RECEIVED DONETRANSACTION METADATA:',
                    metadata.data
                  )

                  // Xử lý cho doneTransaction - thông báo giao dịch hoàn thành
                  if (metadata.data) {
                    const {
                      receiver,
                      receiver_account_number,
                      amount,
                      description,
                      transaction_id // Backend gửi transaction_id
                    } = metadata.data

                    console.log('📊 doneTransaction data:', {
                      receiver,
                      receiver_account_number,
                      amount,
                      description,
                      transaction_id
                    })

                    console.log(
                      '📋 Current pending transactions:',
                      Array.from(pendingTransactions.current.keys())
                    )

                    // SỬA: Đơn giản hóa - chỉ tìm theo transaction_id trực tiếp
                    if (!transaction_id) {
                      console.error(
                        '❌ doneTransaction missing transaction_id from backend'
                      )
                      return
                    }

                    // Tìm transaction theo transaction_id trực tiếp
                    const matchedTransaction =
                      pendingTransactions.current.get(transaction_id)

                    if (matchedTransaction) {
                      console.log(
                        `🎉 FOUND MATCHING TRANSACTION: ${transaction_id}`
                      )

                      // Cập nhật thông tin giao dịch
                      matchedTransaction.data = {
                        ...matchedTransaction.data,
                        receiver_account_number:
                          receiver_account_number ||
                          matchedTransaction.data.receiver_account_number,
                        completed: true,
                        completedAt: new Date().toISOString()
                      }

                      // Phát sự kiện để AIChat cập nhật widget
                      console.log(
                        `🚀 DISPATCHING livekit-transaction-completed for ${transaction_id}`
                      )
                      window.dispatchEvent(
                        new CustomEvent('livekit-transaction-completed', {
                          detail: {
                            transactionId: transaction_id, // Sử dụng transaction_id từ backend
                            status: 'completed',
                            data: matchedTransaction.data
                          }
                        })
                      )

                      console.log(
                        `✅ Dispatched livekit-transaction-completed event for ${transaction_id}`
                      )

                      // Xóa transaction khỏi pending list
                      pendingTransactions.current.delete(transaction_id)
                    } else {
                      console.error(
                        '❌ KHÔNG TÌM THẤY TRANSACTION cho doneTransaction:',
                        {
                          receivedTransactionId: transaction_id,
                          receivedData: metadata.data,
                          pendingTransactions: Array.from(
                            pendingTransactions.current.keys()
                          )
                        }
                      )
                    }
                  }
                  break

                case 'destinationChoiceTransaction':
                  // Xử lý cho destinationChoiceTransaction - hiển thị danh sách tài khoản
                  if (
                    Array.isArray(metadata.data) &&
                    metadata.data.length > 0
                  ) {
                    console.log(
                      'Nhận được danh sách lựa chọn tài khoản:',
                      metadata.data
                    )

                    // Phát sự kiện để hiển thị widget tài khoản lựa chọn trong chat
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-account-choice', {
                        detail: {
                          accounts: metadata.data,
                          action: 'destinationChoiceTransaction'
                        }
                      })
                    )

                    console.log(
                      'Đã phát sự kiện livekit-show-account-choice với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'destinationChoiceTransaction: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị tất cả tài khoản
                case 'showAllAccount':
                  if (
                    Array.isArray(metadata.data) &&
                    metadata.data.length > 0
                  ) {
                    console.log(
                      'Nhận được danh sách tất cả tài khoản:',
                      metadata.data
                    )

                    // Phát sự kiện để hiển thị widget tài khoản
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-accounts', {
                        detail: {
                          accounts: metadata.data,
                          action: 'showAll'
                        }
                      })
                    )

                    console.log(
                      'Đã phát sự kiện livekit-show-accounts với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'showAllAccount: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị thông tin cá nhân
                case 'showUserInfo':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được thông tin người dùng:',
                      metadata.data
                    )

                    // Phát sự kiện để hiển thị widget thông tin cá nhân
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-user-info', {
                        detail: {
                          userInfo: metadata.data,
                          action: 'showUserInfo'
                        }
                      })
                    )

                    console.log(
                      'Đã phát sự kiện livekit-show-user-info với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'showUserInfo: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị tài khoản cụ thể
                case 'showAccount':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được thông tin tài khoản cụ thể:',
                      metadata.data
                    )

                    // Phát sự kiện để hiển thị widget tài khoản cụ thể
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-account-detail', {
                        detail: {
                          account: metadata.data,
                          action: 'showAccount'
                        }
                      })
                    )

                    console.log(
                      'Đã phát sự kiện livekit-show-account-detail với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'showAccount: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị lịch sử giao dịch
                case 'transactionHistory':
                  if (
                    Array.isArray(metadata.data) &&
                    metadata.data.length > 0
                  ) {
                    console.log('Nhận được lịch sử giao dịch:', metadata.data)

                    window.dispatchEvent(
                      new CustomEvent('livekit-show-transaction-history', {
                        detail: {
                          transactions: metadata.data,
                          action: 'showTransactionHistory'
                        }
                      })
                    )
                    console.log(
                      'Đã phát sự kiện livekit-show-transaction-history với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'transactionHistory: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị hóa đơn chưa thanh toán
                case 'showInvoiceList':
                  // SỬA: Kiểm tra metadata.data là object và có trường invoices là array
                  if (metadata.data && Array.isArray(metadata.data.invoices)) {
                    console.log(
                      'Nhận được danh sách hóa đơn:',
                      metadata.data.invoices
                    )

                    window.dispatchEvent(
                      new CustomEvent('livekit-show-invoice-list', {
                        detail: {
                          invoices: metadata.data.invoices,
                          paid: metadata.data.paid,
                          pending: metadata.data.pending,
                          overdue: metadata.data.overdue,
                          action: 'showInvoiceList'
                        }
                      })
                    )
                    console.log(
                      'Đã phát sự kiện livekit-show-invoice-list với data:',
                      metadata.data.invoices
                    )
                  } else {
                    console.error(
                      'showInvoiceList: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị hóa đơn chi tiết
                case 'showInvoice':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log('Nhận được hóa đơn chi tiết:', metadata.data)

                    window.dispatchEvent(
                      new CustomEvent('livekit-show-invoice', {
                        detail: {
                          invoice: metadata.data,
                          action: 'showInvoice'
                        }
                      })
                    )
                    console.log(
                      'Đã phát sự kiện livekit-show-invoice với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'showInvoice: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Hiển thị hóa đơn đã thanh toán
                case 'doneInvoiceTransaction':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được hóa đơn đã thanh toán:',
                      metadata.data
                    )

                    window.dispatchEvent(
                      new CustomEvent('livekit-show-paid-invoice', {
                        detail: {
                          invoice: metadata.data,
                          action: 'doneInvoiceTransaction'
                        }
                      })
                    )
                    console.log(
                      'Đã phát sự kiện livekit-show-paid-invoice với data:',
                      metadata.data
                    )
                  } else {
                    console.error(
                      'doneInvoiceTransaction: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                case 'accountChoices':
                  if (
                    Array.isArray(metadata.data) &&
                    metadata.data.length > 0
                  ) {
                    console.log(
                      'Nhận được danh sách accountChoices:',
                      metadata.data
                    )
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-account-choices', {
                        detail: {
                          accounts: metadata.data,
                          action: 'accountChoices'
                        }
                      })
                    )
                  } else {
                    console.error(
                      'accountChoices: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                case 'blockedAccountChoices':
                  if (
                    Array.isArray(metadata.data) &&
                    metadata.data.length > 0
                  ) {
                    console.log(
                      'Nhận được danh sách blockedAccountChoices:',
                      metadata.data
                    )
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-blocked-accounts', {
                        detail: {
                          accounts: metadata.data,
                          action: 'blockedAccountChoices'
                        }
                      })
                    )
                  } else {
                    console.error(
                      'blockedAccountChoices: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: So sánh hóa đơn
                case 'invoiceComparison':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được dữ liệu so sánh hóa đơn:',
                      metadata.data
                    )
                    window.dispatchEvent(
                      new CustomEvent('livekit-show-invoice-comparison', {
                        detail: {
                          comparison: metadata.data,
                          action: 'invoiceComparison'
                        }
                      })
                    )
                  } else {
                    console.error(
                      'invoiceComparison: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Xử lý trạng thái khóa tài khoản
                case 'accountBlockStatus':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được trạng thái khóa tài khoản:',
                      metadata.data
                    )
                    window.dispatchEvent(
                      new CustomEvent('livekit-account-block-status', {
                        detail: {
                          account_number: metadata.data.account_number,
                          status: metadata.data.status, // 'done' hoặc 'fail'
                          message: metadata.data.message
                        }
                      })
                    )
                  } else {
                    console.error(
                      'accountBlockStatus: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                // THÊM: Xử lý trạng thái mở khóa tài khoản
                case 'accountUnblockStatus':
                  if (metadata.data && typeof metadata.data === 'object') {
                    console.log(
                      'Nhận được trạng thái mở khóa tài khoản:',
                      metadata.data
                    )
                    window.dispatchEvent(
                      new CustomEvent('livekit-account-unblock-status', {
                        detail: {
                          account_number: metadata.data.account_number,
                          status: metadata.data.status, // 'done' hoặc 'fail'
                          message: metadata.data.message
                        }
                      })
                    )
                  } else {
                    console.error(
                      'accountUnblockStatus: Invalid data format',
                      metadata.data
                    )
                  }
                  break

                default:
                  console.log(
                    `Nhận được metadata với method_name không xử lý: ${metadata.method_name}`,
                    metadata
                  )
                  break
              }
            } catch (error) {
              console.error('Error processing metadata stream:', error)
            }
          }
        )

        console.log('Đăng ký handler thành công cho metadata-topic')

        // Gửi text stream thử nghiệm để kiểm tra handler có hoạt động không
        if (localParticipant) {
          setTimeout(() => {
            try {
              console.log('Đang gửi test stream để kiểm tra')
              const testData = JSON.stringify({ test: 'kiểm tra handler' })

              // Sử dụng sendText tương tự như send_text trong Python
              if (typeof localParticipant.sendText === 'function') {
                localParticipant
                  .sendText(testData, { topic: 'metadata-topic' })
                  .then(() => console.log('Gửi stream thử nghiệm thành công'))
                  .catch((err) =>
                    console.error('Lỗi khi gửi stream thử nghiệm:', err)
                  )
              }
              // Fallback cho phiên bản khác của API
              else if (typeof localParticipant.publishText === 'function') {
                localParticipant
                  .publishText(testData, { topic: 'metadata-topic' })
                  .then(() => console.log('Gửi stream thử nghiệm thành công'))
                  .catch((err) =>
                    console.error('Lỗi khi gửi stream thử nghiệm:', err)
                  )
              }
              // Fallback với publishData nếu không có sendText
              else if (typeof localParticipant.publishData === 'function') {
                const encoder = new TextEncoder()
                const data = encoder.encode(testData)
                localParticipant
                  .publishData(data, 'metadata-topic')
                  .then(() => console.log('Gửi stream thử nghiệm thành công'))
                  .catch((err) =>
                    console.error('Lỗi khi gửi stream thử nghiệm:', err)
                  )
              } else {
                console.error(
                  'Không tìm thấy phương thức tương thích để gửi dữ liệu'
                )

                // Log các phương thức có sẵn để debug
                console.log(
                  'Các phương thức có sẵn trên localParticipant:',
                  Object.getOwnPropertyNames(
                    Object.getPrototypeOf(localParticipant)
                  )
                )
              }
            } catch (err) {
              console.error('Không thể gửi test stream:', err)
            }
          }, 2000)
        }
      } catch (regError) {
        console.error('Lỗi khi đăng ký text stream handler:', regError)
      }
    }

    // Xử lý theo trạng thái phòng
    if (room.state === 'connected') {
      registerHandler()
    } else {
      const handleConnected = () => {
        console.log('Room đã kết nối, đăng ký handler')
        registerHandler()
        room.off(RoomEvent.Connected, handleConnected)
      }

      room.on(RoomEvent.Connected, handleConnected)
    }

    return () => {
      // Hủy đăng ký handler khi component unmount
      if (room) {
        try {
          room.unregisterTextStreamHandler('metadata-topic')
          console.log('Đã hủy đăng ký text stream handler')
        } catch (error) {
          console.error('Lỗi khi hủy đăng ký handler:', error)
        }
      }
    }
  }, [room, localParticipant, send])

  // Đăng ký handler cho lk-transcription
  useEffect(() => {
    if (!room) return

    const processedMessageIds = new Set()
    const processedContent = new Map() // THÊM: Track theo content + identity

    const registerTranscriptionHandler = () => {
      try {
        room.registerTextStreamHandler(
          'lk.transcription',
          async (reader, participantInfo) => {
            const identity = participantInfo.identity
            const text = await reader.readAll()
            const sender = identity.startsWith('user') ? 'user' : 'ai'

            // THÊM: Tạo content-based key để detect duplicate
            const contentKey = `${identity}-${text}`
            const now = Date.now()

            // KIỂM TRA: Duplicate theo content trong 2 giây
            if (processedContent.has(contentKey)) {
              const lastTime = processedContent.get(contentKey)
              if (now - lastTime < 2000) {
                // 2 seconds window
                console.log('⏭️ Skipping duplicate content:', contentKey)
                return
              }
            }

            // Cập nhật timestamp cho content
            processedContent.set(contentKey, now)

            // Tạo unique ID
            const messageId = `lk-transcript-${identity}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

            console.log(
              `[lk.transcription] ${identity}: ${text} (ID: ${messageId})`
            )

            // CHỈ add message khi transcript từ lk.transcription
            if (identity.startsWith('user') || identity.startsWith('agent')) {
              console.log('✅ Adding message from lk.transcription:', {
                sender,
                content: text,
                identity,
                messageId
              })

              // Đánh dấu đã xử lý
              processedMessageIds.add(messageId)

              // Cleanup old entries
              if (processedMessageIds.size > 100) {
                const idsArray = Array.from(processedMessageIds)
                processedMessageIds.clear()
                idsArray.slice(-50).forEach((id) => processedMessageIds.add(id))
              }

              // Cleanup old content entries (older than 10 seconds)
              for (const [key, timestamp] of processedContent.entries()) {
                if (now - timestamp > 10000) {
                  processedContent.delete(key)
                }
              }

              // THÊM message vào chat qua callback
              onTranscriptReceived &&
                onTranscriptReceived({
                  id: messageId,
                  content: text,
                  sender: sender,
                  type: 'text',
                  timestamp: new Date(),
                  isFinal: true,
                  source: 'lk.transcription'
                })
            }
          }
        )
      } catch (error) {
        console.error('Lỗi khi đăng ký handler lk-transcription:', error)
      }
    }

    // THÊM: Đảm bảo chỉ register một lần
    let isRegistered = false

    if (room.state === 'connected' && !isRegistered) {
      registerTranscriptionHandler()
      isRegistered = true
    } else {
      const handleConnected = () => {
        if (!isRegistered) {
          registerTranscriptionHandler()
          isRegistered = true
        }
        room.off(RoomEvent.Connected, handleConnected)
      }
      room.on(RoomEvent.Connected, handleConnected)
    }

    return () => {
      if (room && isRegistered) {
        try {
          room.unregisterTextStreamHandler('lk.transcription')
          console.log('Đã hủy đăng ký handler lk-transcription')
          isRegistered = false
        } catch (error) {
          console.error('Lỗi khi hủy đăng ký handler lk-transcription:', error)
        }
      }
    }
  }, [room]) // THÊM: Chỉ depend vào room, không depend vào onTranscriptReceived

  const handleToggle = () => {
    if (localParticipant) {
      localParticipant.setMicrophoneEnabled(isMuted)
      setIsMuted((prev) => !prev)
    }
    if (room) {
      room.setAudioEnabled(isDeafened)
      setIsDeafened((prev) => !prev)
    }
  }

  // Helper functions để lấy style theo state
  const getStateColor = (state) => {
    switch (state) {
      case 'listening':
        return 'text-blue-500 bg-blue-100/50'
      case 'thinking':
        return 'text-purple-500 bg-purple-100/50'
      case 'speaking':
        return 'text-green-500 bg-green-100/50'
      default:
        return 'text-gray-500 bg-gray-100/50'
    }
  }

  const getGlowEffect = (state) => {
    switch (state) {
      case 'listening':
        return isAudioActive
          ? 'shadow-[0_0_15px_rgba(59,130,246,0.5)]'
          : 'shadow-[0_0_5px_rgba(59,130,246,0.3)]'
      case 'thinking':
        return 'shadow-[0_0_10px_rgba(168,85,247,0.4)]'
      case 'speaking':
        return isAudioActive
          ? 'shadow-[0_0_15px_rgba(34,197,94,0.5)]'
          : 'shadow-[0_0_5px_rgba(34,197,94,0.3)]'
      default:
        return ''
    }
  }

  // ... existing code và other useEffect from your component

  return (
    <div
      className={`p-4 bg-white/90 rounded-lg border border-gray-200 transition-all duration-300 ${getGlowEffect(state)}`}
    >
      <div className='flex items-center justify-between mb-3'>
        <div className='flex items-center gap-3'>
          {/* Logo with animation */}
          <motion.div
            className='relative'
            animate={{
              rotate: state === 'thinking' ? [0, 10, -10, 0] : 0,
              scale: state === 'speaking' && isAudioActive ? [1, 1.05, 1] : 1
            }}
            transition={{
              duration: state === 'thinking' ? 1 : 0.5,
              repeat:
                state === 'thinking' || (state === 'speaking' && isAudioActive)
                  ? Infinity
                  : 0,
              repeatType: 'loop'
            }}
          >
            <img
              src='/logo/icon-pvcombank.png'
              alt='PVcomBank'
              className='h-6 w-6 object-contain mr-1 drop-shadow'
            />

            {/* Pulse ring when active */}
            {state !== 'idle' && (
              <motion.div
                className={`absolute inset-0 rounded-full border-2 ${
                  state === 'listening'
                    ? 'border-blue-400'
                    : state === 'thinking'
                      ? 'border-purple-400'
                      : 'border-green-400'
                }`}
                animate={{
                  scale: [1, 1.6],
                  opacity: [0.8, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeOut'
                }}
              />
            )}
          </motion.div>

          <span className='text-sm font-medium text-gray-700'>
            PVcomBank ChatBot
          </span>

          {/* Status indicator with dynamic animation */}
          <div className='relative'>
            <span
              className={`w-3 h-3 rounded-full inline-block border border-gray-300 ${
                botExists ? 'bg-green-500' : 'bg-red-400'
              }`}
            ></span>

            {/* Pulse effect when bot is active */}
            {botExists && (
              <span className='absolute inset-0 w-3 h-3 rounded-full animate-ping opacity-75 bg-green-400'></span>
            )}
          </div>
        </div>

        <div className='flex gap-2 items-center'>
          <Switch
            checked={!(isMuted || isDeafened)}
            onCheckedChange={handleToggle}
            className='data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-300'
            id='mic-speaker-switch'
          />
          <label
            htmlFor='mic-speaker-switch'
            className='text-sm font-medium text-gray-700 select-none'
          >
            {isMuted || isDeafened ? 'Only Chat' : 'Voice Chat'}
          </label>
        </div>
      </div>

      {showOtpWidget && <OtpInputWidget onSubmit={handleOtpSubmit} />}
      {showEkycWidget && <EkycCameraWidget onDone={handleEkycDone} />}

      {/* Enhanced Audio visualizer */}
      <div className='flex items-center justify-center py-4'>
        <div
          className={`flex flex-col items-center p-3 rounded-lg transition-all duration-300 ${getStateColor(state)}`}
        >
          <div className='flex items-center gap-2 mb-2'>
            <motion.div
              animate={{
                scale: isAudioActive ? [1, 1.2, 1] : 1,
                opacity: isAudioActive ? [0.7, 1, 0.7] : 0.7
              }}
              transition={{
                duration: 1.5,
                repeat: isAudioActive ? Infinity : 0,
                repeatType: 'mirror'
              }}
            >
              <Mic
                className={`w-5 h-5 transition-colors duration-300 ${
                  state === 'listening'
                    ? 'text-blue-500'
                    : state === 'thinking'
                      ? 'text-purple-500'
                      : state === 'speaking'
                        ? 'text-green-500'
                        : 'text-gray-500'
                }`}
              />
            </motion.div>

            {audioTrack && (
              <div className='w-40 h-10 relative'>
                {/* Enhanced audio visualizer */}
                <motion.div className='absolute inset-0 flex items-end justify-center space-x-1'>
                  {Array.from({ length: 20 }).map((_, index) => (
                    <motion.div
                      key={index}
                      className={`w-1 rounded-t bg-gradient-to-t ${
                        state === 'listening'
                          ? 'from-blue-500 to-blue-300'
                          : state === 'thinking'
                            ? 'from-purple-500 to-purple-300'
                            : state === 'speaking'
                              ? 'from-green-500 to-green-300'
                              : 'from-gray-500 to-gray-300'
                      }`}
                      animate={{
                        height: isAudioActive
                          ? Math.max(
                              4,
                              Math.min(
                                32,
                                audioLevel * (0.2 + Math.random() * 0.3)
                              )
                            )
                          : 4 + Math.random() * 4 * (state !== 'idle' ? 1 : 0.5)
                      }}
                      transition={{
                        duration: isAudioActive ? 0.1 : 0.6,
                        ease: 'easeInOut'
                      }}
                    />
                  ))}
                </motion.div>

                <BarVisualizer
                  trackRef={audioTrack}
                  barCount={20}
                  options={{ minHeight: 4, maxHeight: 32 }}
                  className='opacity-0' // Hide default visualizer but keep functionality
                />
              </div>
            )}

            <div
              className={`text-xs font-medium ml-2 transition-colors duration-300 ${
                state === 'listening'
                  ? 'text-blue-500'
                  : state === 'thinking'
                    ? 'text-purple-500'
                    : state === 'speaking'
                      ? 'text-green-500'
                      : 'text-gray-500'
              }`}
            >
              {state === 'listening' && (
                <motion.span
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  🎧 Đang nghe...
                </motion.span>
              )}
              {state === 'thinking' && (
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  🤔 Đang xử lý...
                </motion.span>
              )}
              {state === 'speaking' && (
                <motion.span
                  animate={{
                    opacity: isAudioActive ? [1, 0.8, 1] : 1,
                    scale: isAudioActive ? [1, 1.02, 1] : 1
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: isAudioActive ? Infinity : 0
                  }}
                >
                  🗣️ Đang nói...
                </motion.span>
              )}
              {state === 'idle' && '⏸️ Chờ...'}
            </div>
          </div>

          {/* Wave animation when active */}
          {(state === 'speaking' || state === 'listening') && (
            <div className='relative w-full h-1 mt-1'>
              <motion.div
                className={`absolute inset-0 h-0.5 rounded-full ${
                  state === 'listening' ? 'bg-blue-300' : 'bg-green-300'
                }`}
                animate={{
                  backgroundPosition: ['0% 0%', '100% 0%'],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                style={{
                  backgroundSize: '200% 100%',
                  backgroundImage:
                    state === 'listening'
                      ? 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.5), transparent)'
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Hidden audio component for playback */}
      {audioTrack && !(isMuted || isDeafened) && (
        <AudioTrack trackRef={audioTrack} />
      )}
    </div>
  )
}

export function AgentTranscriptionTile({ onAgentTranscript }) {
  const tracks = useTracks()

  const agentAudioTrack = tracks.find(
    (trackRef) =>
      trackRef.publication.kind === Track.Kind.Audio &&
      trackRef.participant.identity?.toLowerCase().includes('agent')
  )

  return (
    <TranscriptionTile
      agentAudioTrack={agentAudioTrack}
      accentColor='#2563eb'
      onAgentTranscript={onAgentTranscript} // Truyền callback xuống
    />
  )
}
