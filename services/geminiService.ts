import { GoogleGenAI } from "@google/genai";
import { BackgroundColor } from "../types";

// Initialize Gemini Client
// IMPORTANT: In a real production environment, API calls should be routed through a backend proxy
// to protect the API key and handle CORS/Geoblocking, especially for China.
// For this demo, we use the client-side SDK directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getColorName = (color: BackgroundColor): string => {
  switch (color) {
    case BackgroundColor.WHITE: return 'pure white';
    case BackgroundColor.BLUE: return 'azure blue';
    case BackgroundColor.RED: return 'dark red';
    case BackgroundColor.GREY: return 'light grey';
    default: return 'white';
  }
};

export const changeBackground = async (
  imageBase64: string,
  color: BackgroundColor
): Promise<string> => {
  try {
    const base64Data = imageBase64.split(',')[1]; // Remove data:image/xxx;base64, prefix
    const colorName = getColorName(color);
    
    // Using gemini-2.5-flash-image for editing capabilities
    // The prompt is engineered to ask for an ID photo style edit
    const prompt = `Change the background of this person to a solid ${colorName} color. Keep the person's face and identity exactly the same. Ensure professional studio lighting suitable for an ID photo. High resolution, sharp details.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg', 
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Extract image from response
    // Typically Gemini returns candidates with parts. 
    // For image generation/editing, we look for inlineData or similar structure depending on exact response type.
    // The prompt above is for *editing* via generateContent on a multimodal model.
    
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) throw new Error("No content generated");

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/jpeg;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
