
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { ShareIcon, XIcon, MagicWandIcon } from './Icons';

const presets = [
  'A serene silkworm farm with rows of mulberry trees',
  'A vibrant, bustling poultry market in a rural village',
  'Close-up of a healthy hen with iridescent feathers',
  'Silkworm cocoons being harvested by hand',
  'A high-tech, automated poultry farm with robotic arms',
  'An artistic rendering of the silk production process',
];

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

interface ImageGeneratorProps {
  onClose: () => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onClose }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim() || isLoading) return;
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const imageUrl = await generateImage(prompt);
            setGeneratedImage(imageUrl);
        } catch (err) {
            setError('Failed to generate image. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleShareImage = async () => {
        if (!generatedImage || !navigator.share) {
            alert('Sharing is not available on this browser or no image to share.');
            return;
        }

        try {
            const file = await dataUrlToFile(generatedImage, 'generated-image.jpg');
            if (file && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: 'AI Generated Image',
                    text: `Image generated from prompt: "${prompt}"`,
                    files: [file],
                });
            } else {
                 await navigator.share({
                    title: 'AI Generated Image',
                    text: `Image generated from prompt: "${prompt}"`,
                });
            }
        } catch (error) {
            console.error('Error sharing image:', error);
        }
    };
    
    const PromptUI = () => (
      <div className="w-full max-w-2xl text-center animate-fade-in-up">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Image Generation Studio</h2>
        <p className="text-yellow-300 mb-6 sm:mb-8">Bring your ideas to life. Describe what you want to create.</p>
        
        <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic rooster with a crown, in a photorealistic style"
            className="w-full p-4 bg-white/10 text-white placeholder-gray-400 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition duration-300 text-base resize-none"
            rows={3}
            disabled={isLoading}
            aria-label="Image generation prompt"
        />

        <div className="mb-6">
            <p className="text-sm font-semibold text-gray-300 mb-3">Or try a preset:</p>
            <div className="flex flex-wrap gap-2 justify-center">
                {presets.map((p) => (
                    <button
                        key={p}
                        onClick={() => setPrompt(p)}
                        disabled={isLoading}
                        className="text-xs px-3 py-1.5 rounded-full transition-colors duration-200 bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {p}
                    </button>
                ))}
            </div>
        </div>
        
        <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-bold rounded-full hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
            aria-label="Generate image"
        >
            <MagicWandIcon />
            Generate
        </button>
      </div>
    );
    
    const LoadingUI = () => (
      <div className="flex flex-col items-center text-white/80" aria-live="polite">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4"></div>
          <span className="text-lg font-semibold">Creating your vision...</span>
          <span className="text-sm">This can take a moment.</span>
      </div>
    );

    const ResultUI = () => (
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        {error && (
            <p className="text-red-400 bg-red-900/50 p-4 text-center rounded-lg" role="alert">{error}</p>
        )}
        {generatedImage && (
            <>
                <img src={generatedImage} alt="Generated image based on prompt" className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl shadow-yellow-500/20"/>
                {navigator.share && (
                    <button
                        onClick={handleShareImage}
                        className="flex items-center gap-2 mt-4 px-6 py-2 bg-white/90 border border-transparent rounded-full text-sm font-medium text-gray-800 hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-yellow-400"
                    >
                        <ShareIcon />
                        Share Image
                    </button>
                )}
            </>
        )}
      </div>
    );

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <style>{`
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
                @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
            `}</style>
             <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-20 p-2 bg-black/20 rounded-full"
              aria-label="Close image generator"
            >
              <XIcon />
            </button>

            <div 
              className="w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {isLoading ? <LoadingUI /> : (generatedImage || error) ? <ResultUI /> : <PromptUI />}
            </div>
        </div>
    );
}

export default ImageGenerator;
