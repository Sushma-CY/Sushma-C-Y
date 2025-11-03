
import React from 'react';
import type { ChatMessage as ChatMessageType } from '../types';
import { UserIcon, BotIcon, ShareIcon } from './Icons';

interface ChatMessageProps {
  message: ChatMessageType;
  onShare: (message: ChatMessageType) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onShare }) => {
  const isUser = message.role === 'user';

  const wrapperClasses = `flex items-center gap-3 group ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-xl p-3 rounded-2xl shadow-sm whitespace-pre-wrap ${
    isUser
      ? 'bg-red-500 text-white rounded-br-none'
      : message.isError 
      ? 'bg-red-100 text-red-800 border border-red-300 rounded-bl-none'
      : 'bg-gray-100 text-gray-800 rounded-bl-none'
  }`;
  
  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare(message);
  }

  return (
    <div className={wrapperClasses}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow">
          <BotIcon />
        </div>
      )}

       {isUser && (
         <button
          onClick={handleShareClick}
          className="p-2 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity self-center order-1"
          aria-label="Share message"
        >
          <ShareIcon />
        </button>
      )}

      <div className={`order-2 ${isUser ? 'ml-auto' : ''}`}>
        <div className={bubbleClasses}>
          {message.image && (
            <img 
              src={message.image} 
              alt="User upload" 
              className="rounded-lg mb-2 max-w-xs max-h-48 object-cover" 
            />
          )}
          {message.content && <p className="text-sm sm:text-base">{message.content}</p>}
        </div>
      </div>

      {!isUser && (
        <button
          onClick={handleShareClick}
          className="p-2 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity self-center order-3"
          aria-label="Share message"
        >
          <ShareIcon />
        </button>
      )}

       {isUser && (
        <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center shadow order-3">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;