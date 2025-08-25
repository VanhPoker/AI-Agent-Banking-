import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Bot, Send, ArrowLeft, Mic, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { createPageUrl } from '@/utils'

// Import AI Agent System
import ActionManager from '../components/ai/core/ActionManager'
import { TransferWidgetDefinition } from '../components/ai/core/TransferWidget'
import { BalanceWidgetDefinition } from '../components/ai/core/BalanceWidget'
import { ExpenseWidgetDefinition } from '../components/ai/core/ExpenseWidget'
import { SavingsWidgetDefinition } from '../components/ai/core/SavingsWidget'
import { CreditScoreWidgetDefinition } from '../components/ai/core/CreditScoreWidget'
import { InvestmentWidgetDefinition } from '../components/ai/core/InvestmentWidget'
import { BillPaymentWidgetDefinition } from '../components/ai/core/BillPaymentWidget'
import { LoanWidgetDefinition } from '../components/ai/core/LoanWidget'
import { BudgetWidgetDefinition } from '../components/ai/core/BudgetWidget'
import { FinancialGoalWidgetDefinition } from '../components/ai/core/FinancialGoalWidget'
import { InterestInfoWidgetDefinition } from '../components/ai/core/InterestInfoWidget'
import { EmergencyWidgetDefinition } from '../components/ai/core/EmergencyWidget'
import { SecurityWidgetDefinition } from '../components/ai/core/SecurityWidget'
import { PromotionWidgetDefinition } from '../components/ai/core/PromotionWidget'
import { InsuranceWidgetDefinition } from '../components/ai/core/InsuranceWidget'
import { HelpWidgetDefinition } from '../components/ai/core/HelpWidget'
import { TaxWidgetDefinition } from '../components/ai/core/TaxWidget'
import { ReminderWidgetDefinition } from '../components/ai/core/ReminderWidget'
import { ComparisonWidgetDefinition } from '../components/ai/core/ComparisonWidget'
import { HistoryWidgetDefinition } from '../components/ai/core/HistoryWidget'
import { ReportWidgetDefinition } from '../components/ai/core/ReportWidget'
import { SearchWidgetDefinition } from '../components/ai/core/SearchWidget'
import { CreditCardWidgetDefinition } from '../components/ai/core/CreditCardWidget'
import WidgetRenderer from '@/components/ai/WidgetRenderer'

// Import LiveKit Voice Room
import LiveKitVoiceRoom from '../components/ai/LiveKitVoiceRoom'
import AccountSelectionModal from '@/components/ai/widgets/AccountSelectionModal'

/**
 * AIChat - Trang chính của AI Assistant với tích hợp Widget System và LiveKit Voice
 */
export default function AIChat() {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVoiceConnected, setIsVoiceConnected] = useState(false)
  const messagesEndRef = useRef(null)
  const messagesRef = useRef(messages)
  const actionManagerRef = useRef(null)
  const navigate = useNavigate()
  const proactiveTimer = useRef(null)
  const sendVoiceChatMessageRef = useRef(null)
  const lastTranscriptRef = useRef({ text: '', timestamp: 0 })
  // Effect to keep messagesRef updated with the latest messages state
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])
  const handleTranscriptMessage = (transcriptMessage) => {
    const now = Date.now()
    const DEDUPLICATION_WINDOW_MS = 500
    const { content } = transcriptMessage

    // Kiểm tra trùng lặp
    if (
      content === lastTranscriptRef.current.text &&
      now - lastTranscriptRef.current.timestamp < DEDUPLICATION_WINDOW_MS
    ) {
      console.log(`[AIChat - Duplicate] Bỏ qua transcript: "${content}"`)
      return // Bỏ qua nếu trùng lặp
    }

    // Nếu không trùng lặp, cập nhật ref và thêm tin nhắn
    lastTranscriptRef.current = { text: content, timestamp: now }
    addMessage(transcriptMessage)
  }
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(num)
  }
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

      addMessage({
        id: `proactive-${Date.now()}`,
        sender: 'ai',
        type: 'text',
        content: '💡 **Gợi ý:** ' + randomSuggestion.trigger,
        timestamp: new Date()
      })

      processUserInput(randomSuggestion.trigger, 'PROACTIVE')
    }
  }

  // Initialize Action Manager
  useEffect(() => {
    actionManagerRef.current = new ActionManager()

    // Register ALL widgets
    actionManagerRef.current.registerWidget(
      'transfer',
      TransferWidgetDefinition
    )
    actionManagerRef.current.registerWidget('balance', BalanceWidgetDefinition)
    actionManagerRef.current.registerWidget('expense', ExpenseWidgetDefinition)
    actionManagerRef.current.registerWidget('savings', SavingsWidgetDefinition)
    actionManagerRef.current.registerWidget(
      'credit_score',
      CreditScoreWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'investment',
      InvestmentWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'bill_payment',
      BillPaymentWidgetDefinition
    )
    actionManagerRef.current.registerWidget('loan', LoanWidgetDefinition)
    actionManagerRef.current.registerWidget('budget', BudgetWidgetDefinition)
    actionManagerRef.current.registerWidget(
      'financial_goal',
      FinancialGoalWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'interest_info',
      InterestInfoWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'emergency',
      EmergencyWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'security',
      SecurityWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'promotion',
      PromotionWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'insurance',
      InsuranceWidgetDefinition
    )
    actionManagerRef.current.registerWidget('help', HelpWidgetDefinition)
    actionManagerRef.current.registerWidget('tax', TaxWidgetDefinition)
    actionManagerRef.current.registerWidget(
      'reminder',
      ReminderWidgetDefinition
    )
    actionManagerRef.current.registerWidget(
      'comparison',
      ComparisonWidgetDefinition
    )
    actionManagerRef.current.registerWidget('history', HistoryWidgetDefinition)
    actionManagerRef.current.registerWidget('report', ReportWidgetDefinition)
    actionManagerRef.current.registerWidget('search', SearchWidgetDefinition)
    actionManagerRef.current.registerWidget(
      'credit_card',
      CreditCardWidgetDefinition
    )

    actionManagerRef.current.addEventListener((eventType, data) => {
      console.log('ActionManager Event:', eventType, data)

      if (eventType === 'flowCreated') {
        // Use messagesRef.current to access the most current messages state
        const existingMessageIndex = messagesRef.current.findIndex(
          (msg) => msg.flowId === data.flowId
        )
        if (existingMessageIndex === -1) {
          addMessage({
            id: `widget-${data.flowId}`,
            type: 'widget',
            sender: 'ai',
            widgetType: data.widgetType,
            flowId: data.flowId,
            state: data.state,
            timestamp: new Date()
          })
        }
      } else if (eventType === 'flowUpdated') {
        updateMessage(`widget-${data.flowId}`, { state: data.state })
      } else if (eventType === 'flowCompleted') {
        updateMessage(`widget-${data.flowId}`, { isCompleted: true })
        if (data.finalState.actionResult?.action === 'navigate') {
          navigate(createPageUrl(data.finalState.actionResult.page))
        }
      }
    })

    addWelcomeMessage()
    resetProactiveTimer()

    return () => {
      if (actionManagerRef.current) {
        actionManagerRef.current.eventListeners = []
      }
      clearTimeout(proactiveTimer.current)
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message])
  }

  const updateMessage = (messageId, updates) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, ...updates } : msg))
    )
  }

  // Trong hàm addWelcomeMessage, thay đổi id 'welcome' thành giá trị duy nhất
  const addWelcomeMessage = () => {
    addMessage({
      id: `welcome-${Date.now()}`, // Thay id 'welcome' bằng id duy nhất
      type: 'text',
      sender: 'ai',
      content:
        '👋 **Chào mừng đến với AI Assistant!**\n\nTôi có thể giúp bạn với nhiều tác vụ ngân hàng. Hãy thử một trong các kịch bản demo bên dưới hoặc nói chuyện tự nhiên với tôi.',
      timestamp: new Date()
    })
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

      // Phân tích nội dung tin nhắn để kiểm tra yêu cầu chuyển khoản
      if (message.content && typeof message.content === 'string') {
        const content = message.content.toLowerCase()

        // Nếu tin nhắn có từ khóa liên quan đến chuyển khoản
        if (
          (content.includes('chuyển khoản') ||
            content.includes('chuyển tiền')) &&
          !content.includes('thành công') &&
          !content.includes('đã chuyển')
        ) {
          // Khởi tạo widget chuyển khoản
          addMessage({
            id: `transfer-${Date.now()}`,
            type: 'widget',
            sender: 'ai',
            widgetType: 'transfer',
            state: {
              step: 'input_recipient'
            },
            flowId: `flow-${Date.now()}`
          })
          return
        }
      }

      // Xử lý phản hồi sau khi gửi lệnh chuyển khoản
      if (message.content && typeof message.content === 'string') {
        const content = message.content.toLowerCase()

        // Kiểm tra nếu là tin nhắn xác nhận giao dịch thành công
        if (
          content.includes('chuyển khoản thành công') ||
          content.includes('đã chuyển') ||
          content.includes('giao dịch thành công')
        ) {
          // Tìm widget chuyển khoản đang ở trạng thái 'processing'
          const processingWidgetIndex = messages.findIndex(
            (m) =>
              m.type === 'widget' &&
              m.widgetType === 'transfer' &&
              m.state.step === 'processing'
          )

          if (processingWidgetIndex !== -1) {
            const widget = messages[processingWidgetIndex]
            const updatedMessages = [...messages]

            // Cập nhật trạng thái widget thành 'completed'
            updatedMessages[processingWidgetIndex] = {
              ...widget,
              state: {
                ...widget.state,
                step: 'completed',
                transactionId: `TX${Date.now().toString().slice(-8)}`
              }
            }

            setMessages(updatedMessages)
            return
          }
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

    if (message.type === 'widget') {
      return (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className='flex items-start gap-3 mb-4'
        >
          <div className='w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
            <Bot className='w-4 h-4 text-white' />
          </div>
          <div className='flex-1'>
            <WidgetRenderer
              widgetType={message.widgetType}
              state={message.state}
              flowId={message.flowId}
              onAction={handleWidgetAction}
              onSetInputMessage={setInputMessage} // THÊM DÒNG NÀY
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
          <div className='w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0'>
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

  // Complete 30 demo scenarios
  const demoScenarios = [
    // Transfer scenarios (1-5)
    {
      label: 'Chuyển 1,000,000 VND cho Nguyễn Văn A',
      trigger: 'Chuyển 1,000,000 VND cho Nguyễn Văn A',
      category: 'transfer'
    },
    {
      label: 'Tôi muốn chuyển tiền',
      trigger: 'Tôi muốn chuyển tiền',
      category: 'transfer'
    },
    {
      label: 'Chuyển 500k cho Tuấn',
      trigger: 'Chuyển 500k cho Tuấn',
      category: 'transfer'
    },
    {
      label: 'Chuyển 1,000,000 VND sang tài khoản tiết kiệm',
      trigger: 'Chuyển 1,000,000 VND sang tài khoản tiết kiệm',
      category: 'transfer'
    },
    {
      label: 'Tìm giao dịch chuyển khoản cho Nguyễn Văn A gần đây',
      trigger: 'Tìm giao dịch chuyển khoản cho Nguyễn Văn A gần đây',
      category: 'search'
    },

    // Balance & Analysis scenarios (6-10)
    {
      label: 'Số dư tài khoản của tôi là bao nhiêu?',
      trigger: 'Số dư tài khoản của tôi là bao nhiêu?',
      category: 'balance'
    },
    {
      label: 'Cho tôi biết về chi tiêu tháng này',
      trigger: 'Cho tôi biết về chi tiêu tháng này',
      category: 'expense'
    },
    {
      label: 'Chi tiêu của tôi có xu hướng thế nào trong 3 tháng qua?',
      trigger: 'Chi tiêu của tôi có xu hướng thế nào trong 3 tháng qua?',
      category: 'expense'
    },
    {
      label: 'Lịch sử giao dịch 6 tháng qua',
      trigger: 'Lịch sử giao dịch 6 tháng qua',
      category: 'history'
    },
    {
      label: 'Gửi cho tôi báo cáo tài chính tháng này',
      trigger: 'Gửi cho tôi báo cáo tài chính tháng này',
      category: 'report'
    },

    // Savings scenarios (11-15)
    {
      label: 'Tôi muốn tiết kiệm để đi du lịch',
      trigger: 'Tôi muốn tiết kiệm để đi du lịch',
      category: 'savings'
    },
    {
      label: 'Mở sổ tiết kiệm mới',
      trigger: 'Mở sổ tiết kiệm mới',
      category: 'savings'
    },
    {
      label: 'Thiết lập mục tiêu tài chính',
      trigger: 'Thiết lập mục tiêu tài chính',
      category: 'financial_goal'
    },
    {
      label: 'Lãi suất tiết kiệm hiện tại là bao nhiêu?',
      trigger: 'Lãi suất tiết kiệm hiện tại là bao nhiêu?',
      category: 'interest_info'
    },
    {
      label: 'So sánh lãi suất với ngân hàng khác',
      trigger: 'So sánh lãi suất với ngân hàng khác',
      category: 'comparison'
    },

    // Investment & Credit scenarios (16-20)
    {
      label: 'Tôi muốn đầu tư. Bạn gợi ý gì?',
      trigger: 'Tôi muốn đầu tư. Bạn gợi ý gì?',
      category: 'investment'
    },
    {
      label: 'Phân tích rủi ro đầu tư',
      trigger: 'Phân tích rủi ro đầu tư',
      category: 'investment'
    },
    {
      label: 'Điểm tín dụng của tôi là bao nhiêu?',
      trigger: 'Điểm tín dụng của tôi là bao nhiêu?',
      category: 'credit_score'
    },
    {
      label: 'Làm thế nào để cải thiện điểm tín dụng?',
      trigger: 'Làm thế nào để cải thiện điểm tín dụng?',
      category: 'credit_score'
    },
    {
      label: 'Đăng ký thẻ tín dụng mới',
      trigger: 'Đăng ký thẻ tín dụng mới',
      category: 'credit_card'
    },

    // Bills & Loans scenarios (21-25)
    {
      label: 'Giúp tôi thiết lập thanh toán hóa đơn tự động',
      trigger: 'Giúp tôi thiết lập thanh toán hóa đơn tự động',
      category: 'bill_payment'
    },
    {
      label: 'Nhắc tôi thanh toán hóa đơn điện vào 25/07',
      trigger: 'Nhắc tôi thanh toán hóa đơn điện vào 25/07',
      category: 'reminder'
    },
    {
      label: 'Tôi cần vay tiền. Có lựa chọn nào không?',
      trigger: 'Tôi cần vay tiền. Có lựa chọn nào không?',
      category: 'loan'
    },
    {
      label: 'Tôi cần tư vấn về thuế thu nhập cá nhân',
      trigger: 'Tôi cần tư vấn về thuế thu nhập cá nhân',
      category: 'tax'
    },
    {
      label: 'Tôi cần hỗ trợ tài chính khẩn cấp',
      trigger: 'Tôi cần hỗ trợ tài chính khẩn cấp',
      category: 'emergency'
    },

    // Budget & Management scenarios (26-30)
    {
      label: 'Tôi muốn đặt ngân sách cho mua sắm',
      trigger: 'Tôi muốn đặt ngân sách cho mua sắm',
      category: 'budget'
    },
    {
      label: 'Cảnh báo giao dịch bất thường',
      trigger: 'Cảnh báo giao dịch bất thường',
      category: 'security'
    },
    {
      label: 'Kích hoạt ưu đãi sinh nhật',
      trigger: 'Kích hoạt ưu đãi sinh nhật',
      category: 'promotion'
    },
    {
      label: 'Tư vấn sản phẩm bảo hiểm',
      trigger: 'Tư vấn sản phẩm bảo hiểm',
      category: 'insurance'
    },
    {
      label: 'Thông tin lãi suất mới nhất',
      trigger: 'Thông tin lãi suất mới nhất',
      category: 'interest_info'
    }
  ]

  // Group scenarios by category for better UX
  const groupedScenarios = demoScenarios.reduce((acc, scenario) => {
    const category = scenario.category || 'Khác'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(scenario)
    return acc
  }, {})

  const categoryLabels = {
    transfer: '💸 Chuyển tiền',
    balance: '💰 Số dư & Tài khoản',
    expense: '📊 Chi tiêu & Phân tích',
    savings: '🎯 Tiết kiệm',
    investment: '📈 Đầu tư',
    credit_score: '⭐ Tín dụng',
    bill_payment: '💡 Hóa đơn',
    loan: '🏦 Vay vốn',
    budget: '💰 Ngân sách',
    financial_goal: '🎯 Mục tiêu tài chính',
    comparison: '🆚 So sánh',
    reminder: '🔔 Nhắc nhở',
    search: '🔍 Tìm kiếm',
    history: '📜 Lịch sử',
    report: '📄 Báo cáo',
    security: '🛡️ Bảo mật',
    promotion: '🎉 Ưu đãi',
    insurance: '👨‍⚕️ Bảo hiểm',
    credit_card: '💳 Thẻ tín dụng',
    tax: '🧾 Thuế',
    emergency: '🆘 Khẩn cấp',
    help: '❓ Trợ giúp',
    interest_info: '📈 Thông tin Lãi suất',
    other: '🔧 Khác'
  }

  // Thêm nút test trong AIChat.jsx để gửi cấu trúc JSON test
  const testSendStructuredData = () => {
    if (sendVoiceChatMessageRef.current) {
      console.log('Sending structured data to LiveKit Agent...')

      const testData = {
        action: 'transfer_money',
        parameters: {
          recipientName: 'Nguyễn Văn A',
          recipientAccount: '19001234567',
          amount: 1000000
        },
        requestId: Date.now().toString()
      }

      sendVoiceChatMessageRef.current(testData)

      // Thêm message dưới dạng processing để chờ phản hồi
      addMessage({
        id: `test-${Date.now()}`,
        type: 'widget',
        sender: 'ai',
        widgetType: 'transfer',
        state: {
          step: 'processing',
          recipient: {
            name: 'Nguyễn Văn A',
            accountNumber: '19001234567'
          },
          amount: 1000000
        },
        flowId: `flow-${Date.now()}`
      })
    }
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

        // SỬA: Sử dụng transaction_id từ backend làm flowId
        const flowId = transactionId

        // Trước khi thêm widget, tạo flow với ActionManager
        if (actionManagerRef.current) {
          // Tạo flow với flowId = transaction_id từ backend
          actionManagerRef.current.createFlow('transfer', flowId, {
            step: 'confirm',
            recipient: {
              name: params.receiver || 'Người nhận không xác định',
              accountNumber: params.accountNumber || '(Không có số tài khoản)'
            },
            amount: params.amount || 0,
            description: params.description || '',
            transactionId: transactionId // Lưu backend transaction_id
          })

          console.log(
            `Created ActionManager flow with backend transaction_id: ${flowId}`
          )
        }

        // Thêm widget vào UI với transaction_id từ backend
        addMessage({
          id: `widget-${flowId}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'transfer',
          flowId, // flowId = backend transaction_id
          state: {
            step: 'confirm',
            recipient: {
              name: params.receiver || 'Người nhận không xác định',
              accountNumber: params.accountNumber || '(Không có số tài khoản)'
            },
            amount: params.amount || 0,
            description: params.description || '',
            transactionId: transactionId // Lưu backend transaction_id vào state
          }
        })

        console.log(
          `Added widget message with backend transaction_id: ${flowId}`
        )
      }
    }

    window.addEventListener('livekit-rpc-transaction', handleRpcTransaction)

    return () => {
      window.removeEventListener(
        'livekit-rpc-transaction',
        handleRpcTransaction
      )
    }
  }, [])

  // Thêm useEffect này vào AIChat.jsx

  useEffect(() => {
    console.log('🎧 Setting up livekit-transaction-completed listener')

    const handleTransactionCompleted = (event) => {
      const { transactionId, status, data } = event.detail
      console.log('🎯 Received doneTransaction metadata:', event.detail)

      // SỬA: Sử dụng messagesRef.current thay vì messages
      const widgetIndex = messagesRef.current.findIndex(
        (m) =>
          m.type === 'widget' &&
          m.widgetType === 'transfer' &&
          m.state?.transactionId === transactionId
      )

      console.log(
        `🔍 Widget search result: index ${widgetIndex} for transaction_id ${transactionId}`
      )
      console.log(
        '📋 Current widgets in messagesRef:',
        messagesRef.current
          .filter((m) => m.type === 'widget')
          .map((w) => ({
            id: w.id,
            flowId: w.flowId,
            transactionId: w.state?.transactionId,
            step: w.state?.step,
            recipientName: w.state?.recipient?.name
          }))
      )

      if (widgetIndex !== -1) {
        const currentWidget = messagesRef.current[widgetIndex]
        console.log(`✅ Found widget for transaction ${transactionId}:`, {
          id: currentWidget.id,
          currentStep: currentWidget.state.step,
          flowId: currentWidget.flowId
        })

        // Cập nhật widget sang completed - MERGE data thay vì replace
        setMessages((prev) => {
          const updated = [...prev]
          updated[widgetIndex] = {
            ...updated[widgetIndex],
            state: {
              ...updated[widgetIndex].state, // Giữ tất cả data cũ
              step: 'completed', // Chỉ update step
              completedAt: new Date().toISOString(),
              backendData: data, // Thêm data từ backend
              // Merge recipient info if provided
              recipient: {
                ...updated[widgetIndex].state.recipient,
                ...(data?.receiver && { name: data.receiver }),
                ...(data?.receiver_account_number && {
                  accountNumber: data.receiver_account_number
                })
              },
              // Update amount if provided
              ...(data?.amount && { amount: data.amount }),
              // Update description if provided
              ...(data?.description && { description: data.description })
            }
          }

          console.log(`🎉 Updated widget ${transactionId} to completed state`)
          console.log('📊 New widget state:', updated[widgetIndex].state)
          return updated
        })
      } else {
        console.error(
          `❌ Widget not found for transaction_id: ${transactionId}`
        )
        console.log(
          '📋 Available widgets:',
          messagesRef.current
            .filter((m) => m.type === 'widget')
            .map((w) => ({
              id: w.id,
              flowId: w.flowId,
              transactionId: w.state?.transactionId,
              step: w.state?.step
            }))
        )

        // TRY FALLBACK: Tìm theo flowId nếu không tìm thấy theo transactionId
        const fallbackWidgetIndex = messagesRef.current.findIndex(
          (m) => m.type === 'widget' && m.flowId === transactionId
        )

        if (fallbackWidgetIndex !== -1) {
          console.log(`🔧 Found widget by flowId, updating anyway`)
          setMessages((prev) => {
            const updated = [...prev]
            updated[fallbackWidgetIndex] = {
              ...updated[fallbackWidgetIndex],
              state: {
                ...updated[fallbackWidgetIndex].state,
                step: 'completed',
                completedAt: new Date().toISOString(),
                backendData: data,
                transactionId: transactionId // Ensure transactionId is set
              }
            }
            return updated
          })
        }
      }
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
      const { resolve } = event.detail
      const flowId = `ekyc-flow-${Date.now()}`
      // Hàm xóa widget khỏi messages
      const removeSelf = () => {
        setMessages((prev) => prev.filter((msg) => msg.flowId !== flowId))
      }
      setMessages((prev) => [
        ...prev,
        {
          id: flowId,
          type: 'widget',
          sender: 'ai',
          widgetType: 'ekycCamera',
          flowId,
          state: { resolve, removeSelf },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener('livekit-show-ekyc-widget', handleShowEkycWidget)
    return () =>
      window.removeEventListener(
        'livekit-show-ekyc-widget',
        handleShowEkycWidget
      )
  }, [])

  // THÊM: Xử lý event hiển thị hóa đơn chưa thanh toán
  useEffect(() => {
    const handleShowUnpaidInvoice = (event) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `unpaid-invoice-${Date.now()}`,
          type: 'widget',
          sender: 'ai',
          widgetType: 'unpaidInvoice',
          flowId: `unpaid-invoice-flow-${Date.now()}`,
          state: {
            invoices: event.detail.invoices,
            action: event.detail.action
          },
          timestamp: new Date()
        }
      ])
    }
    window.addEventListener(
      'livekit-show-unpaid-invoice',
      handleShowUnpaidInvoice
    )
    return () =>
      window.removeEventListener(
        'livekit-show-unpaid-invoice',
        handleShowUnpaidInvoice
      )
  }, [])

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

  return (
    <div className='flex flex-col h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20'>
      <header className='glass-effect border-b border-white/20 px-4 py-3 flex items-center gap-3 z-10'>
        <Link
          to={createPageUrl('Dashboard')}
          className='p-2 hover:bg-gray-100 rounded-full'
        >
          <ArrowLeft className='w-5 h-5 text-gray-600' />
        </Link>
        <div className='w-10 h-10 gold-gradient rounded-full flex items-center justify-center'>
          <Bot className='w-6 h-6 text-white' />
        </div>
        <div className='flex-1'>
          <h1 className='text-lg font-semibold text-gray-900'>AI Assistant</h1>
          <p className='text-sm text-gray-500'>Trợ lý tài chính thông minh</p>
        </div>
        <div className='flex items-center gap-2'>
          {isVoiceConnected && (
            <div className='flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs'>
              <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
              Voice
            </div>
          )}
          <Button variant='outline' size='icon'>
            <Mic className='w-4 h-4' />
          </Button>
        </div>
      </header>

      <main className='flex-1 overflow-y-auto px-4 py-4'>
        {/* LiveKitVoiceRoom với cả 3 prop */}
        <LiveKitVoiceRoom
          onConnectionChange={setIsVoiceConnected}
          onMessageReceived={handleVoiceAssistantMessage}
          sendMessageRef={sendVoiceChatMessageRef}
          handleSendMessage={handleSendMessage}
          addMessage={addMessage} // THÊM DÒNG NÀY
          onTranscriptReceived={handleTranscriptMessage}
        />

        <AnimatePresence>{messages.map(renderMessage)}</AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='flex items-start gap-3 mb-4'
          >
            <div className='w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
              <Bot className='w-4 h-4 text-white' />
            </div>
            <div className='bg-white shadow-sm rounded-2xl p-4 flex items-center gap-2'>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce'></div>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.2s]'></div>
              <div className='w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.4s]'></div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </main>

      <footer className='glass-effect border-t border-white/20 px-4 py-3 space-y-3'>
        <div className='max-h-32 overflow-y-auto'>
          {Object.entries(groupedScenarios).map(([category, scenarios]) => (
            <div key={category} className='mb-3'>
              <h6 className='text-xs font-semibold text-gray-600 mb-1 px-2'>
                {categoryLabels[category] || category}
              </h6>
              <div className='flex gap-2 overflow-x-auto pb-1'>
                {scenarios.slice(0, 3).map((scenario, index) => (
                  <Button
                    key={`${category}-${index}`}
                    variant='outline'
                    size='sm'
                    className='flex-shrink-0 text-xs whitespace-nowrap bg-white/80 border-gray-300 hover:bg-white'
                    onClick={() => processUserInput(scenario.trigger)}
                  >
                    <Sparkles className='w-3 h-3 mr-1 text-yellow-500' />
                    {scenario.label.length > 25
                      ? scenario.label.substring(0, 25) + '...'
                      : scenario.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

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
            className='flex-1 bg-white/90'
            disabled={isLoading}
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isLoading}
            className='gold-gradient text-white px-6'
          >
            <Send className='w-5 h-5' />
          </Button>
        </div>
      </footer>
      <AccountSelectionModal />
    </div>
  )
}
