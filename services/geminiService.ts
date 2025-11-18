import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "" });

export const generateWallpapers = async (prompt: string): Promise<string[]> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 4,
        outputMimeType: 'image/jpeg',
        aspectRatio: '9:16',
      },
    });

    if (!response.generatedImages) {
      throw new Error("No images returned from the model.");
    }

    // Convert raw bytes to base64 data URLs
    const imageUrls = response.generatedImages.map((img) => {
      if (!img.image || !img.image.imageBytes) {
         throw new Error("Invalid image data received.");
      }
      return `data:image/jpeg;base64,${img.image.imageBytes}`;
    });

    return imageUrls;
  } catch (error) {
    console.error("Error generating wallpapers:", error);
    throw error;
  }
};
