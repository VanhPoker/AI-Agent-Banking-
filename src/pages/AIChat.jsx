import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Bot, Send, ArrowLeft, Mic, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { createPageUrl } from '@/utils'

import WidgetRenderer from '@/components/ai/WidgetRenderer'
import EkycCameraWidget from '@/components/ai/widgets/EkycCameraWidget'

import LiveKitVoiceRoom from '../components/ai/LiveKitVoiceRoom'
import pvcombankLogo from '/logo/icon-pvcombank.png'
import useAudioStore from '@/stores/audioStore'

export default function AIChat() {
  const [messages, setMessages] = useState([])

  const [voiceState, setVoiceState] = useState('idle')
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVoiceConnected, setIsVoiceConnected] = useState(false)
  const [showEkycPopup, setShowEkycPopup] = useState(false)
  const messagesEndRef = useRef(null)
  const messagesRef = useRef(messages)
  const actionManagerRef = useRef(null)
  const navigate = useNavigate()
  const proactiveTimer = useRef(null)
  const sendVoiceChatMessageRef = useRef(null)
  const lastTranscriptRef = useRef({ text: '', timestamp: 0 })
  const ekycResolveRef = useRef(null)
  // THÊM state để track streaming message
  const [currentAgentMessage, setCurrentAgentMessage] = useState('')
  const [streamingMessageId, setStreamingMessageId] = useState(null)

  // THÊM state cho user streaming
  const [currentUserMessage, setCurrentUserMessage] = useState('')

  // THÊM state để track pending lk.transcription
  const [pendingLkTranscript, setPendingLkTranscript] = useState(null)

  // Effect to keep messagesRef updated with the latest messages state
  useEffect(() => {
    const handleShowInvoiceList = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `invoice-list-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'invoiceList',
          flowId: `invoice-list-flow-${Date.now()}`,
          state: {
            invoices: event.detail.invoices,
            paid: event.detail.paid,
            pending: event.detail.pending,
            overdue: event.detail.overdue,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener('livekit-show-invoice-list', handleShowInvoiceList)
    return () =>
      window.removeEventListener(
        'livekit-show-invoice-list',
        handleShowInvoiceList
      )
  }, [])
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])
  const [processedTranscriptIds, setProcessedTranscriptIds] = useState(
    new Set()
  )
  const [processedTranscriptContent, setProcessedTranscriptContent] = useState(
    new Map()
  )
  // SỬA: Xử lý transcript message để tạo message từ chính nội dung stream
  const handleTranscriptMessage = (transcriptMessage) => {
    console.log('🔥 handleTranscriptMessage called with:', transcriptMessage)

    const { content, isFinal, sender, source, id } = transcriptMessage

    // XỬ LÝ STREAMING từ TranscriptionTile
    const now = Date.now()
    const DEDUPLICATION_WINDOW_MS = 500

    // Kiểm tra trùng lặp cho streaming
    if (
      content === lastTranscriptRef.current.text &&
      now - lastTranscriptRef.current.timestamp < DEDUPLICATION_WINDOW_MS
    ) {
      console.log(`[AIChat - Duplicate] Bỏ qua transcript: "${content}"`)
      return
    }

    lastTranscriptRef.current = { text: content, timestamp: now }

    // CHỈ XỬ LÝ STREAMING
    if (sender === 'ai') {
      if (isFinal === true) {
        // THÊM: Khi nhận được final từ TranscriptionTile, tạo tin nhắn chính thức
        console.log(
          '✅ Creating final message from AI stream content:',
          content
        )

        // THAY ĐỔI: Tạo message từ stream content
        if (content.trim()) {
          const messageId = `transcript-${sender}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

          // Đánh dấu đã xử lý
          setProcessedTranscriptIds((prev) => new Set([...prev, messageId]))

          // Tạo contentKey để tránh duplicate
          const contentKey = `${sender}-${content}`
          setProcessedTranscriptContent(
            (prev) => new Map([...prev, [contentKey, now]])
          )

          // Tắt streaming và thêm tin nhắn chính thức
          setCurrentAgentMessage('')
          setStreamingMessageId(null)
        }
      } else {
        console.log('📺 AI streaming text:', content?.substring(0, 50))
        setCurrentAgentMessage(content)
        if (!streamingMessageId) {
          setStreamingMessageId(`streaming-${Date.now()}`)
        }
      }
    } else if (sender === 'user') {
      if (isFinal === true) {
        // THÊM: Khi nhận được final từ TranscriptionTile cho user, tạo tin nhắn chính thức
        console.log(
          '✅ Creating final message from User stream content:',
          content
        )

        // THAY ĐỔI: Tạo message từ stream content
        if (content.trim()) {
          const messageId = `transcript-${sender}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

          // Đánh dấu đã xử lý
          setProcessedTranscriptIds((prev) => new Set([...prev, messageId]))

          // Tạo contentKey để tránh duplicate
          const contentKey = `${sender}-${content}`
          setProcessedTranscriptContent(
            (prev) => new Map([...prev, [contentKey, now]])
          )

          // Tắt streaming và thêm tin nhắn chính thức
          setCurrentUserMessage('')

          // QUAN TRỌNG: Kiểm tra nếu nội dung này đã có trong messages, không thêm nữa
          const isDuplicate = messages.some(
            (msg) =>
              msg.sender === 'user' &&
              msg.content === content &&
              now - new Date(msg.timestamp).getTime() < 5000 // 5 giây window
          )

          // if (!isDuplicate) {
          //   // Thêm tin nhắn chính thức
          //   addMessage({
          //     id: messageId,
          //     type: 'text',
          //     sender: sender,
          //     content: content,
          //     timestamp: new Date()
          //   })
          // } else {
          //   console.log('⏭️ Skipping duplicate user message:', content)
          // }
        }
      } else {
        console.log('📺 User streaming text:', content?.substring(0, 50))
        setCurrentUserMessage(content)
      }
    }

    // THÊM: Xử lý từ lk.transcription chỉ để kiểm tra trùng lặp
    if (source === 'lk.transcription') {
      // THAY ĐỔI: Không thêm message từ lk.transcription nữa
      // Chỉ kiểm tra trùng lặp với những message đã tạo từ stream

      const contentKey = `${sender}-${content}`
      if (processedTranscriptContent.has(contentKey)) {
        // Đã tạo message này từ stream, bỏ qua
        console.log('⏭️ Skipping duplicate lk.transcription:', contentKey)
        return
      }

      // Nếu không trùng lặp và là từ lk.transcription, vẫn xử lý như trước
      // Nhưng chỉ trong trường hợp không nhận được isFinal từ TranscriptionTile
    }
  }

  // Cập nhật Effect để không cần pending state nữa
  useEffect(() => {
    // Bỏ logic pending vì đã xử lý bằng setTimeout
  }, [])

  // const processLkTranscriptionMessage = (transcriptMessage) => {
  //   const { content, sender, id } = transcriptMessage

  //   // Chỉ xử lý nếu không tìm thấy nội dung này trong danh sách đã xử lý
  //   const contentKey = `${sender}-${content}`
  //   const now = Date.now()

  //   if (processedTranscriptContent.has(contentKey)) {
  //     console.log(
  //       '⏭️ Skipping duplicate lk.transcription content (fallback):',
  //       contentKey
  //     )
  //     return
  //   }

  //   console.log('⚠️ Adding message from lk.transcription (fallback):', content)

  //   // Cập nhật timestamp
  //   setProcessedTranscriptContent(
  //     (prev) => new Map([...prev, [contentKey, now]])
  //   )

  //   // Tạo unique message ID
  //   const messageId =
  //     id ||
  //     `transcript-${sender}-${now}-${Math.random().toString(36).substr(2, 9)}`

  //   if (processedTranscriptIds.has(messageId)) {
  //     console.log('⏭️ Skipping duplicate message ID:', messageId)
  //     return
  //   }

  //   if (content.trim()) {
  //     // Đánh dấu đã xử lý
  //     setProcessedTranscriptIds((prev) => new Set([...prev, messageId]))

  //     // Thêm message
  //     addMessage({
  //       id: messageId,
  //       type: 'text',
  //       sender: sender,
  //       content: content,
  //       timestamp: new Date()
  //     })
  //   }
  // }

  // THÊM: Reset streaming text khi voice state thay đổi và lưu thành tin nhắn chính thức
  useEffect(() => {
    console.log('🔊 Voice state changed to:', voiceState)

    // Khi bot chuyển từ 'speaking' sang trạng thái khác
    if (
      (voiceState === 'idle' || voiceState === 'listening') &&
      currentAgentMessage
    ) {
      console.log('🔄 Voice finished - converting stream to message')

      // THÊM: Tạo tin nhắn từ stream content
      const content = currentAgentMessage

      if (content.trim()) {
        const messageId = `transcript-ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

        // Tắt streaming
        setCurrentAgentMessage('')
        setStreamingMessageId(null)

        // Thêm nội dung vào danh sách đã xử lý để tránh duplicate
        const contentKey = `ai-${content}`
        setProcessedTranscriptContent(
          (prev) => new Map([...prev, [contentKey, Date.now()]])
        )

        // QUAN TRỌNG: Kiểm tra xem message này đã tồn tại chưa
        const isDuplicate = messages.some(
          (msg) =>
            msg.sender === 'ai' &&
            msg.content === content &&
            Date.now() - new Date(msg.timestamp).getTime() < 5000 // 5 giây window
        )

        // Chỉ thêm nếu không duplicate
        if (!isDuplicate) {
          // Thêm tin nhắn chính thức
          addMessage({
            id: messageId,
            type: 'text',
            sender: 'ai',
            content: content,
            timestamp: new Date()
          })
        } else {
          console.log(
            '⏭️ Skipping duplicate AI message from voiceState change:',
            content.substring(0, 30)
          )
        }
      } else {
        // Nếu không có nội dung, chỉ reset stream
        setCurrentAgentMessage('')
        setStreamingMessageId(null)
      }
    }
  }, [voiceState])

  const resetProactiveTimer = () => {
    clearTimeout(proactiveTimer.current)
    proactiveTimer.current = setTimeout(() => {
      showProactiveSuggestion()
    }, 20000) // 20 seconds of inactivity
  }

  const showProactiveSuggestion = () => {
    // Check if the last message was from the user or if there are no messages
    // Use messagesRef.current for up-to-date messages
    if (
      messagesRef.current.length === 0 ||
      messagesRef.current[messagesRef.current.length - 1].sender === 'user'
    ) {
      const suggestions = [
        { trigger: 'Kích hoạt ưu đãi sinh nhật', category: 'promotion' },
        {
          trigger: 'Bạn đã nghĩ đến việc đầu tư chưa?',
          category: 'investment'
        },
        { trigger: 'Cùng đặt mục tiêu tiết kiệm nhé?', category: 'savings' }
      ]
      const randomSuggestion =
        suggestions[Math.floor(Math.random() * suggestions.length)]

      processUserInput(randomSuggestion.trigger, 'PROACTIVE')
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Kiểm tra lại hàm addMessage - đảm bảo nó đang hoạt động đúng:
  // SỬA: addMessage function - bỏ duplicate check để luôn add widget mới
  const addMessage = useCallback((message) => {
    setMessages((prev) => {
      // SỬA: Bỏ check duplicate cho widget transfer
      if (message.type === 'widget' && message.widgetType === 'transfer') {
        console.log(
          'Adding NEW transfer widget (no duplicate check):',
          message.id,
          'transaction_id:',
          message.state?.transactionId
        )
        return [...prev, message]
      }

      // Giữ check duplicate cho tin nhắn text thông thường
      const exists = prev.find((m) => m.id === message.id)
      if (exists) {
        console.log('Message ID already exists:', message.id)
        return prev
      }

      console.log(
        'Adding new message:',
        message.id,
        message.content?.substring(0, 30)
      )
      return [...prev, message]
    })
  })

  const updateMessage = (messageId, updates) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, ...updates } : msg))
    )
  }

  const handleAIAction = async (actionData) => {
    if (!actionManagerRef.current) return
    try {
      setIsLoading(true)
      const result = await actionManagerRef.current.processAction(actionData)
      console.log('Action processed:', result)

      if (result?.actionResult?.action === 'navigate') {
        navigate(createPageUrl(result.actionResult.page))
      }

      if (result && !result.success && result.error) {
        addMessage({
          id: Date.now(),
          type: 'text',
          sender: 'ai',
          content: `⚠️ **Lỗi**: ${result.error}`,
          timestamp: new Date()
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Thêm hàm để xử lý tin nhắn từ LiveKit Voice Assistant
  const handleVoiceAssistantMessage = (message) => {
    if (!message) return

    try {
      // Nếu tin nhắn là JSON, thử phân tích
      if (
        typeof message.content === 'string' &&
        (message.content.startsWith('{') || message.content.startsWith('['))
      ) {
        try {
          const parsedContent = JSON.parse(message.content)

          // Kiểm tra xem có phải widget message không
          if (parsedContent.type === 'widget') {
            addMessage({
              id: `widget-${Date.now()}-${Math.random()}`,
              type: 'widget',
              sender: 'ai',
              widgetType: parsedContent.widgetType || 'transfer',
              state: parsedContent.state || { step: 'input_recipient' },
              flowId: parsedContent.flowId || `flow-${Date.now()}`
            })
            return
          }
        } catch (e) {
          // Nếu parse lỗi, xử lý như text thông thường
          console.log('Failed to parse JSON message:', e)
        }
      }
      // Xử lý tin nhắn text thông thường
      addMessage({
        id: Date.now(),
        type: 'text',
        sender: 'ai',
        content: message.content,
        timestamp: new Date()
      })
    } catch (error) {
      console.error('Error handling voice assistant message:', error)
      // Fallback to regular message display
      addMessage({
        id: Date.now(),
        type: 'text',
        sender: 'ai',
        content: message?.content || 'Có lỗi xảy ra khi xử lý tin nhắn',
        timestamp: new Date()
      })
    }
  }

  // Cập nhật hàm handleWidgetAction để gửi action tới LiveKit agent
  const handleWidgetAction = (actionData) => {
    console.log('Widget Action received in AIChat:', actionData)

    // Nếu action là từ widget chuyển khoản với metadata transaction
    if (
      actionData.type === 'TRIGGER_ACTION' &&
      actionData.payload?.actionName === 'confirmTransfer'
    ) {
      // Get transaction data
      const transactionData = actionData.payload.data

      // Check if this is a metadata transaction
      if (transactionData.isMetadataTransaction) {
        console.log('Processing metadata transaction confirmation')

        // Tìm widget tương ứng
        const widgetIndex = messages.findIndex(
          (m) => m.type === 'widget' && m.flowId === actionData.flowId
        )

        if (widgetIndex !== -1) {
          console.log(
            `Found widget at index ${widgetIndex} for flowId: ${actionData.flowId}`
          )

          // SỬA: Chỉ chuyển sang "processing", KHÔNG phải "completed"
          // Sẽ chờ nhận metadata doneTransaction mới chuyển sang completed
          setMessages((prev) => {
            const updated = [...prev]
            updated[widgetIndex] = {
              ...updated[widgetIndex],
              state: {
                ...updated[widgetIndex].state,
                step: 'processing', // CHỈ processing, chờ doneTransaction
                transactionId: updated[widgetIndex].state.transactionId
              }
            }
            return updated
          })

          console.log(
            `Widget ${actionData.flowId} moved to processing state, waiting for doneTransaction metadata`
          )
          return
        } else {
          console.error(`Widget not found for flowId: ${actionData.flowId}`)
        }
      }

      // Xử lý chuyển khoản thông thường qua ActionManager
    }

    // Xử lý các widget action khác bằng Action Manager
    return handleAIAction(actionData)
  }

  const processUserInput = async (input, source = 'CHAT') => {
    resetProactiveTimer()
    if (isLoading) return

    if (source !== 'PROACTIVE') {
      addMessage({
        id: Date.now(),
        sender: 'user',
        type: 'text',
        content: input,
        timestamp: new Date()
      })
    }

    await handleAIAction({
      type: 'NEW_INTENT',
      payload: { intent: input, triggerText: input },
      source
    })
  }

  const handleSendMessage = (message = inputMessage) => {
    if (!message.trim() || isLoading) return
    setInputMessage('')

    // Thêm đoạn code này để gửi tin nhắn vào phòng LiveKit
    if (isVoiceConnected && sendVoiceChatMessageRef.current) {
      sendVoiceChatMessageRef.current(message)
    }

    processUserInput(message, 'CHAT')
  }

  const renderMessage = (message) => {
    const isUser = message.sender === 'user'

    // Bỏ qua message đã được đánh dấu ẩn
    if (message.hidden) {
      console.log('Skip rendering hidden message:', message.id)
      return null
    }

    if (message.type === 'widget') {
      return (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className='flex items-start gap-3 mb-4'
        >
          {/* THÊM: Avatar cho widget AI */}
          <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1'>
            <Bot className='w-4 h-4 text-white' />
          </div>
          <div className='flex-1'>
            <WidgetRenderer
              widgetType={message.widgetType}
              state={message.state}
              flowId={message.flowId}
              onAction={handleWidgetAction}
              onSetInputMessage={setInputMessage}
            />
          </div>
        </motion.div>
      )
    }

    return (
      <motion.div
        key={message.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : ''}`}
      >
        {!isUser && (
          <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0'>
            <Bot className='w-4 h-4 text-white' />
          </div>
        )}
        <div className={`max-w-xs lg:max-w-md ${isUser ? 'text-right' : ''}`}>
          <div
            className={`rounded-2xl p-3 ${isUser ? 'bg-blue-500 text-white' : 'bg-white shadow-sm'}`}
          >
            <div
              className='whitespace-pre-wrap text-sm'
              dangerouslySetInnerHTML={{
                __html: message.content.replace(
                  /\*\*(.*?)\*\*/g,
                  '<strong>$1</strong>'
                )
              }}
            />
          </div>
        </div>
      </motion.div>
    )
  }
  // Add this to your existing useEffect
  useEffect(() => {
    // Listen for RPC transaction events from LiveKitVoiceRoom
    const handleRpcTransaction = (event) => {
      const { action, params, transactionId } = event.detail

      if (action === 'getBankingTransaction') {
        console.log(
          'Received transaction request with backend transaction_id:',
          transactionId
        )

        // LOGIC ĐƠN GIẢN: Xóa tất cả widget transfer trước khi thêm mới
        console.log('Removing all previous transfer widgets')
        setMessages((prevMessages) => {
          // Tạo danh sách messages mới không bao gồm widget transfer
          return prevMessages.filter(
            (msg) => !(msg.type === 'widget' && msg.widgetType === 'transfer')
          )
        })

        // Sau khi đã xóa tất cả widget transfer cũ, tiếp tục tạo widget mới
        // SỬA: Luôn tạo widget mới với unique ID
        const uniqueWidgetId = `widget-${transactionId}-${Date.now()}`
        const flowId = transactionId

        // Thêm widget mới sau khi đã xóa các widget cũ
        setTimeout(() => {
          // Trước khi thêm widget, tạo flow với ActionManager
          if (actionManagerRef.current) {
            // SỬA: Tạo flow mới với unique flowId mỗi lần
            const uniqueFlowId = `${flowId}-${Date.now()}`
            actionManagerRef.current.createFlow('transfer', uniqueFlowId, {
              step: 'confirm',
              recipient: {
                name: params.receiver || 'Người nhận không xác định',
                accountNumber: params.accountNumber || '(Không có số tài khoản)'
              },
              // THÊM: Sender info
              sender: {
                name: params.senderName || 'Tài khoản của bạn',
                accountNumber: params.senderAccountNumber || '',
                accountType: params.sourceAccountType || 'Thanh toán'
              },
              amount: params.amount || 0,
              description: params.description || '',
              transactionId: transactionId,
              bankName: params.bankName || 'PVcomBank'
            })
          }

          // Thêm widget mới
          addMessage({
            id: uniqueWidgetId,
            type: 'widget',
            sender: 'ai',
            widgetType: 'transfer',
            flowId,
            state: {
              step: 'confirm',
              recipient: {
                name: params.receiver || 'Người nhận không xác định',
                accountNumber: params.accountNumber || '(Không có số tài khoản)'
              },
              sender: {
                name: params.senderName || 'Tài khoản của bạn',
                accountNumber: params.senderAccountNumber || '',
                accountType: params.sourceAccountType || 'Thanh toán'
              },
              amount: params.amount || 0,
              description: params.description || '',
              transactionId: transactionId,
              bankName: params.bankName || 'PVcomBank'
            },
            timestamp: new Date()
          })
        }, 100) // Thêm một khoảng thời gian nhỏ để đảm bảo state được cập nhật
      }
    }

    window.addEventListener('livekit-rpc-transaction', handleRpcTransaction)

    return () => {
      window.removeEventListener(
        'livekit-rpc-transaction',
        handleRpcTransaction
      )
    }
  }, []) // Empty dependency để tránh re-register

  // Thêm useEffect này vào AIChat.jsx

  useEffect(() => {
    console.log('🎧 Setting up livekit-transaction-completed listener')

    const handleTransactionCompleted = (event) => {
      const { transactionId, status, data } = event.detail
      console.log('🎯 Received doneTransaction metadata:', event.detail)

      // Tìm và cập nhật tất cả widget transfer có transactionId trùng
      setMessages((prev) =>
        prev.map((msg) => {
          if (
            msg.type === 'widget' &&
            msg.widgetType === 'transfer' &&
            msg.state?.transactionId === transactionId
          ) {
            return {
              ...msg,
              state: {
                ...msg.state,
                step: 'completed',
                completedAt: new Date().toISOString(),
                backendData: data,
                recipient: {
                  ...msg.state.recipient,
                  ...(data?.receiver && { name: data.receiver }),
                  ...(data?.receiver_account_number && {
                    accountNumber: data.receiver_account_number
                  })
                },
                ...(data?.amount && { amount: data.amount }),
                ...(data?.description && { description: data.description })
              }
            }
          }
          return msg
        })
      )
    }

    window.addEventListener(
      'livekit-transaction-completed',
      handleTransactionCompleted
    )

    return () => {
      console.log('🧹 Removing livekit-transaction-completed listener')
      window.removeEventListener(
        'livekit-transaction-completed',
        handleTransactionCompleted
      )
    }
  }, []) // SỬA: Empty dependency array thay vì [messages]

  // THÊM: Xử lý event hiển thị danh sách tài khoản
  useEffect(() => {
    const handleShowAccounts = (event) => {
      const { accounts, action } = event.detail
      console.log('🏦 Received show accounts event:', event.detail)

      const accountWidget = {
        id: `account-list-${Date.now()}`,
        type: 'widget',
        sender: 'ai',
        widgetType: 'accountList',
        flowId: `account-flow-${Date.now()}`,
        state: {
          accounts: accounts,
          action: action
        },
        timestamp: new Date()
      }

      console.log('🏦 Creating account list widget:', accountWidget)
      setMessages((prev) => [...prev, accountWidget])
    }

    window.addEventListener('livekit-show-accounts', handleShowAccounts)

    return () => {
      window.removeEventListener('livekit-show-accounts', handleShowAccounts)
    }
  }, [])

  // THÊM: Xử lý event hiển thị thông tin cá nhân
  useEffect(() => {
    const handleShowUserInfo = (event) => {
      const { userInfo, action } = event.detail
      console.log('👤 Received show user info event:', event.detail)

      const userInfoWidget = {
        id: `user-info-${Date.now()}`,
        type: 'widget',
        sender: 'ai',
        widgetType: 'userInfo',
        flowId: `user-info-flow-${Date.now()}`,
        state: {
          userInfo: userInfo,
          action: action
        },
        timestamp: new Date()
      }

      console.log('👤 Creating user info widget:', userInfoWidget)
      setMessages((prev) => [...prev, userInfoWidget])
    }

    window.addEventListener('livekit-show-user-info', handleShowUserInfo)

    return () => {
      window.removeEventListener('livekit-show-user-info', handleShowUserInfo)
    }
  }, [])

  // THÊM: Xử lý event hiển thị chi tiết tài khoản
  useEffect(() => {
    const handleShowAccountDetail = (event) => {
      const { account, action } = event.detail
      console.log('💳 Received show account detail event:', event.detail)

      const accountDetailWidget = {
        id: `account-detail-${Date.now()}`,
        type: 'widget',
        sender: 'ai',
        widgetType: 'accountDetail',
        flowId: `account-detail-flow-${Date.now()}`,
        state: {
          account: account,
          action: action
        },
        timestamp: new Date()
      }

      console.log('💳 Creating account detail widget:', accountDetailWidget)
      setMessages((prev) => [...prev, accountDetailWidget])
    }

    window.addEventListener(
      'livekit-show-account-detail',
      handleShowAccountDetail
    )

    return () => {
      window.removeEventListener(
        'livekit-show-account-detail',
        handleShowAccountDetail
      )
    }
  }, [])

  // THÊM: Xử lý event hiển thị lịch sử giao dịch
  useEffect(() => {
    const handleShowTransactionHistory = (event) => {
      const { transactions, action } = event.detail
      setMessages((prev) => [
        ...prev,
        {
          id: `transaction-history-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'transactionHistory',
          flowId: `transaction-history-flow-${Date.now()}`,
          state: { transactions, action },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-transaction-history',
      handleShowTransactionHistory
    )
    return () =>
      window.removeEventListener(
        'livekit-show-transaction-history',
        handleShowTransactionHistory
      )
  }, [])

  // OTP Widget
  useEffect(() => {
    const handleShowOtpWidget = (event) => {
      const { resolve } = event.detail
      const flowId = `otp-flow-${Date.now()}`
      // Hàm xóa widget OTP khỏi messages
      const removeSelf = () => {
        setMessages((prev) => prev.filter((msg) => msg.flowId !== flowId))
      }
      setMessages((prev) => [
        ...prev,
        {
          id: flowId,
          type: 'widget',
          sender: 'ai',
          widgetType: 'otpInput',
          flowId,
          state: { resolve, removeSelf },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener('livekit-show-otp-widget', handleShowOtpWidget)
    return () =>
      window.removeEventListener('livekit-show-otp-widget', handleShowOtpWidget)
  }, [])

  // EKYC Widget
  useEffect(() => {
    const handleShowEkycWidget = (event) => {
      ekycResolveRef.current = event.detail.resolve
      setShowEkycPopup(true)
    }
    window.addEventListener('livekit-show-ekyc-widget', handleShowEkycWidget)
    return () =>
      window.removeEventListener(
        'livekit-show-ekyc-widget',
        handleShowEkycWidget
      )
  }, [])

  // Hàm xử lý khi chụp xong
  const handleEkycDone = () => {
    setShowEkycPopup(false)
    if (ekycResolveRef.current) {
      ekycResolveRef.current('ekyc thành công')
      ekycResolveRef.current = null
    }
  }

  // THÊM: Xử lý event hiển thị hóa đơn chưa thanh toán

  // THÊM: Xử lý event hiển thị chi tiết hóa đơn
  useEffect(() => {
    const handleShowInvoice = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `invoice-detail-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'invoiceDetail',
          flowId: `invoice-detail-flow-${Date.now()}`,
          state: {
            invoice: event.detail.invoice,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener('livekit-show-invoice', handleShowInvoice)
    return () =>
      window.removeEventListener('livekit-show-invoice', handleShowInvoice)
  }, [])

  // THÊM: Xử lý event hiển thị hóa đơn đã thanh toán
  useEffect(() => {
    const handleShowPaidInvoice = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `paid-invoice-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'paidInvoice',
          flowId: `paid-invoice-flow-${Date.now()}`,
          state: {
            invoice: event.detail.invoice,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener('livekit-show-paid-invoice', handleShowPaidInvoice)
    return () =>
      window.removeEventListener(
        'livekit-show-paid-invoice',
        handleShowPaidInvoice
      )
  }, [])

  // THÊM: Xử lý event hiển thị lựa chọn tài khoản
  useEffect(() => {
    const handleShowAccountChoice = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `account-choice-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'accountChoice',
          flowId: `account-choice-flow-${Date.now()}`,
          state: {
            accounts: event.detail.accounts,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-account-choice',
      handleShowAccountChoice
    )
    return () =>
      window.removeEventListener(
        'livekit-show-account-choice',
        handleShowAccountChoice
      )
  }, [])

  // THÊM: Xử lý event hiển thị lựa chọn tài khoản (nếu có nhiều tài khoản)
  useEffect(() => {
    const flowId = `account-choices-flow-${Date.now()}`
    const removeSelf = () => {
      setMessages((prev) => prev.filter((msg) => msg.flowId !== flowId))
    }
    const handleShowAccountChoices = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `account-choices-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'accountChoices',
          flowId,
          state: {
            accounts: event.detail.accounts,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-account-choices',
      handleShowAccountChoices
    )
    return () =>
      window.removeEventListener(
        'livekit-show-account-choices',
        handleShowAccountChoices
      )
  }, [])

  // THÊM: Xử lý event hiển thị tài khoản bị chặn
  useEffect(() => {
    const flowId = `blocked-accounts-flow-${Date.now()}`
    const removeSelf = () => {
      setMessages((prev) => prev.filter((msg) => msg.flowId !== flowId))
    }
    const handleShowBlockedAccounts = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `blocked-accounts-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'blockedAccounts',
          flowId,
          state: {
            accounts: event.detail.accounts,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-blocked-accounts',
      handleShowBlockedAccounts
    )
    return () =>
      window.removeEventListener(
        'livekit-show-blocked-accounts',
        handleShowBlockedAccounts
      )
  }, [])

  // THÊM: Xử lý event hiển thị so sánh hóa đơn
  useEffect(() => {
    const flowId = `invoice-comparison-flow-${Date.now()}`
    const removeSelf = () => {
      setMessages((prev) => prev.filter((msg) => msg.flowId !== flowId))
    }
    const handleShowInvoiceComparison = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `invoice-comparison-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'invoiceComparison',
          flowId,
          state: {
            comparison: event.detail.comparison,
            action: event.detail.action,
            removeSelf
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-invoice-comparison',
      handleShowInvoiceComparison
    )
    return () =>
      window.removeEventListener(
        'livekit-show-invoice-comparison',
        handleShowInvoiceComparison
      )
  }, [])

  useEffect(() => {
    const handleAccountBlockStatus = (event) => {
      const { account_number, status, message } = event.detail
      setMessages((prev) => [
        ...prev,
        {
          id: `account-block-status-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'accountBlockStatus',
          flowId: `account-block-status-flow-${Date.now()}`,
          state: {
            account_number,
            status,
            message,
            actionType: 'block'
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-account-block-status',
      handleAccountBlockStatus
    )
    return () =>
      window.removeEventListener(
        'livekit-account-block-status',
        handleAccountBlockStatus
      )
  }, [])
  // useEffect(() => {
  //   const handleCompletedTranscript = (event) => {
  //     const { segmentId, content, sender, timestamp } = event.detail

  //     console.log('🎯 Received completed transcript:', {
  //       segmentId,
  //       content: content.substring(0, 50) + '...',
  //       sender
  //     })

  //     // Kiểm tra duplicate trong messages hiện tại
  //     const isDuplicate = messages.some(
  //       (msg) =>
  //         msg.type === 'text' &&
  //         msg.sender === sender &&
  //         msg.content === content &&
  //         Math.abs(new Date(msg.timestamp).getTime() - timestamp) < 5000 // 5 giây
  //     )

  //     if (!isDuplicate && content.trim()) {
  //       // Tạo message từ completed transcript
  //       const messageId = `completed-transcript-${sender}-${segmentId}`

  //       // Tắt streaming khi có final transcript
  //       if (sender === 'ai') {
  //         setCurrentAgentMessage('')
  //         setStreamingMessageId(null)
  //       } else if (sender === 'user') {
  //         setCurrentUserMessage('')
  //       }

  //       // Add message chính thức
  //       addMessage({
  //         id: messageId,
  //         type: 'text',
  //         sender: sender,
  //         content: content,
  //         timestamp: new Date(timestamp)
  //       })

  //       console.log('✅ Added completed transcript as message:', messageId)
  //     } else {
  //       console.log('⏭️ Skipping duplicate or empty completed transcript')
  //     }
  //   }

  //   window.addEventListener('transcript-completed', handleCompletedTranscript)

  //   return () => {
  //     window.removeEventListener(
  //       'transcript-completed',
  //       handleCompletedTranscript
  //     )
  //   }
  // }, [messages, addMessage, setCurrentAgentMessage, setCurrentUserMessage])
  useEffect(() => {
    const handleAccountUnblockStatus = (event) => {
      const { account_number, status, message } = event.detail
      setMessages((prev) => [
        ...prev,
        {
          id: `account-unblock-status-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'accountBlockStatus',
          flowId: `account-unblock-status-flow-${Date.now()}`,
          state: {
            account_number,
            status,
            message,
            actionType: 'unblock'
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-account-unblock-status',
      handleAccountUnblockStatus
    )
    return () =>
      window.removeEventListener(
        'livekit-account-unblock-status',
        handleAccountUnblockStatus
      )
  }, [])

  // Kiểm tra xem có useEffect nào reset messages không:
  useEffect(() => {
    console.log(
      'Messages updated:',
      messages.length,
      messages.map((m) => m.id)
    )
  }, [messages])

  // Thay đổi từ local state sang store
  // const [isMicOn, setIsMicOn] = useState(true)
  const { isMuted, botExists, setMicState } = useAudioStore()
  const isMicOn = !isMuted

  const handleToggleMic = () => {
    const newMicState = isMuted // Nếu đang tắt (isMuted=true), sẽ bật (enabled=true)
    // Cập nhật state trong store
    setMicState(newMicState)

    // Send the updated mic state to LiveKit
    if (sendVoiceChatMessageRef.current) {
      try {
        // Dispatch a custom event for browser mic control
        window.dispatchEvent(
          new CustomEvent('livekit-toggle-mic', {
            detail: { enabled: newMicState }
          })
        )

        // Also try using any available direct controls
        if (typeof sendVoiceChatMessageRef.current.toggleMic === 'function') {
          sendVoiceChatMessageRef.current.toggleMic(newMicState)
        } else if (
          sendVoiceChatMessageRef.current.controls &&
          typeof sendVoiceChatMessageRef.current.controls.toggleMic ===
            'function'
        ) {
          sendVoiceChatMessageRef.current.controls.toggleMic(newMicState)
        }
      } catch (error) {
        console.error('Error toggling microphone:', error)
      }
    }
  }

  console.log('state :', voiceState)
  return (
    <div className='flex flex-col h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20'>
      {/* Header - cố định */}
      <header className='glass-effect border-b border-white/20 px-4 py-3 flex items-center gap-3 z-10 flex-shrink-0'>
        <Link
          to={createPageUrl('Dashboard')}
          className='p-2 hover:bg-gray-100 rounded-full'
        >
          <ArrowLeft className='w-5 h-5 text-gray-600' />
        </Link>

        <div className='flex-1'>
          <h1 className='text-lg font-semibold text-gray-900 flex items-center gap-2'>
            Pivi
            {/* Chấm online cho bot */}
            <span
              className={`w-3 h-3 rounded-full inline-block border border-gray-300 ml-2 ${
                botExists ? 'bg-green-500' : 'bg-red-400'
              }`}
              title={botExists ? 'Bot đang online' : 'Bot chưa kết nối'}
            ></span>
          </h1>
          <p className='text-sm text-gray-500'>Trợ lý tài chính thông minh</p>
        </div>

        {/* Nút Tắt/Bật mic sát phải */}
        <Button
          onClick={handleToggleMic}
          className={`ml-auto rounded-full px-3 py-2 flex items-center gap-2 ${
            isMicOn ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-700'
          }`}
          title={isMicOn ? 'Tắt mic' : 'Bật mic'}
        >
          {isMicOn ? (
            <Mic className='w-5 h-5' />
          ) : (
            <Mic className='w-5 h-5 opacity-40' />
          )}
          <span className='hidden md:inline'>
            {isMicOn ? 'Tắt mic' : 'Bật mic'}
          </span>
        </Button>
      </header>

      {/* THÊM: Voice Controls - cố định ở top */}
      <div className='flex-shrink-0 px-4 py-2 bg-white/95 border-b border-gray-200'>
        <div className='hidden'>
          <LiveKitVoiceRoom
            onConnectionChange={setIsVoiceConnected}
            onMessageReceived={handleVoiceAssistantMessage}
            sendMessageRef={sendVoiceChatMessageRef}
            handleSendMessage={handleSendMessage}
            addMessage={addMessage}
            onTranscriptReceived={handleTranscriptMessage}
            onVoiceStateChange={setVoiceState}
          />
        </div>
      </div>

      {/* Main content - scrollable, giữa 2 phần cố định */}
      <main className='flex-1 overflow-y-auto px-4 py-4'>
        <AnimatePresence>{messages.map(renderMessage)}</AnimatePresence>

        {/* Agent streaming text */}
        {currentAgentMessage && (
          <motion.div
            key='agent-streaming'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex gap-3 mb-4'
          >
            <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0'>
              <Bot className='w-4 h-4 text-white' />
            </div>
            <div className='max-w-xs lg:max-w-md'>
              <div className='rounded-2xl p-3 bg-white shadow-sm'>
                <div className='whitespace-pre-wrap text-sm'>
                  {currentAgentMessage}
                  <span className='inline-block w-2 h-4 bg-gray-400 ml-1 animate-pulse'></span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* User streaming text */}
        {currentUserMessage && (
          <motion.div
            key='user-streaming'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex gap-3 mb-4 flex-row-reverse'
          >
            <div className='max-w-xs lg:max-w-md text-right'>
              <div className='rounded-2xl p-3 bg-blue-500 text-white'>
                <div className='whitespace-pre-wrap text-sm'>
                  {currentUserMessage}
                  <span className='inline-block w-2 h-4 bg-blue-200 ml-1 animate-pulse'></span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loading indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='flex items-start gap-3 mb-4'
          >
            <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1'>
              <Bot className='w-4 h-4 text-white' />
            </div>
            <div className='bg-white shadow-sm rounded-2xl p-4 flex items-center gap-2'>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce'></div>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.2s]'></div>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.4s]'></div>
            </div>
          </motion.div>
        )}

        {/* Thinking indicator */}
        {voiceState === 'thinking' && (
          <motion.div
            key='typing-indicator'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex gap-3 mb-4'
          >
            <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0'>
              <Bot className='w-4 h-4 text-white' />
            </div>
            <div className='max-w-xs lg:max-w-md'>
              <div className='rounded-2xl p-3 bg-white shadow-sm'>
                <div className='flex gap-1'>
                  <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce'></div>
                  <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]'></div>
                  <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]'></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Footer - Input chat cố định ở bottom */}
      <footer className='glass-effect border-t border-white/20 px-4 py-3 space-y-3 flex-shrink-0 bg-white/95'>
        <div className='flex gap-3'>
          <Input
            value={inputMessage}
            onChange={(e) => {
              setInputMessage(e.target.value)
              resetProactiveTimer()
            }}
            placeholder='Bạn cần giúp gì?'
            onKeyDown={(e) => {
              e.key === 'Enter' && handleSendMessage()
              resetProactiveTimer()
            }}
            className='flex-1 bg-white/90 text-base border-2 border-gray-200 focus:border-blue-500'
            disabled={
              isLoading ||
              voiceState === 'thinking' ||
              voiceState === 'speaking'
            }
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={
              !inputMessage.trim() ||
              isLoading ||
              voiceState === 'thinking' ||
              voiceState === 'speaking'
            }
            className='gold-gradient text-white px-6 flex-shrink-0'
          >
            <Send className='w-5 h-5' />
          </Button>
        </div>
        {(voiceState === 'thinking' || voiceState === 'speaking') && (
          <div className='text-sm text-gray-500 px-1 pt-1'>
            Bạn cần đợi AI xử lý và trả lời mới có thể gửi tin nhắn.
          </div>
        )}
      </footer>

      {/* EKYC Popup */}
      {showEkycPopup && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='bg-white rounded-xl shadow-lg p-0 max-w-md w-full relative'>
            <button
              className='absolute top-2 right-2 text-gray-500 hover:text-red-500'
              onClick={() => setShowEkycPopup(false)}
            >
              ×
            </button>
            <EkycCameraWidget onDone={handleEkycDone} />
          </div>
        </div>
      )}
    </div>
  )
}

// Inside LiveKitVoiceRoom component
