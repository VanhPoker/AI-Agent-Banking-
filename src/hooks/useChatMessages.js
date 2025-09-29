import { useState, useCallback, useRef, useReducer } from 'react'

/**
 * Reducer để quản lý messages một cách có cấu trúc
 */
const messagesReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_MESSAGE': {
      // Kiểm tra duplicate cho widget transfer
      if (action.payload.type === 'widget' && action.payload.widgetType === 'transfer') {
        console.log('Adding NEW transfer widget (no duplicate check):', action.payload.id)
        return [...state, action.payload]
      }

      // Kiểm tra duplicate cho tin nhắn text thông thường
      const exists = state.find(m => m.id === action.payload.id)
      if (exists) {
        console.log('Message ID already exists:', action.payload.id)
        return state
      }

      console.log('Adding new message:', action.payload.id, action.payload.content?.substring(0, 30))
      return [...state, action.payload]
    }

    case 'UPDATE_MESSAGE':
      return state.map(msg =>
        msg.id === action.payload.messageId
          ? { ...msg, ...action.payload.updates }
          : msg
      )

    case 'FILTER_MESSAGES':
      return state.filter(action.payload.predicate)

    case 'CLEAR_MESSAGES':
      return []

    default:
      return state
  }
}

/**
 * Custom hook để quản lý tất cả logic liên quan đến messages và transcript
 */
export const useChatMessages = () => {
  // Sử dụng useReducer để quản lý messages
  const [messages, dispatch] = useReducer(messagesReducer, [])

  // Streaming states
  const [currentAgentMessage, setCurrentAgentMessage] = useState('')
  const [currentUserMessage, setCurrentUserMessage] = useState('')
  const [streamingMessageId, setStreamingMessageId] = useState(null)

  // Duplicate checking state (chỉ giữ lại processedTranscriptContent để check)
  const [processedTranscriptContent] = useState(new Map())

  // Refs
  const lastTranscriptRef = useRef({ text: '', timestamp: 0 })
  const previousVoiceStateRef = useRef('idle')

  /**
   * Function để kiểm tra duplicate message đơn giản
   */
  const isDuplicateMessage = useCallback((content, sender, timeWindow = 3000) => {
    const now = Date.now()
    return messages.some(msg =>
      msg.content === content &&
      msg.sender === sender &&
      msg.type === 'text' &&
      (now - new Date(msg.timestamp).getTime()) < timeWindow
    )
  }, [messages])

  /**
   * Thêm message với dispatch
   */
  const addMessage = useCallback((message) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message })
  }, [])

  /**
   * Cập nhật message
   */
  const updateMessage = useCallback((messageId, updates) => {
    dispatch({ type: 'UPDATE_MESSAGE', payload: { messageId, updates } })
  }, [])

  /**
   * Lọc messages (ví dụ: xóa widget transfer cũ)
   */
  const filterMessages = useCallback((predicate) => {
    dispatch({ type: 'FILTER_MESSAGES', payload: { predicate } })
  }, [])

  /**
   * Xử lý transcript message từ LiveKit
   */
  const handleTranscriptMessage = useCallback((transcriptMessage) => {
    console.log('🔥 handleTranscriptMessage called with:', transcriptMessage)

    const { content, isFinal, sender, source } = transcriptMessage

    // Xử lý streaming từ TranscriptionTile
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

    // Xử lý streaming cho AI
    if (sender === 'ai') {
      if (isFinal === true) {
        console.log('✅ Creating final message from AI stream content:', content)

        if (content.trim()) {
          // Tắt streaming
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
    }
    // Xử lý streaming cho User
    else if (sender === 'user') {
      if (isFinal === true) {
        console.log('✅ Creating final message from User stream content:', content)

        if (content.trim()) {
          // Tắt streaming
          setCurrentUserMessage('')

          // Kiểm tra duplicate
          const isDuplicate = isDuplicateMessage(content, 'user', 5000)

          if (!isDuplicate) {
            console.log('⏭️ User message handled by Zustand, skipping duplicate check')
          }
        }
      } else {
        console.log('📺 User streaming text:', content?.substring(0, 50))
        setCurrentUserMessage(content)
      }
    }

    // Xử lý từ lk.transcription nếu cần fallback
    if (source === 'lk.transcription') {
      const contentKey = `${sender}-${content}`
      if (processedTranscriptContent.has(contentKey)) {
        console.log('⏭️ Skipping duplicate lk.transcription:', contentKey)
        return
      }
    }
  }, [streamingMessageId, isDuplicateMessage, processedTranscriptContent])

  /**
   * Xử lý thay đổi voice state
   */
  const handleVoiceStateChange = useCallback((voiceState) => {
    console.log('🔊 Voice state changed to:', voiceState)

    const prevState = previousVoiceStateRef.current
    previousVoiceStateRef.current = voiceState

    // Khi AI nói xong (speaking -> idle/listening)
    if (
      (prevState === 'speaking') &&
      (voiceState === 'idle' || voiceState === 'listening') &&
      currentAgentMessage.trim()
    ) {
      console.log('🔄 AI Voice finished - converting stream to message')

      const content = currentAgentMessage

      // Kiểm tra duplicate
      if (!isDuplicateMessage(content, 'ai', 5000)) {
        const messageId = `voice-stream-ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        addMessage({
          id: messageId,
          type: 'text',
          sender: 'ai',
          content: content,
          timestamp: new Date()
        })

        console.log('✅ Added AI message from voiceState change:', content.substring(0, 30), 'ID:', messageId)
      } else {
        console.log('⏭️ Skipping duplicate AI message from voiceState change:', content.substring(0, 30))
      }

      // Reset streaming
      setCurrentAgentMessage('')
      setStreamingMessageId(null)
    }

    // Khi User nói xong (listening -> thinking/speaking)
    if (
      (prevState === 'listening') &&
      (voiceState === 'thinking' || voiceState === 'speaking') &&
      currentUserMessage.trim()
    ) {
      console.log('🔄 User finished speaking - converting stream to message')

      const content = currentUserMessage

      // Kiểm tra duplicate
      if (!isDuplicateMessage(content, 'user', 5000)) {
        const messageId = `voice-stream-user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        addMessage({
          id: messageId,
          type: 'text',
          sender: 'user',
          content: content,
          timestamp: new Date()
        })

        console.log('✅ Added User message from voiceState change:', content.substring(0, 30), 'ID:', messageId)
      } else {
        console.log('⏭️ Skipping duplicate User message from voiceState change:', content.substring(0, 30))
      }

      // Reset streaming
      setCurrentUserMessage('')
    }
  }, [currentAgentMessage, currentUserMessage, isDuplicateMessage, addMessage])

  return {
    // Messages state
    messages,
    addMessage,
    updateMessage,
    filterMessages,

    // Streaming state
    currentAgentMessage,
    currentUserMessage,
    streamingMessageId,
    setCurrentAgentMessage,
    setCurrentUserMessage,
    setStreamingMessageId,

    // Handlers
    handleTranscriptMessage,
    handleVoiceStateChange,

    // Utilities
    isDuplicateMessage
  }
}