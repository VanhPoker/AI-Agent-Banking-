
import React, { useEffect, useState } from 'react';
import { 
  LiveKitRoom, 
  AudioTrack, 
  useVoiceAssistant,
  BarVisualizer,
  DisconnectButton 
} from '@livekit/components-react';
import '@livekit/components-styles';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';

export default function LiveKitVoiceRoom({ onConnectionChange }) {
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
        <VoiceAssistantWidget onDisconnect={handleDisconnect} />
      </LiveKitRoom>
    </div>
  );
}

function VoiceAssistantWidget({ onDisconnect }) {
  const { state, audioTrack } = useVoiceAssistant();

  return (
    <div className="p-4 bg-white/90 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-gray-700">Voice Chat Đã Kết Nối</span>
        </div>
        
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

      <div className="text-xs text-gray-500 text-center">
        💡 Nói chuyện trực tiếp với AI Assistant qua voice chat
      </div>

      {/* Hidden audio component for playback */}
      {audioTrack && <AudioTrack trackRef={audioTrack} />}
    </div>
  );
}
