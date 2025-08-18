import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import {
  AudioTrack,
  BarVisualizer,
  LiveKitRoom,
  useChat,
  useLocalParticipant,
  useParticipants,
  useRoomContext,
  useVoiceAssistant
} from '@livekit/components-react';

import {
  RoomEvent,
  RpcError
} from 'livekit-client';
import { Mic, PhoneOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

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
  const pendingTransactions = useRef(new Map());

  const  room  = useRoomContext();
  const { localParticipant } = useLocalParticipant();
  const participants = useParticipants();
  const { send } = useChat();

  // Thêm hàm kiểm tra kết nối bot
  const checkBotConnection = () => {
    // Kiểm tra danh sách participants
    const remoteParticipants = participants.filter(p => 
      p.identity !== localParticipant?.identity &&
      (p.identity.startsWith('agent') || 
       p.identity.startsWith('bot') || 
       p.identity.toLowerCase().includes('assistant'))
    );
    
    if (remoteParticipants.length > 0) {
      console.log('Bot đã kết nối:', remoteParticipants.map(p => p.identity));
    } else {
      console.log('Chưa phát hiện bot trong phòng. Đang chờ kết nối...');
    }
  };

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
   window.myLiveKitRoom = room;
  // Xử lý chat message thông thường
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

  // Cập nhật hàm xử lý sự kiện banking-transaction-confirmed

  // Xử lý sự kiện banking-transaction-confirmed
useEffect(() => {
  const handleTransactionConfirm = (event) => {
    const { status, transactionId } = event.detail;
    console.log('Banking transaction confirmed:', event.detail);
    
    const transaction = pendingTransactions.current.get(transactionId);
    if (transaction && send) {
      // Xác định loại giao dịch từ dữ liệu lưu trữ
      const hasAccountNumber = !!transaction.data.receiver_account_number;
      const transactionType = hasAccountNumber ? 'doneTransaction' : 'initTransaction';
      
      // Gửi kết quả về cho bot
      send(JSON.stringify({
        type: 'transaction_result',
        action: transactionType,
        status: status || 'completed',
        transactionId: transactionId,
        data: transaction.data
      }));
      
      // Xóa giao dịch khỏi danh sách đang xử lý
      pendingTransactions.current.delete(transactionId);
    }
  };
  
  window.addEventListener('banking-transaction-confirmed', handleTransactionConfirm);
  
  return () => {
    window.removeEventListener('banking-transaction-confirmed', handleTransactionConfirm);
  };
}, [send]);
  
  // Di chuyển useEffect xử lý account selection ra ngoài hàm registerHandler

// Xử lý sự kiện khi người dùng chọn tài khoản từ danh sách
useEffect(() => {
  const handleAccountSelection = (event) => {
    const selectedAccount = event.detail;
    console.log('Tài khoản được chọn:', selectedAccount);
    
    if (selectedAccount && send) {
      // Gửi lại thông tin đã chọn cho bot qua Chat API
      send(`Chuyển cho stk ${selectedAccount.receiver_account_number}`);
    }
  };
  
  window.addEventListener('livekit-account-selected', handleAccountSelection);
  
  return () => {
    window.removeEventListener('livekit-account-selected', handleAccountSelection);
  };
}, [send]);

// Đăng ký TextStreamHandler để nhận metadata-topic
useEffect(() => {
  if (!room) return;
  
  const registerHandler = () => {
    console.log('Đang đăng ký text stream handler cho metadata-topic');
    
    try {
      // Đăng ký handler cho metadata-topic
      room.registerTextStreamHandler('metadata-topic', async (reader, participantInfo) => {
        const info = reader.info;
        
        console.log(
          `Nhận được metadata stream từ ${participantInfo.identity}\n` +
          `  Topic: ${info.topic}\n` +
          `  Timestamp: ${info.timestamp}\n` +
          `  ID: ${info.id}\n` +
          `  Size: ${info.size || 'không xác định'}`
        );
        
        try {
          // Đọc toàn bộ nội dung stream
          const text = await reader.readAll();
          console.log(`Nội dung metadata nhận được: ${text}`);
          
          // Parse JSON metadata
          const metadata = JSON.parse(text);
          
          // Xác nhận nhận metadata thành công
          console.log('Đã parse metadata thành công:', metadata);
          
          // Xử lý metadata dựa vào method_name
          switch(metadata.method_name) {
            case 'initTransaction':
              // Giữ nguyên xử lý hiện tại cho initTransaction
              if (metadata.data) {
                const { receiver, amount, description } = metadata.data;
                
                // Tạo transaction ID
                const transactionId = crypto.randomUUID();
                
                // Lưu thông tin giao dịch
                pendingTransactions.current.set(transactionId, {
                  data: {
                    receiver: receiver || 'Người nhận không xác định',
                    amount: amount || 0,
                    description: description || '',
                    timestamp: new Date().toISOString()
                  },
                  createdAt: new Date()
                });
                
                console.log(`Created transaction with ID: ${transactionId}`, metadata.data);
                
                // Phát sự kiện để tạo widget
                window.dispatchEvent(new CustomEvent('livekit-rpc-transaction', { 
                  detail: {
                    action: 'getBankingTransaction',
                    params: {
                      receiver: receiver || 'Người nhận không xác định',
                      amount: amount || 0,
                      description: description || '',
                      accountNumber: receiver ? `${receiver.substring(0, 3)}*****` : '(Không có số tài khoản)'
                    },
                    transactionId
                  }
                }));
                
                // Thiết lập timeout
                setTimeout(() => {
                  if (pendingTransactions.current.has(transactionId)) {
                    console.log(`Transaction ${transactionId} timed out`);
                    pendingTransactions.current.delete(transactionId);
                    
                    if (send) {
                      send(JSON.stringify({
                        type: 'transaction_result',
                        action: 'initTransaction',
                        status: 'timeout',
                        transactionId: transactionId
                      }));
                    }
                  }
                }, 60000);
              }
              break;
              
            case 'doneTransaction':
              // Xử lý cho doneTransaction - sẽ thực hiện chuyển khoản ngay
              if (metadata.data) {
                const { 
                  receiver, 
                  receiver_account_number, 
                  amount, 
                  description 
                } = metadata.data;
                
                // Tạo transaction ID
                const transactionId = crypto.randomUUID();
                
                // Lưu thông tin giao dịch với thêm thông tin account_number
                pendingTransactions.current.set(transactionId, {
                  data: {
                    receiver: receiver || 'Người nhận không xác định',
                    receiver_account_number: receiver_account_number || '',
                    amount: amount || 0,
                    description: description || '',
                    timestamp: new Date().toISOString()
                  },
                  createdAt: new Date()
                });
                
                console.log(`Created doneTransaction with ID: ${transactionId}`, metadata.data);
                
                // Phát sự kiện để tạo widget
                window.dispatchEvent(new CustomEvent('livekit-rpc-transaction', { 
                  detail: {
                    action: 'getBankingTransaction',
                    params: {
                      receiver: receiver || 'Người nhận không xác định',
                      amount: amount || 0,
                      description: description || '',
                      accountNumber: receiver_account_number || '(Không có số tài khoản)'
                    },
                    transactionId
                  }
                }));
                
                // Thiết lập timeout
                setTimeout(() => {
                  if (pendingTransactions.current.has(transactionId)) {
                    console.log(`doneTransaction ${transactionId} timed out`);
                    pendingTransactions.current.delete(transactionId);
                    
                    if (send) {
                      send(JSON.stringify({
                        type: 'transaction_result',
                        action: 'doneTransaction',
                        status: 'timeout',
                        transactionId: transactionId
                      }));
                    }
                  }
                }, 60000);
              }
              break;
              
            case 'destinationChoiceTransaction':
              // Xử lý cho destinationChoiceTransaction - hiển thị danh sách tài khoản
              if (Array.isArray(metadata.data) && metadata.data.length > 0) {
                console.log('Nhận được danh sách lựa chọn tài khoản:', metadata.data);
                
                // Phát sự kiện để hiển thị modal chọn tài khoản
                window.dispatchEvent(new CustomEvent('livekit-account-selection', { 
                  detail: {
                    accounts: metadata.data
                  }
                }));
                
                console.log('Đã phát sự kiện livekit-account-selection với data:', metadata.data);
              } else {
                console.error('destinationChoiceTransaction: Invalid data format', metadata.data);
              }
              break;
              
            default:
              console.log(`Nhận được metadata với method_name không xử lý: ${metadata.method_name}`, metadata);
              break;
          }
        } catch (error) {
          console.error('Error processing metadata stream:', error);
        }
      });
      
      console.log('Đăng ký handler thành công cho metadata-topic');
      
      // Gửi text stream thử nghiệm để kiểm tra handler có hoạt động không
      if (localParticipant) {
        setTimeout(() => {
          try {
            console.log('Đang gửi test stream để kiểm tra');
            const testData = JSON.stringify({test: 'kiểm tra handler'});
            
            // Sử dụng sendText tương tự như send_text trong Python
            if (typeof localParticipant.sendText === 'function') {
              localParticipant.sendText(testData, { topic: 'metadata-topic' })
                .then(() => console.log('Gửi stream thử nghiệm thành công'))
                .catch(err => console.error('Lỗi khi gửi stream thử nghiệm:', err));
            }
            // Fallback cho phiên bản khác của API
            else if (typeof localParticipant.publishText === 'function') {
              localParticipant.publishText(testData, { topic: 'metadata-topic' })
                .then(() => console.log('Gửi stream thử nghiệm thành công'))
                .catch(err => console.error('Lỗi khi gửi stream thử nghiệm:', err));
            }
            // Fallback với publishData nếu không có sendText
            else if (typeof localParticipant.publishData === 'function') {
              const encoder = new TextEncoder();
              const data = encoder.encode(testData);
              localParticipant.publishData(data, 'metadata-topic')
                .then(() => console.log('Gửi stream thử nghiệm thành công'))
                .catch(err => console.error('Lỗi khi gửi stream thử nghiệm:', err));
            }
            else {
              console.error('Không tìm thấy phương thức tương thích để gửi dữ liệu');
              
              // Log các phương thức có sẵn để debug
              console.log('Các phương thức có sẵn trên localParticipant:', 
                Object.getOwnPropertyNames(Object.getPrototypeOf(localParticipant)));
            }
          } catch (err) {
            console.error('Không thể gửi test stream:', err);
          }
        }, 2000);
      }
    } catch (regError) {
      console.error('Lỗi khi đăng ký text stream handler:', regError);
    }
  };
  
  // Xử lý theo trạng thái phòng
  if (room.state === 'connected') {
    registerHandler();
  } else {
    const handleConnected = () => {
      console.log('Room đã kết nối, đăng ký handler');
      registerHandler();
      room.off(RoomEvent.Connected, handleConnected);
    };
    
    room.on(RoomEvent.Connected, handleConnected);
  }
  
  return () => {
    // Hủy đăng ký handler khi component unmount
    if (room) {
      try {
        room.unregisterTextStreamHandler('metadata-topic');
        console.log('Đã hủy đăng ký text stream handler');
      } catch (error) {
        console.error('Lỗi khi hủy đăng ký handler:', error);
      }
    }
  };
}, [room, localParticipant, send]);

// Add this effect to register RPC methods (giữ lại nếu vẫn cần)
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

