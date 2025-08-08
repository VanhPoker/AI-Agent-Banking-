import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, ArrowLeft, Mic, Sparkles, Phone, PhoneOff, MessageCircle, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

// Import LiveKit components
import { 
  LiveKitRoom, 
  AudioTrack, 
  useVoiceAssistant,
  BarVisualizer,
  DisconnectButton,
  useDataChannel,
  useRoomContext,
  useLocalParticipant,
  useParticipants,
  useConnectionState
} from '@livekit/components-react';
import { DataPacket_Kind, ConnectionState } from 'livekit-client';
import { supabase } from '@/integrations/supabase/client';

// Import AI Agent System
import ActionManager from '../components/ai/core/ActionManager';
import { TransferWidgetDefinition } from '../components/ai/core/TransferWidget';
import { BalanceWidgetDefinition } from '../components/ai/core/BalanceWidget';
import { ExpenseWidgetDefinition } from '../components/ai/core/ExpenseWidget';
import { SavingsWidgetDefinition } from '../components/ai/core/SavingsWidget';
import { CreditScoreWidgetDefinition } from '../components/ai/core/CreditScoreWidget';
import { InvestmentWidgetDefinition } from '../components/ai/core/InvestmentWidget';
import { BillPaymentWidgetDefinition } from '../components/ai/core/BillPaymentWidget';
import { LoanWidgetDefinition } from '../components/ai/core/LoanWidget';
import { BudgetWidgetDefinition } from '../components/ai/core/BudgetWidget';
import { FinancialGoalWidgetDefinition } from '../components/ai/core/FinancialGoalWidget';
import { InterestInfoWidgetDefinition } from '../components/ai/core/InterestInfoWidget';
import { EmergencyWidgetDefinition } from '../components/ai/core/EmergencyWidget';
import { SecurityWidgetDefinition } from '../components/ai/core/SecurityWidget';
import { PromotionWidgetDefinition } from '../components/ai/core/PromotionWidget';
import { InsuranceWidgetDefinition } from '../components/ai/core/InsuranceWidget';
import { HelpWidgetDefinition } from '../components/ai/core/HelpWidget';
import { TaxWidgetDefinition } from '../components/ai/core/TaxWidget';
import { ReminderWidgetDefinition } from '../components/ai/core/ReminderWidget';
import { ComparisonWidgetDefinition } from '../components/ai/core/ComparisonWidget';
import { HistoryWidgetDefinition } from '../components/ai/core/HistoryWidget';
import { ReportWidgetDefinition } from '../components/ai/core/ReportWidget';
import { SearchWidgetDefinition } from '../components/ai/core/SearchWidget';
import { CreditCardWidgetDefinition } from '../components/ai/core/CreditCardWidget';
import WidgetRenderer from '../components/ai/widgets/WidgetRenderer';

// LiveKit stream topic for tool calls
const TOOL_CALL_TOPIC = 'tool-calls';
const CHAT_MESSAGE_TOPIC = 'chat-messages';

/**
 * LiveKit Voice Chat Component (integrated)
 */
function LiveKitVoiceSection({ 
  onConnectionChange, 
  onMessageReceived, 
  sendMessageRef,
  onToolCall,
  actionManagerRef 
}) {
  const [token, setToken] = useState(null);
  const [wsUrl, setWsUrl] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  
  const generateToken = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const roomName = 'ai-assistant-room';
      const participantName = `user_${Math.random().toString(36).substr(2, 9)}`;

      const { data, error } = await supabase.functions.invoke('livekit-token', {
        body: { roomName, participantName }
      });

      if (error) throw error;

      setToken(data.token);
      setWsUrl(data.wsUrl);
      
    } catch (err) {
      console.error('Error generating token:', err);
      setError('Không thể kết nối voice chat: ' + err.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setToken(null);
    setWsUrl(null);
    onConnectionChange?.(false);
  };

  if (!token) {
    return (
      <div className="p-4 bg-white/90 rounded-lg border border-gray-200 mb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">Voice Chat</span>
        </div>
        
        {error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
            {error}
          </div>
        )}

        <Button 
          onClick={generateToken} 
          disabled={isConnecting}
          className="w-full bg-green-500 hover:bg-green-600 text-white"
        >
          {isConnecting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Đang kết nối...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Tham gia Voice Chat
            </div>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="mb-4">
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
        <VoiceAssistantWidget 
          onDisconnect={handleDisconnect} 
          onMessageReceived={onMessageReceived}
          sendMessageRef={sendMessageRef}
          onToolCall={onToolCall}
          actionManagerRef={actionManagerRef}
        />
      </LiveKitRoom>
    </div>
  );
}

/**
 * Voice Assistant Widget with Tool Integration
 */
function VoiceAssistantWidget({ 
  onDisconnect, 
  onMessageReceived, 
  sendMessageRef,
  onToolCall,
  actionManagerRef 
}) {
  const { state, audioTrack } = useVoiceAssistant();
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  const room = useRoomContext();
  const connectionState = useConnectionState();
  const { localParticipant } = useLocalParticipant();
  const { participants = [] } = useParticipants();
  const messagesEndRef = useRef(null);

  // Check if bot participant exists
  const botExists = participants.some(p => p.identity === 'bot_ai');

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle LiveKit data channels for tool calls and messages
  useEffect(() => {
    if (!room) return;

    const handleDataReceived = async (payload, participant) => {
      try {
        const data = JSON.parse(new TextDecoder().decode(payload));
        console.log('Received LiveKit data:', data);
        
        if (data.type === 'tool_call') {
          // Handle tool calls from AI agent
          console.log('Tool call received:', data);
          if (onToolCall && actionManagerRef?.current) {
            const result = await onToolCall({
              type: 'TOOL_CALL',
              payload: {
                toolName: data.tool_name,
                arguments: data.arguments,
                callId: data.call_id
              }
            });
            
            // Send tool result back to agent
            sendToolResult(data.call_id, result);
          }
        } else if (data.type === 'chat_message') {
          // Handle regular chat messages
          const message = {
            id: Date.now(),
            sender: participant.identity,
            content: data.message,
            timestamp: new Date()
          };
          
          setMessages(prev => [...prev, message]);
          onMessageReceived?.(message);
        }
      } catch (err) {
        console.error('Error parsing LiveKit data:', err);
      }
    };
    
    room.on('DataReceived', handleDataReceived);
    return () => {
      room.off('DataReceived', handleDataReceived);
    };
  }, [room, onToolCall, onMessageReceived, actionManagerRef]);

  // Send tool result back to LiveKit agent
  const sendToolResult = (callId, result) => {
    if (!localParticipant) return;
    
    const toolResult = {
      type: 'tool_result',
      call_id: callId,
      result: result
    };
    
    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(toolResult));
    localParticipant.publishData(data, DataPacket_Kind.RELIABLE, [TOOL_CALL_TOPIC]);
  };

  // Send message function - integrated with widget actions
  const sendMessage = async (msg, isWidgetAction = false) => {
    const messageToSend = msg || messageInput;
    if (!messageToSend.trim() || isSending || !localParticipant) return false;
    
    setIsSending(true);
    
    // Add user message to local chat
    if (!isWidgetAction) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'me',
        content: messageToSend,
        timestamp: new Date()
      }]);
      setMessageInput('');
    }
    
    try {
      // Send to LiveKit room
      const messageData = {
        type: isWidgetAction ? 'widget_action' : 'chat_message',
        message: messageToSend,
        sender: localParticipant.identity,
        timestamp: new Date().toISOString()
      };
      
      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(messageData));
      await localParticipant.publishData(
        data, 
        DataPacket_Kind.RELIABLE, 
        [CHAT_MESSAGE_TOPIC]
      );
      
      console.log('Message sent to LiveKit:', messageData);
      return true;
    } catch (error) {
      console.error('Error sending message to LiveKit:', error);
      return false;
    } finally {
      setIsSending(false);
    }
  };
  
  // Register sendMessage function with the ref
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = sendMessage;
    }
  }, [sendMessageRef, localParticipant]);

  return (
    <div className="p-4 bg-white/90 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-gray-700">Voice Chat Đã Kết Nối</span>
          {botExists && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
              AI Online
            </span>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={() => setShowChat(!showChat)}
            variant="outline" 
            size="sm"
            className="border-blue-200 hover:bg-blue-50"
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button
            onClick={onDisconnect}
            variant="outline" 
            size="sm"
            className="text-red-500 border-red-200 hover:bg-red-50"
          >
            <PhoneOff className="w-4 h-4 mr-1" />
            Thoát
          </Button>
        </div>
      </div>

      {/* Audio visualizer */}
      <div className="flex items-center justify-center py-4">
        <div className="flex items-center gap-2">
          <Mic className="w-5 h-5 text-green-500" />
          {audioTrack && (
            <div className="w-32 h-8">
              <BarVisualizer 
                trackRef={audioTrack} 
                barCount={20}
                options={{ minHeight: 4, maxHeight: 32 }}
              />
            </div>
          )}
          <div className="text-xs text-gray-500 ml-2">
            {state === 'listening' && '🎧 Đang nghe...'}
            {state === 'thinking' && '🤔 Đang xử lý...'}
            {state === 'speaking' && '🗣️ Đang nói...'}
            {state === 'idle' && '⏸️ Chờ...'}
          </div>
        </div>
      </div>
      
      {/* Chat section */}
      {showChat && (
        <div className="mt-3 border-t border-gray-200 pt-3">
          <div className="max-h-48 overflow-y-auto mb-2 space-y-3">
            {messages.length === 0 ? (
              <p className="text-xs text-gray-500 text-center italic">Chưa có tin nhắn</p>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] ${msg.sender === 'me' ? 'order-1' : 'order-2'}`}>
                    <div className={`px-3 py-2 rounded-2xl shadow-sm break-words ${
                      msg.sender === 'me' 
                        ? 'bg-blue-500 text-white rounded-br-md' 
                        : 'bg-gray-100 text-gray-900 rounded-bl-md'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                        {msg.content}
                      </p>
                    </div>
                    <div className={`text-xs text-gray-400 mt-1 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                      {msg.timestamp ? msg.timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : ''}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-2">
            <Input
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Nhập tin nhắn..."
              disabled={isSending}
              className="flex-1"
            />
            <Button 
              onClick={() => sendMessage()}
              size="sm"
              disabled={!messageInput.trim() || isSending}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      <div className="text-xs text-gray-500 text-center mt-3">
        💡 Nói chuyện trực tiếp với AI Assistant qua voice chat
      </div>

      {/* Hidden audio component */}
      {audioTrack && <AudioTrack trackRef={audioTrack} />}
    </div>
  );
}

/**
 * Main AIChat Component with integrated LiveKit
 */
export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesRef = useRef(messages);
  const actionManagerRef = useRef(null);
  const voiceSendMessageRef = useRef(null);
  const navigate = useNavigate();
  const proactiveTimer = useRef(null);

  // Effect to keep messagesRef updated
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const resetProactiveTimer = () => {
    clearTimeout(proactiveTimer.current);
    proactiveTimer.current = setTimeout(() => {
      showProactiveSuggestion();
    }, 20000);
  };
  
  const showProactiveSuggestion = () => {
    if (messagesRef.current.length === 0 || messagesRef.current[messagesRef.current.length - 1].sender === 'user') {
      const suggestions = [
        { trigger: 'Kích hoạt ưu đãi sinh nhật', category: 'promotion'},
        { trigger: 'Bạn đã nghĩ đến việc đầu tư chưa?', category: 'investment'},
        { trigger: 'Cùng đặt mục tiêu tiết kiệm nhé?', category: 'savings'}
      ];
      const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
      
      addMessage({
          id: `proactive-${Date.now()}`,
          sender: 'ai',
          type: 'text',
          content: '💡 **Gợi ý:** ' + randomSuggestion.trigger,
          timestamp: new Date()
      });
      
      processUserInput(randomSuggestion.trigger, 'PROACTIVE');
    }
  };

  // Initialize Action Manager
  useEffect(() => {
    actionManagerRef.current = new ActionManager();
    
    // Register ALL widgets
    const widgets = [
      ['transfer', TransferWidgetDefinition],
      ['balance', BalanceWidgetDefinition],
      ['expense', ExpenseWidgetDefinition],
      ['savings', SavingsWidgetDefinition],
      ['credit_score', CreditScoreWidgetDefinition],
      ['investment', InvestmentWidgetDefinition],
      ['bill_payment', BillPaymentWidgetDefinition],
      ['loan', LoanWidgetDefinition],
      ['budget', BudgetWidgetDefinition],
      ['financial_goal', FinancialGoalWidgetDefinition],
      ['interest_info', InterestInfoWidgetDefinition],
      ['emergency', EmergencyWidgetDefinition],
      ['security', SecurityWidgetDefinition],
      ['promotion', PromotionWidgetDefinition],
      ['insurance', InsuranceWidgetDefinition],
      ['help', HelpWidgetDefinition],
      ['tax', TaxWidgetDefinition],
      ['reminder', ReminderWidgetDefinition],
      ['comparison', ComparisonWidgetDefinition],
      ['history', HistoryWidgetDefinition],
      ['report', ReportWidgetDefinition],
      ['search', SearchWidgetDefinition],
      ['credit_card', CreditCardWidgetDefinition]
    ];

    widgets.forEach(([key, definition]) => {
      actionManagerRef.current.registerWidget(key, definition);
    });
    
    actionManagerRef.current.addEventListener((eventType, data) => {
      console.log('ActionManager Event:', eventType, data);
      
      if (eventType === 'flowCreated') {
        const existingMessageIndex = messagesRef.current.findIndex(msg => msg.flowId === data.flowId);
        if (existingMessageIndex === -1) {
            addMessage({
              id: `widget-${data.flowId}`,
              type: 'widget',
              sender: 'ai',
              widgetType: data.widgetType,
              flowId: data.flowId,
              state: data.state,
              timestamp: new Date()
            });
        }
      } else if (eventType === 'flowUpdated') {
        updateMessage(`widget-${data.flowId}`, { state: data.state });
      } else if (eventType === 'flowCompleted') {
        updateMessage(`widget-${data.flowId}`, { isCompleted: true });
        if (data.finalState.actionResult?.action === 'navigate') {
            navigate(createPageUrl(data.finalState.actionResult.page));
        }
      }
    });

    addWelcomeMessage();
    resetProactiveTimer();

    return () => {
      if (actionManagerRef.current) {
        actionManagerRef.current.eventListeners = [];
      }
      clearTimeout(proactiveTimer.current);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (message) => {
    setMessages(prev => [...prev, message]);
  };

  const updateMessage = (messageId, updates) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, ...updates } : msg
    ));
  };
  
  const addWelcomeMessage = () => {
     addMessage({
      id: 'welcome',
      type: 'text',
      sender: 'ai',
      content: '👋 **Chào mừng đến với AI Assistant!**\n\nTôi có thể giúp bạn với nhiều tác vụ ngân hàng. Hãy thử voice chat hoặc các kịch bản demo bên dưới.',
      timestamp: new Date()
    });
  }

  // Handle LiveKit tool calls
  const handleLiveKitToolCall = async (toolCallData) => {
    console.log('LiveKit tool call received:', toolCallData);
    
    if (!actionManagerRef.current) return { success: false, error: 'ActionManager not initialized' };
    
    try {
      setIsLoading(true);
      
      // Map tool call to action
      const actionData = {
        type: 'TOOL_CALL',
        payload: {
          toolName: toolCallData.payload.toolName,
          arguments: toolCallData.payload.arguments
        },
        source: 'LIVEKIT_TOOL'
      };
      
      const result = await actionManagerRef.current.processAction(actionData);
      console.log('Tool call processed:', result);
      
      if (result?.actionResult?.action === 'navigate') {
        navigate(createPageUrl(result.actionResult.page));
      }

      return { success: true, result };
    } catch (error) {
      console.error('Tool call processing error:', error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const handleAIAction = async (actionData) => {
    if (!actionManagerRef.current) return;
    try {
      setIsLoading(true);
      const result = await actionManagerRef.current.processAction(actionData);
      console.log('Action processed:', result);
      
      // Send widget action to LiveKit if voice is connected
      if (isVoiceConnected && voiceSendMessageRef.current) {
        const widgetMessage = `Đã thực hiện: ${actionData.payload?.intent || 'Hành động'}`;
        voiceSendMessageRef.current(widgetMessage, true);
      }
      
      if (result?.actionResult?.action === 'navigate') {
        navigate(createPageUrl(result.actionResult.page));
      }

      if (result && !result.success && result.error) {
         addMessage({
            id: Date.now(),
            type: 'text', 
            sender: 'ai',
            content: `⚠️ **Lỗi**: ${result.error}`,
            timestamp: new Date()
          });
      }
    } catch (error) {
      console.error('Action processing error:', error);
      addMessage({
        id: Date.now(),
        type: 'text', 
        sender: 'ai',
        content: `❌ **Lỗi hệ thống**: ${error.message}`,
        timestamp: new Date()
      });
    } finally {
        setIsLoading(false);
    }
  };

  const handleWidgetAction = (actionData) => {
    console.log('Widget Action received in AIChat:', actionData);
    return handleAIAction(actionData);
  };

  const processUserInput = async (input, source = 'CHAT') => {
    resetProactiveTimer();
    if (isLoading) return;
    
    if(source !== 'PROACTIVE') {
        addMessage({
          id: Date.now(),
          sender: 'user',
          type: 'text',
          content: input,
          timestamp: new Date()
        });
    }
    
    // Send to LiveKit if connected
    if (isVoiceConnected && voiceSendMessageRef.current && source === 'CHAT') {
      voiceSendMessageRef.current(input, false);
    }
    
    await handleAIAction({
      type: 'NEW_INTENT',
      payload: { intent: input, triggerText: input },
      source
    });
  };

  const handleSendMessage = (message = inputMessage) => {
    if (!message.trim() || isLoading) return;
    setInputMessage('');
    processUserInput(message, 'CHAT');
  };

  const handleVoiceMessage = (message) => {
    console.log('Voice message received:', message);
    addMessage({
      id: Date.now(),
      sender: 'ai',
      type: 'text',
      content: message.content,
      timestamp: new Date()
    });
  };

  const renderMessage = (message) => {
    const isUser = message.sender === 'user';

    if (message.type === 'widget') {
      return (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 mb-4"
        >
          <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <WidgetRenderer
                widgetType={message.widgetType}
                state={message.state}
                flowId={message.flowId}
                onAction={handleWidgetAction}
            />
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        key={message.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : ''}`}
      >
        {!isUser && (
            <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
            </div>
        )}
        <div className={`max-w-xs lg:max-w-md ${isUser ? 'text-right' : ''}`}>
          <div className={`rounded-2xl p-3 ${isUser ? 'bg-blue-500 text-white' : 'bg-white shadow-sm'}`}>
            <div className="whitespace-pre-wrap text-sm" dangerouslySetInnerHTML={{ __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          </div>
        </div>
      </motion.div>
    );
  };
  
  // Complete 30 demo scenarios
  const demoScenarios = [
    // Transfer scenarios (1-5)
    { label: "Chuyển 1,000,000 VND cho Nguyễn Văn A", trigger: "Chuyển 1,000,000 VND cho Nguyễn Văn A", category: "transfer" },
    { label: "Tôi muốn chuyển tiền", trigger: "Tôi muốn chuyển tiền", category: "transfer" },
    { label: "Chuyển 500k cho Tuấn", trigger: "Chuyển 500k cho Tuấn", category: "transfer" },
    { label: "Chuyển 1,000,000 VND sang tài khoản tiết kiệm", trigger: "Chuyển 1,000,000 VND sang tài khoản tiết kiệm", category: "transfer" },
    { label: "Tìm giao dịch chuyển khoản cho Nguyễn Văn A gần đây", trigger: "Tìm giao dịch chuyển khoản cho Nguyễn Văn A gần đây", category: "search" },
    
    // Balance & Analysis scenarios (6-10)
    { label: "Số dư tài khoản của tôi là bao nhiêu?", trigger: "Số dư tài khoản của tôi là bao nhiêu?", category: "balance" },
    { label: "Cho tôi biết về chi tiêu tháng này", trigger: "Cho tôi biết về chi tiêu tháng này", category: "expense" },
    { label: "Chi tiêu của tôi có xu hướng thế nào trong 3 tháng qua?", trigger: "Chi tiêu của tôi có xu hướng thế nào trong 3 tháng qua?", category: "expense" },
    { label: "Lịch sử giao dịch 6 tháng qua", trigger: "Lịch sử giao dịch 6 tháng qua", category: "history" },
    { label: "Gửi cho tôi báo cáo tài chính tháng này", trigger: "Gửi cho tôi báo cáo tài chính tháng này", category: "report" },
    
    // Savings scenarios (11-15)
    { label: "Tôi muốn tiết kiệm để đi du lịch", trigger: "Tôi muốn tiết kiệm để đi du lịch", category: "savings" },
    { label: "Mở sổ tiết kiệm mới", trigger: "Mở sổ tiết kiệm mới", category: "savings" },
    { label: "Thiết lập mục tiêu tài chính", trigger: "Thiết lập mục tiêu tài chính", category: "financial_goal" },
    { label: "Lãi suất tiết kiệm hiện tại là bao nhiêu?", trigger: "Lãi suất tiết kiệm hiện tại là bao nhiêu?", category: "interest_info" },
    { label: "So sánh lãi suất với ngân hàng khác", trigger: "So sánh lãi suất với ngân hàng khác", category: "comparison" },
    
    // Investment & Credit scenarios (16-20)
    { label: "Tôi muốn đầu tư. Bạn gợi ý gì?", trigger: "Tôi muốn đầu tư. Bạn gợi ý gì?", category: "investment" },
    { label: "Phân tích rủi ro đầu tư", trigger: "Phân tích rủi ro đầu tư", category: "investment" },
    { label: "Điểm tín dụng của tôi là bao nhiêu?", trigger: "Điểm tín dụng của tôi là bao nhiêu?", category: "credit_score" },
    { label: "Làm thế nào để cải thiện điểm tín dụng?", trigger: "Làm thế nào để cải thiện điểm tín dụng?", category: "credit_score" },
    { label: "Đăng ký thẻ tín dụng mới", trigger: "Đăng ký thẻ tín dụng mới", category: "credit_card" },
    
    // Bills & Loans scenarios (21-25) 
    { label: "Giúp tôi thiết lập thanh toán hóa đơn tự động", trigger: "Giúp tôi thiết lập thanh toán hóa đơn tự động", category: "bill_payment" },
    { label: "Nhắc tôi thanh toán hóa đơn điện vào 25/07", trigger: "Nhắc tôi thanh toán hóa đơn điện vào 25/07", category: "reminder" },
    { label: "Tôi cần vay tiền. Có lựa chọn nào không?", trigger: "Tôi cần vay tiền. Có lựa chọn nào không?", category: "loan" },
    { label: "Tôi cần tư vấn về thuế thu nhập cá nhân", trigger: "Tôi cần tư vấn về thuế thu nhập cá nhân", category: "tax" },
    { label: "Tôi cần hỗ trợ tài chính khẩn cấp", trigger: "Tôi cần hỗ trợ tài chính khẩn cấp", category: "emergency" },
    
    // Budget & Management scenarios (26-30)
    { label: "Tôi muốn đặt ngân sách cho mua sắm", trigger: "Tôi muốn đặt ngân sách cho mua sắm", category: "budget" },
    { label: "Cảnh báo giao dịch bất thường", trigger: "Cảnh báo giao dịch bất thường", category: "security" },
    { label: "Kích hoạt ưu đãi sinh nhật", trigger: "Kích hoạt ưu đãi sinh nhật", category: "promotion" },
    { label: "Tư vấn sản phẩm bảo hiểm", trigger: "Tư vấn sản phẩm bảo hiểm", category: "insurance" },
    { label: "Thông tin lãi suất mới nhất", trigger: "Thông tin lãi suất mới nhất", category: "interest_info" }
  ];

  // Group scenarios by category for better UX
  const groupedScenarios = demoScenarios.reduce((acc, scenario) => {
    const category = scenario.category || 'Khác';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(scenario);
    return acc;
  }, {});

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
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20">
      <header className="glass-effect border-b border-white/20 px-4 py-3 flex items-center gap-3 z-10">
        <Link to={createPageUrl("Dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
          <p className="text-sm text-gray-500">Trợ lý tài chính thông minh với Voice Chat</p>
        </div>
        <div className="flex items-center gap-2">
          {isVoiceConnected && (
            <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Voice
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4">
        {/* LiveKit Voice Room - Always at top */}
        <LiveKitVoiceSection 
          onConnectionChange={setIsVoiceConnected}
          onMessageReceived={handleVoiceMessage}
          sendMessageRef={voiceSendMessageRef}
          onToolCall={handleLiveKitToolCall}
          actionManagerRef={actionManagerRef}
        />

        <AnimatePresence>
          {messages.map(renderMessage)}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white shadow-sm rounded-2xl p-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </main>
      
      <footer className="glass-effect border-t border-white/20 px-4 py-3 space-y-3">
        <div className="max-h-32 overflow-y-auto">
          {Object.entries(groupedScenarios).map(([category, scenarios]) => (
            <div key={category} className="mb-3">
              <h6 className="text-xs font-semibold text-gray-600 mb-1 px-2">{categoryLabels[category] || category}</h6>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {scenarios.slice(0, 3).map((scenario, index) => (
                  <Button 
                    key={`${category}-${index}`} 
                    variant="outline" 
                    size="sm" 
                    className="flex-shrink-0 text-xs whitespace-nowrap bg-white/80 border-gray-300 hover:bg-white" 
                    onClick={() => processUserInput(scenario.trigger)}
                  >
                    <Sparkles className="w-3 h-3 mr-1 text-yellow-500" />
                    {scenario.label.length > 25 ? scenario.label.substring(0, 25) + '...' : scenario.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-3">
          <Input
            value={inputMessage}
            onChange={(e) => {setInputMessage(e.target.value); resetProactiveTimer();}}
            placeholder="Bạn cần giúp gì?"
            onKeyDown={(e) => {e.key === 'Enter' && handleSendMessage(); resetProactiveTimer();}}
            className="flex-1 bg-white/90"
            disabled={isLoading}
          />
          <Button 
            onClick={() => handleSendMessage()} 
            disabled={!inputMessage.trim() || isLoading} 
            className="gold-gradient text-white px-6"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
