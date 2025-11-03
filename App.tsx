
import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from './types';
import { getChatbotResponse } from './services/geminiService';
import Header from './components/Header';
import ChatHistory from './components/ChatHistory';
import ChatInput from './components/ChatInput';
import ImageGenerator from './components/ImageGenerator';
import WelcomePage from './components/WelcomePage';
import PoultryPage from './components/PoultryPage';
import SericulturePage from './components/SericulturePage';
import type { Chat } from '@google/genai';

const GREETINGS = {
  en: 'ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು! (Kannada Rajyotsavada Hārdika Śubhāṣayagaḷu!) I am here to share some proud facts about Karnataka\'s progress in Poultry and Sericulture. You can also send me an image! How can I help you today?',
  kn: 'ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು! ನಾನು ಕರ್ನಾಟಕದ ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಮತ್ತು ರೇಷ್ಮೆ ಕೃಷಿಯಲ್ಲಿನ ಪ್ರಗತಿಯ ಬಗ್ಗೆ ಹೆಮ್ಮೆಯ ಸಂಗತಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಇಲ್ಲಿದ್ದೇನೆ. ನೀವು ಚಿತ್ರವನ್ನು ಸಹ ಕಳುಹಿಸಬಹುದು! ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
};

// Helper function to convert a data URL to a File object
const dataUrlToFile = async (dataUrl: string, fileName: string): Promise<File | null> => {
    try {
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        return new File([blob], fileName, { type: blob.type });
    } catch (e) {
        console.error("Error converting data URL to file", e);
        return null;
    }
}

type ActiveScreen = 'loading' | 'welcome' | 'chat' | 'poultry' | 'sericulture';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'kn'>('en');
  const [isImageGeneratorOpen, setIsImageGeneratorOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('loading');
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcomeSheet');
    if (hasSeenWelcome === 'true') {
      setActiveScreen('chat');
    } else {
      setActiveScreen('welcome');
    }
  }, []);

  useEffect(() => {
    // Initial greeting from the bot based on selected language
    setMessages([
      {
        id: `model-${Date.now()}`,
        role: 'model',
        content: GREETINGS[language],
      },
    ]);
    chatRef.current = null; // Reset chat session on language change
  }, [language]);

  const handleLanguageChange = (lang: 'en' | 'kn') => {
    if (lang !== language) {
      setLanguage(lang);
    }
  };

  const handleSendMessage = async (userInput: string, image?: { data: string; mimeType: string; previewUrl: string }) => {
    if (!userInput.trim() && !image) return;

    const newUserMessage: ChatMessage = { 
      id: `user-${Date.now()}`,
      role: 'user', 
      content: userInput,
      image: image?.previewUrl,
    };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const imagePayload = image ? { data: image.data, mimeType: image.mimeType } : undefined;
      const { chat, response } = await getChatbotResponse(chatRef.current, userInput, language, imagePayload);
      chatRef.current = chat; // Update chat session reference
      const botMessage: ChatMessage = { id: `model-${Date.now()}`, role: 'model', content: response };
      setMessages(prevMessages => [...prevMessages, botMessage]);
    } catch (err) {
      const errorMessage = language === 'en' 
        ? 'Sorry, something went wrong. Please try again. ಕ್ಷಮಿಸಿ, ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
        : 'ಕ್ಷಮಿಸಿ, ದೋಷ ಕಂಡುಬಂದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.';
      setError(errorMessage);
      setMessages(prevMessages => [...prevMessages, { id: `error-${Date.now()}`, role: 'model', content: errorMessage, isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async (message: ChatMessage) => {
    if (!navigator.share) {
      alert('Sharing is not supported on your browser.');
      return;
    }

    try {
      const shareData: ShareData = {
        title: 'Namma Siri Chat',
      };

      if (message.content) {
        shareData.text = message.content;
      }

      if (message.image) {
        const file = await dataUrlToFile(message.image, `shared-image-${message.id}.png`);
        if (file) {
          shareData.files = [file];
        }
      }
      
      // Only share if there is something to share
      if (shareData.text || shareData.files) {
        await navigator.share(shareData);
      }
    } catch (error) {
      console.error('Error sharing message:', error);
    }
  };
  
  const handleEnterChat = () => {
    localStorage.setItem('hasSeenWelcomeSheet', 'true');
    setActiveScreen('chat');
  };

  const handleShowPoultry = () => {
    setActiveScreen('poultry');
  };

  const handleShowSericulture = () => {
    setActiveScreen('sericulture');
  }

  const handleGoBackToWelcome = () => {
    setActiveScreen('welcome');
  };

  switch (activeScreen) {
    case 'loading':
      return null; // Render nothing while checking storage
    
    case 'welcome':
      return <WelcomePage onEnter={handleEnterChat} onExplorePoultry={handleShowPoultry} onExploreSericulture={handleShowSericulture} />;
    
    case 'poultry':
      return <PoultryPage onBack={handleGoBackToWelcome} />;

    case 'sericulture':
      return <SericulturePage onBack={handleGoBackToWelcome} />;

    case 'chat':
      return (
        <div className="flex flex-col h-screen bg-yellow-50 font-sans">
          <Header onBack={handleGoBackToWelcome} />
          <main className="flex-1 flex flex-col p-4 overflow-hidden">
            {/* Chat Container */}
            <div className="w-full max-w-4xl mx-auto h-full flex flex-col bg-white shadow-2xl rounded-2xl border-4 border-red-500 overflow-hidden">
              <ChatHistory messages={messages} isLoading={isLoading} language={language} onShare={handleShare} />
              {error && <p className="text-center text-red-500 text-sm p-2">{error}</p>}
              <ChatInput 
                onSendMessage={handleSendMessage} 
                isLoading={isLoading} 
                language={language}
                onLanguageChange={handleLanguageChange}
                onOpenImageGenerator={() => setIsImageGeneratorOpen(true)}
              />
            </div>
          </main>
          {isImageGeneratorOpen && (
            <ImageGenerator onClose={() => setIsImageGeneratorOpen(false)} />
          )}
        </div>
      );
    
    default:
      return null;
  }
};

export default App;
