
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, MicOff, Send, Phone, PhoneOff, MessageSquare } from 'lucide-react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useVoiceAssistant,
  BarVisualizer,
  useConnectionState,
  useDataChannel,
  useRoomInfo,
  useLocalParticipant
} from '@livekit/components-react';
import { ConnectionState, DataPacket_Kind, Room } from 'livekit-client';
import { toast } from 'sonner';

import WidgetRenderer from '@/components/ai/widgets/WidgetRenderer';

// Types
interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

interface WidgetAction {
  type: string;
  flowId: string;
  payload: any;
}

interface WidgetFlow {
  id: string;
  type: string;
  state: any;
}

interface DataChannelMessage {
  type: 'chat' | 'widget_action' | 'widget_result';
  data: any;
  timestamp?: string;
}

const AIChat: React.FC = () => {
  const [token, setToken] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState<string>('');
  const [widgetFlows, setWidgetFlows] = useState<WidgetFlow[]>([]);
  const roomRef = useRef<Room | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const response = await fetch('/api/livekit-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identity: `user-${Math.random().toString(36).substr(2, 9)}`,
            name: 'User'
          })
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch token');
        }
        
        const data = await response.json();
        setToken(data.token);
      } catch (error) {
        console.error('Error fetching token:', error);
        toast.error('Không thể kết nối với server');
      }
    };

    fetchToken();
  }, []);

  const sendTextMessage = useCallback((message: string) => {
    if (!roomRef.current) return;

    const messageData: DataChannelMessage = {
      type: 'chat',
      data: { message },
      timestamp: new Date().toISOString()
    };

    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(messageData));
      roomRef.current.localParticipant.publishData(data, DataPacket_Kind.LOSSY);
      
      // Add user message to chat
      setChatMessages(prev => [...prev, {
        id: Date.now().toString(),
        text: message,
        sender: 'user',
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Không thể gửi tin nhắn');
    }
  }, []);

  const sendWidgetAction = useCallback((action: WidgetAction) => {
    if (!roomRef.current) return;

    const messageData: DataChannelMessage = {
      type: 'widget_action',
      data: action,
      timestamp: new Date().toISOString()
    };

    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(messageData));
      roomRef.current.localParticipant.publishData(data, DataPacket_Kind.LOSSY);
    } catch (error) {
      console.error('Error sending widget action:', error);
    }
  }, []);

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;
    sendTextMessage(currentMessage);
    setCurrentMessage('');
  };

  const handleWidgetAction = useCallback((action: WidgetAction) => {
    if (action.type === 'FLOW_CONTROL' && action.payload?.action === 'cancel') {
      setWidgetFlows(prev => prev.filter(flow => flow.id !== action.flowId));
      return;
    }
    sendWidgetAction(action);
  }, [sendWidgetAction]);

  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Đang kết nối...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <LiveKitRoom
        token={token}
        serverUrl={process.env.REACT_APP_LIVEKIT_WS_URL || 'ws://localhost:7880'}
        connect={true}
        onConnected={(room) => {
          roomRef.current = room;
          console.log('Connected to room:', room.name);
        }}
        onDisconnected={() => {
          roomRef.current = null;
          console.log('Disconnected from room');
        }}
      >
        <VoiceAssistantComponent 
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
          widgetFlows={widgetFlows}
          setWidgetFlows={setWidgetFlows}
          onWidgetAction={handleWidgetAction}
        />
        
        <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Widget Flows */}
            {widgetFlows.map((flow) => (
              <div key={flow.id} className="flex justify-start">
                <WidgetRenderer
                  widgetType={flow.type}
                  state={flow.state}
                  onAction={handleWidgetAction}
                  flowId={flow.id}
                />
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex gap-2">
            <Input
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder="Nhập tin nhắn..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
};

interface VoiceAssistantComponentProps {
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  widgetFlows: WidgetFlow[];
  setWidgetFlows: React.Dispatch<React.SetStateAction<WidgetFlow[]>>;
  onWidgetAction: (action: WidgetAction) => void;
}

const VoiceAssistantComponent: React.FC<VoiceAssistantComponentProps> = ({
  chatMessages,
  setChatMessages,
  widgetFlows,
  setWidgetFlows,
  onWidgetAction
}) => {
  const { state, audioTrack } = useVoiceAssistant();
  const connectionState = useConnectionState();
  const { localParticipant } = useLocalParticipant();

  const handleDataReceived = useCallback((payload: Uint8Array) => {
    try {
      const decoder = new TextDecoder();
      const messageStr = decoder.decode(payload);
      const message: DataChannelMessage = JSON.parse(messageStr);

      console.log('Received data:', message);

      switch (message.type) {
        case 'widget_result':
          const { flowId, widgetType, newState } = message.data;
          setWidgetFlows(prev => {
            const existingFlow = prev.find(f => f.id === flowId);
            if (existingFlow) {
              return prev.map(f => f.id === flowId ? { ...f, state: newState } : f);
            } else {
              return [...prev, { id: flowId, type: widgetType, state: newState }];
            }
          });
          break;

        case 'chat':
          setChatMessages(prev => [...prev, {
            id: Date.now().toString(),
            text: message.data.text || message.data.message,
            sender: 'assistant',
            timestamp: new Date()
          }]);
          break;
      }
    } catch (error) {
      console.error('Error parsing data channel message:', error);
    }
  }, [setChatMessages, setWidgetFlows]);

  useDataChannel(handleDataReceived);

  return (
    <Card className="fixed top-4 right-4 w-80 z-50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Trợ lý AI</h3>
          <div className="flex items-center gap-2">
            {connectionState === ConnectionState.Connected ? (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-green-600">Online</span>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-xs text-red-600">Offline</span>
              </div>
            )}
          </div>
        </div>

        {/* Voice Visualizer */}
        {audioTrack && (
          <div className="mb-4">
            <BarVisualizer
              state={state}
              barCount={5}
              trackRef={audioTrack}
              className="rounded"
              options={{ minHeight: 20, maxHeight: 40 }}
            />
          </div>
        )}

        {/* Voice Status */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            {state === 'listening' ? (
              <Mic className="w-4 h-4 text-blue-500" />
            ) : (
              <MicOff className="w-4 h-4 text-gray-400" />
            )}
            <span className="text-sm capitalize">{state}</span>
          </div>
          
          {state === 'listening' && (
            <p className="text-xs text-muted-foreground">
              Nói "chuyển tiền", "kiểm tra số dư", hoặc câu hỏi khác
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AIChat;
