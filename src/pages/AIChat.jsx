import React, { useState, useEffect, useCallback } from 'react';
import {
  useRoom,
  useParticipant,
  Room,
  Participant,
  DataPacket_Kind,
  LocalParticipant,
} from '@livekit/components-react';
import { RoomServiceClient } from 'livekit-server-sdk';
import {
  createLocalAudioTrack,
  createLocalVideoTrack,
  LocalAudioTrack,
  LocalVideoTrack,
} from 'livekit-client';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from 'lucide-react';

const LIVEKIT_URL = process.env.NEXT_PUBLIC_LIVEKIT_URL;
const LIVEKIT_API_KEY = process.env.NEXT_PUBLIC_LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.NEXT_PUBLIC_LIVEKIT_API_SECRET;

const roomService = new RoomServiceClient(
  LIVEKIT_URL,
  LIVEKIT_API_KEY,
  LIVEKIT_API_SECRET,
);

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [roomName, setRoomName] = useState('bot-demo');
  const [token, setToken] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentFlow, setCurrentFlow] = useState(null);
  const { connect, isConnecting, room, participants, audioTracks } = useRoom();

  useEffect(() => {
    const getToken = async () => {
      try {
        const resp = await fetch(`/api/getToken?roomName=${roomName}`);
        const data = await resp.json();
        setToken(data.token);
      } catch (e) {
        console.error('Failed to get token: ', e);
      }
    };
    getToken();
  }, [roomName]);

  useEffect(() => {
    if (token && token !== '') {
      connect(LIVEKIT_URL, token);
    }
  }, [token, connect]);

  useEffect(() => {
    if (room) {
      room.on('dataReceived', handleDataReceived);
      room.on('disconnected', () => {
        console.log('disconnected from room');
      });
    }
    return () => {
      room?.off('dataReceived', handleDataReceived);
    };
  }, [room]);

  const handleDataReceived = useCallback((payload, participant) => {
    try {
      const decoder = new TextDecoder();
      const message = decoder.decode(payload);
      const data = JSON.parse(message);
      
      console.log('Received data channel message:', data);
      
      if (data.type === 'widget_result') {
        // Handle widget results from backend
        const { widget_type, action, result } = data;
        
        // Update messages with the result
        const resultMessage = {
          id: Date.now().toString(),
          text: typeof result === 'string' ? result : JSON.stringify(result),
          sender: 'assistant',
          timestamp: new Date().toISOString(),
          type: 'widget_result'
        };
        
        setMessages(prev => [...prev, resultMessage]);
        
        // Trigger TTS for the result
        handleTTSResponse(resultMessage.text);
        
      } else if (data.type === 'chat_response') {
        // Handle regular chat responses
        const responseMessage = {
          id: Date.now().toString(),
          text: data.content,
          sender: 'assistant',
          timestamp: new Date().toISOString()
        };
        
        setMessages(prev => [...prev, responseMessage]);
        handleTTSResponse(data.content);
      }
      
    } catch (error) {
      console.error('Error processing data channel message:', error);
    }
  }, []);

  const sendTextMessage = useCallback((text) => {
    if (!room || room.state !== 'connected') {
      console.error('Room not connected');
      return;
    }

    try {
      const message = {
        type: 'text_message',
        content: text,
        timestamp: new Date().toISOString()
      };

      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(message));
      
      room.localParticipant.publishData(data, { reliable: true });
      console.log('Sent text message via data channel:', text);
      
      // Add user message to chat
      const userMessage = {
        id: Date.now().toString(),
        text: text,
        sender: 'user',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      
    } catch (error) {
      console.error('Error sending text message:', error);
    }
  }, [room]);

  const sendWidgetAction = useCallback((widgetType, action, payload) => {
    if (!room || room.state !== 'connected') {
      console.error('Room not connected');
      return;
    }

    try {
      const message = {
        type: 'widget_action',
        widget_type: widgetType,
        action: action,
        payload: payload,
        timestamp: new Date().toISOString()
      };

      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(message));
      
      room.localParticipant.publishData(data, { reliable: true });
      console.log('Sent widget action:', message);
      
    } catch (error) {
      console.error('Error sending widget action:', error);
    }
  }, [room]);

  const handleWidgetAction = useCallback((action) => {
    console.log('Widget action triggered:', action);
    
    const { type, flowId, payload } = action;
    
    if (type === 'TRIGGER_ACTION') {
      const { actionName, data } = payload;
      
      // Map widget actions to backend calls
      if (actionName === 'confirmTransfer' && currentFlow?.type === 'transfer') {
        const transferPayload = {
          recipient: currentFlow.state.recipient,
          amount: currentFlow.state.amount,
          description: currentFlow.state.description || 'Transfer from chat'
        };
        
        sendWidgetAction('transfer', 'execute', transferPayload);
        
      } else if (actionName === 'init' && currentFlow?.type === 'balance') {
        sendWidgetAction('balance', 'check', { account_type: 'checking' });
        
      } else if (actionName === 'viewTransactions') {
        sendWidgetAction('history', 'get', { account_type: 'checking', limit: 10 });
      }
    }
  }, [currentFlow, sendWidgetAction]);

  const handleFlowStateUpdate = useCallback((flow) => {
    console.log('Flow state updated:', flow);
    setCurrentFlow(flow);
  }, []);

  const handleTTSResponse = async (text) => {
    setIsSpeaking(true);
    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      if (!resp.ok) {
        throw new Error(`HTTP error! status: ${resp.status}`);
      }
      const data = await resp.json();
      if (data.url) {
        const audio = new Audio(data.url);
        audio.onended = () => setIsSpeaking(false);
        audio.play();
      } else {
        console.error('TTS Error: No URL received', data);
        setIsSpeaking(false);
      }
    } catch (error) {
      console.error('TTS Error:', error);
      setIsSpeaking(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    
    sendTextMessage(inputMessage.trim());
    setInputMessage('');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">PVCombank Digital Assistant</h1>
        </div>
      </header>

      <main className="flex-grow overflow-auto p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`rounded-lg p-3 w-fit max-w-md ${message.sender === 'user'
                  ? 'bg-blue-200 text-right'
                  : 'bg-gray-200 text-left'
                  }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-white border-t p-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="flex items-center">
            <Input
              type="text"
              placeholder="Nhập tin nhắn..."
              className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isSpeaking}
            />
            <Button
              type="submit"
              className="ml-3 gold-gradient text-white"
              disabled={isSpeaking}
            >
              <Send className="h-4 w-4 mr-2" />
              Gửi
            </Button>
          </form>
        </div>
      </footer>
    </div>
  );
}
