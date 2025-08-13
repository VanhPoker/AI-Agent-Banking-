
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatMessageInput } from "@/components/chat/ChatMessageInput";
import { useEffect, useRef } from "react";

const inputHeight = 48;

/**
 * @typedef {Object} ChatMessageType
 * @property {string} name - Tên người gửi
 * @property {string} message - Nội dung tin nhắn
 * @property {boolean} isSelf - Có phải tin nhắn của bản thân không
 * @property {number} timestamp - Thời gian gửi tin nhắn
 */

/**
 * @typedef {Object} ChatTileProps
 * @property {ChatMessageType[]} messages - Danh sách tin nhắn
 * @property {string} accentColor - Màu chủ đạo
 * @property {(message: string) => Promise<any>} [onSend] - Callback khi gửi tin nhắn
 */

/**
 * Component hiển thị khung chat
 * @param {ChatTileProps} props
 */
export const ChatTile = ({ messages, accentColor, onSend }) => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [containerRef, messages]);

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <div
        ref={containerRef}
        className="overflow-y-auto"
        style={{
          height: `calc(100% - ${inputHeight}px)`,
        }}
      >
        <div className="flex flex-col min-h-full justify-end">
          {messages.map((message, index, allMsg) => {
            const hideName =
              index >= 1 && allMsg[index - 1].name === message.name;

            return (
              <ChatMessage
                key={index}
                hideName={hideName}
                name={message.name}
                message={message.message}
                isSelf={message.isSelf}
                accentColor={accentColor}
              />
            );
          })}
        </div>
      </div>
      <ChatMessageInput
        height={inputHeight}
        placeholder="Type a message"
        accentColor={accentColor}
        onSend={onSend}
      />
    </div>
  );
};