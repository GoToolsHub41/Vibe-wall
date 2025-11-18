import React from 'react';
import { GeneratedImage } from '../types';

interface ImageGridProps {
  images: GeneratedImage[];
  onImageClick: (image: GeneratedImage) => void;
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-zinc-500 mt-10">
        <p className="text-lg">No vibes yet.</p>
        <p className="text-sm">Enter a prompt above to start generating.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-24">
      {images.map((img) => (
        <button
          key={img.id}
          onClick={() => onImageClick(img)}
          className="relative group aspect-[9/16] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-transform hover:scale-[1.02] active:scale-95"
        >
          <img
            src={img.url}
            alt={img.prompt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
            <span className="text-white text-xs font-medium truncate w-full text-left">
              {img.prompt}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};
