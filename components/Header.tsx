
import React from 'react';
import { BackIcon } from './Icons';

interface HeaderProps {
  onBack: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBack }) => {
  return (
    <header className="relative bg-gradient-to-r from-yellow-400 to-red-500 text-white p-4 shadow-md flex items-center justify-center">
      <button
        onClick={onBack}
        className="absolute left-4 p-2 rounded-full hover:bg-white/20 transition-colors"
        aria-label="Go back to welcome screen"
      >
        <BackIcon />
      </button>
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Namma Siri Chatbot
        </h1>
        <p className="text-sm sm:text-base mt-1">
          Celebrating Karnataka's Pride in Poultry & Sericulture
        </p>
      </div>
    </header>
  );
};

export default Header;
