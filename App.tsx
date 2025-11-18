import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ImageGrid } from './components/ImageGrid';
import { ImageViewer } from './components/ImageViewer';
import { generateWallpapers } from './services/geminiService';
import { GeneratedImage, GenerationState } from './types';
import { v4 as uuidv4 } from 'uuid';

// Simple UUID fallback if uuid import fails (though uuid is standard, purely for robustness)
const generateId = () => crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);

const App: React.FC = () => {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [viewerImage, setViewerImage] = useState<GeneratedImage | null>(null);
  const [promptText, setPromptText] = useState<string>('');
  const [generationState, setGenerationState] = useState<GenerationState>({
    isLoading: false,
    error: null,
  });

  const handleGenerate = useCallback(async (prompt: string) => {
    setGenerationState({ isLoading: true, error: null });
    setPromptText(prompt); // Keep track of current prompt

    try {
      const imageUrls = await generateWallpapers(prompt);
      
      const newImages: GeneratedImage[] = imageUrls.map((url) => ({
        id: generateId(),
        url,
        prompt,
        timestamp: Date.now(),
      }));

      // Prepend new images to the list
      setImages((prev) => [...newImages, ...prev]);
    } catch (err: any) {
      setGenerationState({
        isLoading: false,
        error: err.message || "Failed to generate images. Please try again.",
      });
    } finally {
      setGenerationState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const handleRemix = (prompt: string) => {
    // For remixing, we populate the input with the prompt so user can see/edit it
    // This fulfills "use image as reference" conceptually for the user workflow
    // since strict API limitation for imagen-4.0 prevents direct image input.
    setPromptText(prompt);
    // Optionally, we could automatically trigger generation here, but letting the user
    // see the prompt allows them to refine the remix (e.g. "add more neon").
    // We scroll to top to show the input.
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-10">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="mb-12">
           <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
              Dream up your screen.
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Describe your perfect wallpaper vibe and let AI generate 4 stunning portrait variations instantly.
            </p>
          </div>
          
          <PromptInput 
            onGenerate={handleGenerate} 
            isLoading={generationState.isLoading}
            initialPrompt={promptText}
          />
          
          {generationState.error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200 text-center text-sm max-w-2xl mx-auto">
              {generationState.error}
            </div>
          )}
        </div>

        <div className="border-t border-zinc-800 pt-8">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-zinc-200">Recent Vibes</h3>
              <span className="text-xs text-zinc-500">{images.length} Generated</span>
           </div>
           <ImageGrid images={images} onImageClick={setViewerImage} />
        </div>
      </main>

      {/* Full Screen Viewer Modal */}
      <ImageViewer
        image={viewerImage}
        onClose={() => setViewerImage(null)}
        onRemix={handleRemix}
      />
    </div>
  );
};

export default App;
