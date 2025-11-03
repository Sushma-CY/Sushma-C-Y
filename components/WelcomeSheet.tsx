
import React from 'react';
import { MagicWandIcon, PaperclipIcon, LanguageIcon } from './Icons';

interface WelcomeSheetProps {
  onClose: () => void;
}

const WelcomeSheet: React.FC<WelcomeSheetProps> = ({ onClose }) => {
  return (
    <div 
      className="relative bg-white rounded-2xl shadow-2xl border-4 border-yellow-400 w-full max-w-lg max-h-[90vh] p-8 overflow-hidden text-center flex flex-col items-center justify-center animate-fade-in-up"
      onClick={(e) => e.stopPropagation()}
    >
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
        <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-red-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <span className="text-4xl" role="img" aria-label="Greeting hand">👋</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Namma Siri!</h1>
        <p className="text-gray-600 mb-6">
            Celebrate Kannada Rajyotsava with me! I'm here to share the success stories of Karnataka's Poultry and Sericulture sectors.
        </p>

        <div className="space-y-4 mb-8 w-full">
            <div className="flex items-center gap-4 bg-yellow-100 p-3 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                    <div className="text-white">
                        <LanguageIcon />
                    </div>
                </div>
                <p className="text-left text-gray-700">Chat in both <span className="font-semibold">English</span> and <span className="font-semibold">ಕನ್ನಡ</span>.</p>
            </div>
             <div className="flex items-center gap-4 bg-red-100 p-3 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                    <div className="text-white">
                        <PaperclipIcon />
                    </div>
                </div>
                <p className="text-left text-gray-700">Send images of poultry or silkworms for me to identify!</p>
            </div>
             <div className="flex items-center gap-4 bg-yellow-100 p-3 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                    <div className="text-white">
                        <MagicWandIcon />
                    </div>
                </div>
                <p className="text-left text-gray-700">Generate beautiful images with our AI-powered Image Generator.</p>
            </div>
        </div>

        <button
            onClick={onClose}
            className="w-full p-4 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 transform hover:scale-105"
        >
            Let's Chat!
        </button>
    </div>
  );
};

export default WelcomeSheet;
