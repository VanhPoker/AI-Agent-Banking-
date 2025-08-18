import { useEffect, useState, useRef, useCallback } from 'react';
import React from 'react';
import { TranscriptionTile } from '../chat/TranscriptionTile';
import { 
  LiveKitRoom,
  AudioTrack, 
  useVoiceAssistant,
  BarVisualizer,
  useLocalParticipant,
  useParticipants,
  useConnectionState,
  useRoomContext,
  useChat,
  Chat
} from '@livekit/components-react';
import { 
  DataPacket_Kind,
  RoomEvent,
  RpcError
} from 'livekit-client';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Phone, PhoneOff, Send, MessageCircle } from 'lucide-react';
import { X } from 'lucide-react';
import { Bot } from 'lucide-react';

window.addEventListener('livekit-rpc-transaction', (event) => {
  console.log('🚀 RPC Transaction Request:', event.detail);
});

window.addEventListener('livekit-rpc-transaction-completed', (event) => {
  console.log('✅ RPC Transaction Completed:', event.detail);
});

export default function LiveKitVoiceRoom({ onConnectionChange, onMessageReceived, sendMessageRef, handleSendMessage }) {
  const [token, setToken] = useState(null);
  const [wsUrl, setWsUrl] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  const messageCallbackRef = useRef(onMessageReceived);
  const internalSendMessageRef = useRef(null);
  const [roomSession, setRoomSession] = useState(null);
  
  useEffect(() => {
    messageCallbackRef.current = onMessageReceived;
  }, [onMessageReceived]);

  // Tự động kết nối khi component mount
  useEffect(() => {
    generateToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // Tạo một room ID mới mỗi khi kết nối
  const generateUniqueRoomName = () => {
    // Kết hợp timestamp với một chuỗi random để đảm bảo không trùng lặp
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 10);
    return `ai-assistant-room-${timestamp}-${randomString}`;
  };

  const generateToken = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      // Tạo tên phòng mới mỗi lần kết nối
      const roomName = generateUniqueRoomName();
      const participantName = `user_${Math.random().toString(36).substr(2, 9)}`;
      
      // Lưu thông tin phiên kết nối để theo dõi
      setRoomSession({
        roomName,
        participantName,
        connectedAt: new Date()
      });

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
    // Khi disconnect, xóa hoàn toàn token và thông tin phòng
    setToken(null);
    setWsUrl(null);
    setRoomSession(null);
    onConnectionChange?.(false);
  };

  if (!token) {
    if (error) {
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
          <p className="text-sm font-medium text-red-700">Lỗi kết nối Voice Chat</p>
          <p className="text-xs text-red-600 mt-1">{error}</p>
          <Button 
            onClick={generateToken} 
            className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white"
            disabled={isConnecting}
          >
            Thử lại kết nối
          </Button>
        </div>
      );
    }
    return (
      <div className="p-4 bg-white/90 rounded-lg border border-gray-200 mb-4 flex items-center justify-center gap-3">
        <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm font-medium text-gray-700">Đang tự động kết nối voice chat...</span>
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
          externalSendMessage={handleSendMessage}
          roomSession={roomSession}
        />
      </LiveKitRoom>
    </div>
  );
}

function VoiceAssistantWidget({ onDisconnect, onMessageReceived, sendMessageRef, externalSendMessage, roomSession }) {
  const { state, audioTrack } = useVoiceAssistant();
  const [showChat, setShowChat] = useState(false);

  const { room } = useRoomContext();
  const { localParticipant } = useLocalParticipant();
  const participants = useParticipants();
  const { send } = useChat();

  // Check if bot participant exists
  const botExists = participants.some(p => 
    p.identity === 'bot_ai' || 
    p.identity.startsWith('agent') || 
    p.identity.toLowerCase().includes('bot') || 
    p.identity.toLowerCase().includes('assistant')
  );

  // Hiển thị thông tin phòng để debug
  useEffect(() => {
    if (roomSession) {
      console.log(`Connected to room: ${roomSession.roomName}`);
      console.log(`Participant name: ${roomSession.participantName}`);
      console.log(`Connected at: ${roomSession.connectedAt}`);
    }
  }, [roomSession]);

  // Đăng ký hàm gửi tin nhắn thông qua Chat API
  useEffect(() => {
    if (sendMessageRef) {
      sendMessageRef.current = (message) => {
        if (send) {
          try {
            const msg = typeof message === 'object' ? JSON.stringify(message) : message;
            send(msg);
            console.log("Message sent via LiveKit Chat API:", msg);
            return true;
          } catch (error) {
            console.error("Error sending message via Chat API:", error);
            return false;
          }
        }
        return false;
      };
    }
  }, [sendMessageRef, send]);
  
  // Xử lý chat message
  useEffect(() => {
    if (!room) return;
    
    const handleChatMessage = (message) => {
      console.log('LiveKit Chat Message received:', message);
      
      // Gửi lên AIChat thông qua callback
      if (onMessageReceived && message.from?.identity !== localParticipant.identity) {
        onMessageReceived({
          content: message.content,
          sender: 'ai',
          timestamp: new Date()
        });
      }
    };
    
    room.on(RoomEvent.ChatMessage, handleChatMessage);
    
    return () => {
      room.off(RoomEvent.ChatMessage, handleChatMessage);
    };
  }, [room, localParticipant, onMessageReceived]);
  
  // Add this effect to register RPC methods
  useEffect(() => {
    if (!localParticipant) return;
    
    // Đổi tên để tránh nhầm lẫn
    const handleGlobalTransactionComplete = (event) => {
      const result = event.detail;
      console.log("Global transaction completed listener:", result);
    };
    
    window.addEventListener('livekit-rpc-transaction-completed', handleGlobalTransactionComplete);
    
    localParticipant.registerRpcMethod(
      'getBankingTransaction',
      async (data) => {
        try {
          // Parse input parameters
          const params = JSON.parse(data.payload || '{}');
          console.log("RPC Banking Transaction Request:", params);
   
          // Tạo transaction ID
          const transactionId = crypto.randomUUID();
          
          // Thông báo giao dịch đang xử lý 
          window.dispatchEvent(new CustomEvent('livekit-rpc-transaction', { 
            detail: {
              action: 'getBankingTransaction',
              params: {
                receiver: params.receiver || 'Nguyễn Văn A',
                amount: params.amount || 1000000,
                description: params.description || '',
                accountNumber: params.accountNumber || '123456789'
              },
              transactionId
            }
          }));
          
          // Tạm dừng thực thi để chờ người dùng xác nhận giao dịch
          return new Promise((resolve) => {
            // Lắng nghe sự kiện xác nhận giao dịch từ widget
            const handleConfirmation = (event) => {
              const { status, transactionId: confirmedId } = event.detail;
              
              // Chỉ xử lý cho đúng transactionId
              if (confirmedId === transactionId) {
                window.removeEventListener('banking-transaction-confirmed', handleConfirmation);
                
                // Trả kết quả về cho RPC
                resolve(JSON.stringify({
                  status: status || 'completed',
                  transactionId: transactionId,
                  receiver: params.receiver || 'Nguyễn Văn A',
                  accountNumber: params.accountNumber || '123456789',
                  amount: params.amount || 1000000,
                  description: params.description || 'Chuyển khoản từ trợ lý ảo'
                }));
              }
            };
            
            window.addEventListener('banking-transaction-confirmed', handleConfirmation);
          });
        } catch (error) {
          console.error("Banking transaction RPC error:", error);
          throw new RpcError(1, "Could not process bank transaction");
        }
      }
    );
    
    return () => {
      window.removeEventListener('livekit-rpc-transaction-completed', handleGlobalTransactionComplete);
      // Clean up by unregistering the RPC method when component unmounts
      if (localParticipant) {
        try {
          localParticipant.unregisterRpcMethod('getBankingTransaction');
        } catch (error) {
          console.error("Error unregistering RPC method:", error);
        }
      }
    };
  }, [localParticipant]);
  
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
          {roomSession && (
            <span className="text-xs text-gray-500">
              {new Date(roomSession.connectedAt).toLocaleTimeString()}
            </span>
          )}
        </div>
        <div className="flex gap-2">
         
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

      {/* Hidden audio component for playback */}
      {audioTrack && <AudioTrack trackRef={audioTrack} />}

  

      <div className="text-xs text-gray-500 text-center mt-3">
        💡 Nói chuyện trực tiếp với AI Assistant qua voice chat
      </div>
    </div>
  );
}
