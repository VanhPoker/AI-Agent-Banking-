import React, { useState } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VoiceButton({ onVoiceToggle, isListening }) {
  const [isEnabled, setIsEnabled] = useState(false);

  const handleToggle = () => {
    setIsEnabled(!isEnabled);
    onVoiceToggle(!isEnabled);
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={handleToggle}
        className={`rounded-full w-12 h-12 transition-all duration-300 ${
          isEnabled 
            ? 'gold-gradient text-white shadow-lg' 
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {isListening ? <Volume2 className="w-5 h-5 animate-pulse" /> : 
         isEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
      </Button>
      
      {isListening && (
        <div className="flex items-center gap-1">
          <div className="w-2 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-8 bg-yellow-500 rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-4 bg-yellow-600 rounded-full animate-pulse delay-200"></div>
          <div className="w-2 h-7 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
        </div>
      )}
    </div>
  );
}