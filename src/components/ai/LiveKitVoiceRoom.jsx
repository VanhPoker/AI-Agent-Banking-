import { useEffect, useState, useRef, useCallback } from 'react';
import React from 'react';

import { 
  LiveKitRoom,
  AudioTrack, 
  useVoiceAssistant,
  BarVisualizer,
  useLocalParticipant,
  useParticipants,
  useConnectionState,
  useRoomContext,
  // Thêm các components chat
  ChatEntry,
 
  Chat // Import từ file bạn đã gửi
} from '@livekit/components-react';
import { 
  DataPacket_Kind,
  // Thêm ChatManager
  RoomEvent
} from 'livekit-client';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Phone, PhoneOff, MessageCircle, Send } from 'lucide-react';
import { X } from 'lucide-react';
import { Bot } from 'lucide-react';

// Khai báo topic cho text stream, phải trùng với backend
const STREAM_TEXT_TOPIC = 'ai-text-stream';

export default function LiveKitVoiceRoom({ onConnectionChange, onMessageReceived, sendMessageRef }) {
  const [token, setToken] = useState(null);
  const [wsUrl, setWsUrl] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  const messageCallbackRef = useRef(onMessageReceived);
  const internalSendMessageRef = useRef(null);
  
  useEffect(() => {
    messageCallbackRef.current = onMessageReceived;
  }, [onMessageReceived]);

  // Expose send message function to the parent component
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = (message) => {
        if (internalSendMessageRef.current) {
          internalSendMessageRef.current(message);
          return true;
        }
        return false;
      };
    }
  }, [sendMessageRef]);

  const generateToken = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const roomName = 'ai-assistant-room';
      const participantName = `user_${Math.random().toString(36).substr(2, 9)}`;

      const { data, error } = await supabase.functions.invoke('livekit-token', {
        body: {
          roomName,
          participantName
        }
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
          onMessageReceived={messageCallbackRef.current}
          sendMessageRef={internalSendMessageRef}
        />
      </LiveKitRoom>
    </div>
  );
}

function VoiceAssistantWidget({ onDisconnect, onMessageReceived, sendMessageRef }) {
  const { state, audioTrack } = useVoiceAssistant();
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [chatMessages, setChatMessages] = useState([]); // Thêm state cho chatMessages
  
  const { room } = useRoomContext();
  const connectionState = useConnectionState();
  const { localParticipant } = useLocalParticipant();
  const { participants = [] } = useParticipants();
  const messageReceivedCallbackRef = useRef(onMessageReceived);
  const textareaRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Check if bot participant exists
  const botExists = participants.some(p => p.identity === 'bot_ai');
  useEffect(() => {
    console.log('Bot connection status:', botExists ? 'Đã có bot kết nối' : 'Chưa có bot');
  }, [botExists]);

  // Keep the callback reference updated
  useEffect(() => {
    messageReceivedCallbackRef.current = onMessageReceived;
  }, [onMessageReceived]);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Đăng ký text stream handler để nhận tin nhắn dạng stream từ AI
  useEffect(() => {
    if (!room) return;

    // Tránh đăng ký handler nhiều lần
    if (room._aiTextStreamHandlerRegistered) return;

    // Check if the registerTextStreamHandler method exists
    if (room.registerTextStreamHandler && typeof room.registerTextStreamHandler === 'function') {
      try {
        // Đăng ký handler cho text stream với topic đã định nghĩa
        room.registerTextStreamHandler(STREAM_TEXT_TOPIC, async (reader, participantInfo) => {
          console.log(`Receiving text stream from: ${participantInfo.identity}`);
          
          // Tự động đọc và ghép các mảnh tin nhắn cho đến khi stream kết thúc
          const messageContent = await reader.readAll();
          
          // Cập nhật state với tin nhắn hoàn chỉnh
          const message = {
            id: reader.info?.id || Date.now().toString(),
            sender: participantInfo.identity || 'AI Assistant',
            content: messageContent,
            timestamp: new Date()
          };
          
          setMessages(prev => [...prev, message]);
          
          // Notify parent component about new message
          if (messageReceivedCallbackRef.current) {
            messageReceivedCallbackRef.current(message);
          }
        });

        room._aiTextStreamHandlerRegistered = true;
        console.log('Text stream handler registered.');
      } catch (error) {
        console.error('Failed to register text stream handler:', error);
      }
    } else {
      // Fallback to DataChannel
      const handleDataReceived = (payload, participant) => {
        try {
          const data = JSON.parse(new TextDecoder().decode(payload));
          if (data.type === 'chat') {
            const message = {
              id: Date.now(),
              sender: participant.identity,
              content: data.message,
              timestamp: new Date()
            };
            
            // Add to local chat
            setMessages(prev => [...prev, message]);
            
            // Notify parent component about new message
            if (messageReceivedCallbackRef.current) {
              messageReceivedCallbackRef.current(message);
            }
          }
        } catch (err) {
          console.error('Error parsing message data:', err);
        }
      };
      
      room.on('DataReceived', handleDataReceived);
      return () => {
        room.off('DataReceived', handleDataReceived);
      };
    }

    // Cleanup: Hủy đăng ký handler khi component unmount
    return () => {
      if (room._aiTextStreamHandlerRegistered) {
        room._aiTextStreamHandlerRegistered = false;
        console.log('Text stream handler cleanup.');
      }
    };
  }, [room]);
  
  // Send message function - Try both methods: Text Stream and Data Channel
  const sendMessage = useCallback(async (msg) => {
    const messageToSend = msg || messageInput;
    if (!messageToSend.trim() || isSending || !localParticipant) return false;
    
    setIsSending(true);
    
    // Hiển thị tin nhắn của người dùng
    const isJsonObject = typeof messageToSend === 'object';
    const displayMessage = isJsonObject ? JSON.stringify(messageToSend) : messageToSend;
    
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: 'me',
      content: displayMessage,
      timestamp: new Date()
    }]);
    
    if (!msg) setMessageInput('');
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = '40px';
    }
    
    try {
      // Sử dụng Chat API của LiveKit thay vì sendText
      await room.localParticipant.publishMessage(
        isJsonObject ? JSON.stringify(messageToSend) : messageToSend
      );
      
      console.log('Message sent using LiveKit Chat API');
      return true;
    } catch (error) {
      console.error('Error sending message:', error);
      return false;
    } finally {
      setIsSending(false);
    }
  }, [localParticipant, messageInput, isSending, room]);
  
  // Auto-resize textarea
  const handleInputChange = (e) => {
    const textarea = e.target;
    setMessageInput(textarea.value);
    
    // Reset height để tính toán lại
    textarea.style.height = 'auto';
    
    // Tính toán chiều cao mới dựa trên nội dung
    const scrollHeight = textarea.scrollHeight;
    const maxHeight = 80; // max-height (5rem = 80px)
    
    if (scrollHeight <= maxHeight) {
      textarea.style.height = `${scrollHeight}px`;
    } else {
      textarea.style.height = `${maxHeight}px`;
    }
  };
  
  // Xử lý gửi tin nhắn bằng phím Enter
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  
  // Register sendMessage function with the ref so it can be called from outside
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = sendMessage;
    }
  }, [sendMessageRef, sendMessage]);

  // Thêm đoạn code này để xử lý chat qua LiveKit Chat API
  useEffect(() => {
    if (!room) return;
    
    // Đăng ký handler cho chat message
    const onChatMessage = (message) => {
      console.log('LiveKit Chat Message received:', message);
      
      // Thêm tin nhắn vào state
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: message.from?.identity || 'ai',
        content: message.content,
        timestamp: new Date()
      }]);
      
      // Gọi callback nếu có
      if (onMessageReceived) {
        onMessageReceived({
          content: message.content,
          sender: message.from?.identity || 'ai'
        });
      }
    };
    
    // Đăng ký lắng nghe sự kiện RoomEvent.ChatMessage
    room.on(RoomEvent.ChatMessage, onChatMessage);
    
    return () => {
      room.off(RoomEvent.ChatMessage, onChatMessage);
    };
  }, [room, onMessageReceived]);
  
  // Xử lý tin nhắn chat từ LiveKit
  useEffect(() => {
    if (!room) return;
    
    const handleChatMessage = (message) => {
      console.log('Received message from LiveKit Chat:', message);
      
      // Thêm tin nhắn vào state cho ChatTile
      setChatMessages(prev => [...prev, {
        name: message.from?.identity || 'AI Assistant',
        message: message.content,
        isSelf: false,
        timestamp: Date.now()
      }]);
      
      // Gọi callback
      if (onMessageReceived) {
        onMessageReceived({
          content: message.content,
          sender: message.from?.identity || 'ai'
        });
      }
    };
    
    // Đăng ký lắng nghe sự kiện RoomEvent.ChatMessage
    room.on(RoomEvent.ChatMessage, handleChatMessage);
    
    return () => {
      room.off(RoomEvent.ChatMessage, handleChatMessage);
    };
  }, [room, onMessageReceived]);
  
  // Hàm gửi tin nhắn
  const handleSendMessage = async (message) => {
    if (!message || !room) return null;
    
    try {
      // Gửi tin nhắn qua LiveKit Chat API
      await room.localParticipant.publishMessage(message);
      
      // Thêm tin nhắn của mình vào ChatTile
      const newMessage = {
        name: localParticipant.identity || 'Me',
        message: message,
        isSelf: true,
        timestamp: Date.now()
      };
      
      setChatMessages(prev => [...prev, newMessage]);
      
      // Cập nhật sendMessageRef
      if (sendMessageRef) {
        sendMessageRef.current = async (msg) => {
          await room.localParticipant.publishMessage(msg);
          return true;
        };
      }
      
      // Trả về tin nhắn cho ChatTile
      return {
        id: Date.now().toString(),
        content: message
      };
    } catch (error) {
      console.error('Error sending message:', error);
      return null;
    }
  };
  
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
      
      {/* Chat section - updated with MemoryChatComponent style */}
      {showChat && (
        <div className="mt-3 border-t border-gray-200 pt-3">
          <div className="max-h-48 overflow-y-auto mb-2 space-y-3">
            {messages.length === 0 ? (
              <p className="text-xs text-gray-500 text-center italic">Chưa có tin nhắn</p>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] ${msg.sender === 'me' ? 'order-1' : 'order-2'}`}>
                    {/* Tin nhắn */}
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
           ) }
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-2 relative">
            <textarea
              ref={textareaRef}
              value={messageInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder="Nhập tin nhắn..."
              className="flex-1 px-3 py-2 bg-gray-100 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none max-h-20 min-h-[40px] overflow-hidden"
              disabled={isSending}
              rows={1}
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            />
            <Button 
              onClick={() => sendMessage()}
              size="sm"
              disabled={!messageInput.trim() || isSending}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-full h-10 w-10 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      <div className="text-xs text-gray-500 text-center mt-3">
        💡 Nói chuyện trực tiếp với AI Assistant qua voice chat
      </div>

      {/* Hidden audio component for playback */}
      {audioTrack && <AudioTrack trackRef={audioTrack} />}

      <div className="flex flex-col h-full bg-white rounded-lg shadow">
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full text-white">
              <Bot size={18} />
            </div>
            <span className="font-medium">AI Assistant</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onDisconnect}>
            <X size={20} />
          </Button>
        </div>
        
        <div className="flex-1 overflow-hidden">
          {/* Sử dụng ChatTile component */}
          <Chat
            messages={chatMessages}
            accentColor="#3b82f6"
            onSend={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}
