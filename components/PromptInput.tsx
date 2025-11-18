import React, { useState, useEffect } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  initialPrompt?: string;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isLoading, initialPrompt = '' }) => {
  const [prompt, setPrompt] = useState(initialPrompt);

  // Update local state if the parent passes a new initialPrompt (e.g. from Remix)
  useEffect(() => {
    setPrompt(initialPrompt);
  }, [initialPrompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group z-30">
      <div className="relative flex items-center">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your vibe (e.g., rainy cyberpunk lo-fi)..."
          className="w-full bg-zinc-900/90 text-white placeholder-zinc-500 rounded-full py-4 pl-6 pr-36 border border-zinc-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all shadow-lg shadow-black/50 backdrop-blur-sm"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="absolute right-2 top-2 bottom-2 bg-purple-600 hover:bg-purple-500 text-white px-6 rounded-full font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="hidden sm:inline">Creating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span className="hidden sm:inline">Generate</span>
            </>
          )}
        </button>
      </div>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 -z-10"></div>
    </form>
  );
};
