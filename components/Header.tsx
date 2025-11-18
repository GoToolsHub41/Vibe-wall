import React from 'react';
import { Smartphone, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between py-4 px-6 bg-zinc-900/50 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Smartphone className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          VibeWall
        </h1>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
        <Sparkles className="w-3 h-3" />
        AI Powered
      </div>
    </header>
  );
};
