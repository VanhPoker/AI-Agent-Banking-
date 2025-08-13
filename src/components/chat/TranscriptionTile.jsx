import { Chat } from '@livekit/components-react';
import {
  useChat,
  useLocalParticipant,
  useTrackTranscription,
} from "@livekit/components-react";
import { LocalParticipant, Track } from "livekit-client";
import { useEffect, useState } from "react";

/**
 * Component hiển thị giọng nói chuyển thành văn bản
 * @param {Object} props
 * @param {Object} props.agentAudioTrack - Audio track của agent
 * @param {string} props.accentColor - Màu chủ đạo
 */
export function TranscriptionTile({ agentAudioTrack, accentColor }) {
  const agentMessages = useTrackTranscription(agentAudioTrack || undefined);
  const { localParticipant } = useLocalParticipant();
  const localMessages = useTrackTranscription({
    publication: localParticipant.microphoneTrack,
    source: Track.Source.Microphone,
    participant: localParticipant,
  });

  const [transcripts, setTranscripts] = useState(new Map());
  const [messages, setMessages] = useState([]);
  const { chatMessages, send: sendChat } = useChat();

  // Lưu trữ transcripts
  useEffect(() => {
    const newTranscripts = new Map(transcripts);

    // Xử lý transcripts từ agent
    if (agentAudioTrack && agentMessages.segments) {
      agentMessages.segments.forEach((segment) => {
        newTranscripts.set(
          segment.id,
          segmentToChatMessage(
            segment,
            newTranscripts.get(segment.id),
            agentAudioTrack.participant
          )
        );
      });
    }

    // Xử lý transcripts từ người dùng
    if (localMessages.segments) {
      localMessages.segments.forEach((segment) => {
        newTranscripts.set(
          segment.id,
          segmentToChatMessage(
            segment,
            newTranscripts.get(segment.id),
            localParticipant
          )
        );
      });
    }

    // Tạo danh sách tin nhắn kết hợp từ transcripts và chat
    const allMessages = Array.from(newTranscripts.values());
    
    // Thêm tin nhắn chat
    if (chatMessages) {
      for (const msg of chatMessages) {
        const isAgent = agentAudioTrack
          ? msg.from?.identity === agentAudioTrack.participant?.identity
          : msg.from?.identity !== localParticipant.identity;
        
        const isSelf = msg.from?.identity === localParticipant.identity;
        let name = msg.from?.name;
        
        if (!name) {
          if (isAgent) {
            name = "Agent";
          } else if (isSelf) {
            name = "You";
          } else {
            name = "Unknown";
          }
        }
        
        allMessages.push({
          name,
          message: msg.message,
          timestamp: msg.timestamp || Date.now(),
          isSelf: isSelf,
        });
      }
    }

    // Sắp xếp tin nhắn theo thời gian
    allMessages.sort((a, b) => a.timestamp - b.timestamp);
    setMessages(allMessages);
  }, [
    transcripts,
    chatMessages,
    localParticipant,
    agentAudioTrack?.participant,
    agentMessages.segments,
    localMessages.segments,
    agentAudioTrack,
  ]);

  return (
    <Chat messages={messages} accentColor={accentColor} onSend={sendChat} />
  );
}

/**
 * Chuyển đổi segment từ transcription thành message object
 * @param {Object} segment - Segment từ transcription
 * @param {Object} existingMessage - Tin nhắn đã tồn tại (nếu có)
 * @param {Object} participant - Người tham gia
 * @returns {Object} - Tin nhắn đã định dạng
 */
function segmentToChatMessage(segment, existingMessage, participant) {
  const isLocalParticipant = participant && participant.isLocal === true;
  
  const msg = {
    message: segment.final ? segment.text : `${segment.text} ...`,
    name: isLocalParticipant ? "You" : "Agent",
    isSelf: isLocalParticipant,
    timestamp: existingMessage?.timestamp ?? Date.now(),
  };
  
  return msg;
}