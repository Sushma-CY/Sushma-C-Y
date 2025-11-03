import React from 'react';
import { PoultryIcon, SilkwormIcon } from './Icons';

interface WelcomePageProps {
  onEnter: () => void;
  onExplorePoultry: () => void;
  onExploreSericulture: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onEnter, onExplorePoultry, onExploreSericulture }) => {
  return (
    <div className="flex items-center justify-center h-screen bg-yellow-50 font-sans p-4">
      <div 
        className="w-full max-w-lg p-8 text-center flex flex-col items-center justify-center animate-fade-in-up"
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
        <p className="text-gray-600 mb-8">
            Celebrate Kannada Rajyotsava with me! I'm here to share the success stories of Karnataka's Poultry and Sericulture sectors.
        </p>

        <div className="w-full space-y-4">
            <button
                onClick={onEnter}
                className="w-full p-4 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 transform hover:scale-105"
            >
                Let's Chat!
            </button>
            <button
                onClick={onExplorePoultry}
                className="w-full p-4 bg-yellow-400 text-gray-800 font-bold rounded-lg hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
                <PoultryIcon />
                Explore Poultry
            </button>
             <button
                onClick={onExploreSericulture}
                className="w-full p-4 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
                <SilkwormIcon />
                Explore Sericulture
            </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
