import React, { useState, useRef, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MessageCircle, 
  Mic, 
  MicOff, 
  Send, 
  Minimize2, 
  Maximize2,
  Phone,
  PhoneOff,
  Bot
} from "lucide-react";
import { InvokeLLM } from "@/api/integrations";
import { motion, AnimatePresence } from "framer-motion";

export default function AIAssistant({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      message: 'Chào bạn! Tôi là trợ lý AI của PVCombank. Tôi có thể giúp bạn kiểm tra số dư, phân tích chi tiêu, tư vấn tài chính và nhiều hơn nữa. Bạn cần hỗ trợ gì?',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      message: message,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await InvokeLLM({
        prompt: `Bạn là trợ lý AI của ngân hàng PVCombank. Trả lời câu hỏi sau của khách hàng một cách chuyên nghiệp, thân thiện và hữu ích. Sử dụng emoji phù hợp và cung cấp thông tin cụ thể. Câu hỏi: "${message}"`,
        response_json_schema: {
          type: "object",
          properties: {
            response: { type: "string" },
            intent: { 
              type: "string",
              enum: ["balance_inquiry", "expense_analysis", "savings_goal", "investment_advice", "bill_payment", "transfer", "credit_score", "general_help", "other"]
            },
            has_data: { type: "boolean" },
            data: { type: "object" }
          }
        }
      });

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        message: response.response,
        timestamp: new Date(),
        type: response.has_data ? 'card' : 'text',
        intent: response.intent,
        data: response.data
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        message: 'Xin lỗi, tôi gặp sự cố kỹ thuật. Vui lòng thử lại sau.',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  const toggleVoiceMode = () => {
    setIsVoiceMode(!isVoiceMode);
    if (!isVoiceMode) {
      // Simulate voice activation
      setIsListening(true);
      setTimeout(() => setIsListening(false), 3000);
    }
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (!isOpen) {
    return (
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="fixed bottom-24 right-6 z-50"
      >
        <Button
          onClick={onToggle}
          className="w-14 h-14 rounded-full gold-gradient shadow-luxury animate-float"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed bottom-6 right-6 w-80 h-96 z-50"
    >
      <Card className="h-full flex flex-col shadow-luxury border-0 overflow-hidden">
        {/* Header */}
        <div className="gold-gradient p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <p className="text-xs opacity-90">
                  {isVoiceMode ? (isListening ? 'Đang nghe...' : 'Chế độ giọng nói') : 'Trực tuyến'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={toggleVoiceMode}
                className={`text-white hover:bg-white/20 ${isVoiceMode ? 'bg-white/20' : ''}`}
              >
                {isVoiceMode ? <Phone className="w-4 h-4" /> : <PhoneOff className="w-4 h-4" />}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onToggle}
                className="text-white hover:bg-white/20"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Voice Mode Indicator */}
        {isVoiceMode && (
          <div className="bg-blue-50 p-3 border-b">
            <div className="flex items-center gap-2">
              {isListening ? (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-700">Đang lắng nghe...</span>
                  <div className="flex gap-1 ml-auto">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className="w-1 bg-blue-500 rounded-full animate-pulse"
                        style={{
                          height: `${Math.random() * 20 + 10}px`,
                          animationDelay: `${bar * 0.1}s`
                        }}
                      ></div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Nhấn để nói</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] rounded-2xl p-3 ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm">{message.message}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 rounded-2xl p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          {isVoiceMode ? (
            <Button
              onClick={() => {
                setIsListening(true);
                setTimeout(() => {
                  setIsListening(false);
                  handleSendMessage("Số dư tài khoản của tôi hiện tại là bao nhiêu?");
                }, 2000);
              }}
              className={`w-full ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'}`}
              disabled={isListening}
            >
              {isListening ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
              {isListening ? 'Dừng nghe' : 'Nhấn để nói'}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Nhập tin nhắn..."
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-blue-500 hover:bg-blue-600"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}