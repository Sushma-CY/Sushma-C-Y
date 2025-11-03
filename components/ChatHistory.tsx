
import React, { useEffect, useRef } from 'react';
import type { ChatMessage as ChatMessageType } from '../types';
import ChatMessage from './ChatMessage';

interface ChatHistoryProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  language: 'en' | 'kn';
  onShare: (message: ChatMessageType) => void;
}

interface LoadingIndicatorProps {
  language: 'en' | 'kn';
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ language }) => {
  const loadingText = language === 'en' ? 'Thinking...' : 'ಚಿಂತಿಸುತ್ತಿದೆ...';

  return (
    <div className="flex items-center space-x-2 p-4 self-start">
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
      <span className="text-gray-500 text-sm">{loadingText}</span>
    </div>
  );
};


const ChatHistory: React.FC<ChatHistoryProps> = ({ messages, isLoading, language, onShare }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 p-4 overflow-y-auto bg-yellow-50/50">
      <div className="flex flex-col space-y-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} onShare={onShare} />
        ))}
        {isLoading && <LoadingIndicator language={language} />}
        <div ref={endOfMessagesRef} />
      </div>
    </div>
  );
};

export default ChatHistory;