
import React, { useState, useRef } from 'react';
import { SendIcon, PaperclipIcon, XIcon, MagicWandIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (message: string, image?: { data: string, mimeType: string, previewUrl: string }) => void;
  isLoading: boolean;
  language: 'en' | 'kn';
  onLanguageChange: (lang: 'en' | 'kn') => void;
  onOpenImageGenerator: () => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, language, onLanguageChange, onOpenImageGenerator }) => {
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if(file.size > 2 * 1024 * 1024) { // 2MB limit
        alert(language === 'en' ? 'File is too large. Please select a file smaller than 2MB.' : 'ಫೈಲ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ದಯವಿಟ್ಟು 2MB ಗಿಂತ ಚಿಕ್ಕ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((input.trim() || imageFile) && !isLoading) {
      if (imageFile && imagePreview) {
        const base64Data = imagePreview.split(',')[1];
        onSendMessage(input, { data: base64Data, mimeType: imageFile.type, previewUrl: imagePreview });
      } else {
        onSendMessage(input);
      }
      setInput('');
      removeImage();
    }
  };

  const placeholderText = language === 'en'
    ? 'Ask about Poultry or Sericulture in Karnataka...'
    : 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಅಥವಾ ರೇಷ್ಮೆ ಬಗ್ಗೆ ಕೇಳಿ...';
  
  const buttonBaseClasses = "px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300";
  const activeButtonClasses = "bg-red-500 text-white shadow";
  const inactiveButtonClasses = "text-gray-500 hover:bg-gray-200";

  return (
    <div className="p-4 bg-white border-t-2 border-yellow-400">
       {imagePreview && (
        <div className="relative inline-block mb-2">
          <img src={imagePreview} alt="Selected preview" className="h-24 w-auto rounded-lg object-cover" />
          <button
            onClick={removeImage}
            className="absolute -top-2 -right-2 bg-gray-700 text-white rounded-full p-1 leading-none hover:bg-gray-900 focus:outline-none"
            aria-label="Remove image"
          >
            <XIcon />
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
         <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          aria-label="Attach file"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading || !!imagePreview}
          className="p-3 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300"
          aria-label="Attach an image"
        >
          <PaperclipIcon />
        </button>
        <button
          type="button"
          onClick={onOpenImageGenerator}
          disabled={isLoading}
          className="p-3 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300"
          aria-label="Open image generator"
        >
          <MagicWandIcon />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholderText}
          disabled={isLoading}
          className="flex-1 w-full px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition duration-300 disabled:bg-gray-100"
          aria-label="Chat input"
        />
        <button
          type="submit"
          disabled={isLoading || (!input.trim() && !imageFile)}
          className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-red-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110"
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </form>
       <div className="mt-3 flex justify-center items-center space-x-2">
         <button 
           onClick={() => onLanguageChange('en')}
           className={`${buttonBaseClasses} ${language === 'en' ? activeButtonClasses : inactiveButtonClasses}`}
           aria-pressed={language === 'en'}
         >
           English
         </button>
         <button 
           onClick={() => onLanguageChange('kn')}
           className={`${buttonBaseClasses} ${language === 'kn' ? activeButtonClasses : inactiveButtonClasses}`}
           aria-pressed={language === 'kn'}
         >
           ಕನ್ನಡ
         </button>
      </div>
    </div>
  );
};

export default ChatInput;
