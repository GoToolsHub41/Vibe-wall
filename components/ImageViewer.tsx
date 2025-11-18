import React from 'react';
import { X, Download, RefreshCw } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ImageViewerProps {
  image: GeneratedImage | null;
  onClose: () => void;
  onRemix: (prompt: string) => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ image, onClose, onRemix }) => {
  if (!image) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `vibewall-${image.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative w-full max-w-lg h-full max-h-[90vh] flex flex-col items-center">
        {/* Image Container */}
        <div className="relative w-full h-full flex-1 min-h-0 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
          <img
            src={image.url}
            alt={image.prompt}
            className="w-full h-full object-contain bg-zinc-900"
          />
        </div>

        {/* Actions Bar */}
        <div className="mt-6 w-full flex gap-3">
          <button
            onClick={handleDownload}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download
          </button>
          <button
            onClick={() => {
                onRemix(image.prompt);
                onClose();
            }}
            className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Remix Vibe
          </button>
        </div>
      </div>
    </div>
  );
};
