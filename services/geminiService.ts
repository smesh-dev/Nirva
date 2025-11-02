
import { GoogleGenAI, Type } from "@google/genai";
import { CanvasItem } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this project, we assume the key is available.
  console.warn("API_KEY is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const brainstormIdeas = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: `Brainstorm for the topic: "${topic}". Provide 3 distinct creative directions and for each direction, suggest 3 specific image ideas. Format the output as a JSON object.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            creativeDirections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  imageIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
              },
            },
          },
        },
      },
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error brainstorming ideas:", error);
    return { error: "Failed to brainstorm ideas. Please try again." };
  }
};

export const generateImageWithPrompt = async (prompt: string): Promise<string | null> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A high-quality, photorealistic image: ${prompt}`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        return null;
    } catch (error) {
        console.error("Error generating image:", error);
        return null;
    }
};

export const summarizeBoard = async (items: CanvasItem[]): Promise<string> => {
    if (items.length === 0) {
        return "This board is empty.";
    }

    const content = items.map(item => {
        if (item.type === 'note') return `Note: "${item.data.content}"`;
        if (item.type === 'image' || item.type === 'ai_image') return `Image: (visual content, not described)`;
        return '';
    }).join('\n');

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `The following is the content of a creative moodboard. Summarize it into a 2-line creative brief.\n\n${content}`,
        });
        return response.text;
    } catch (error) {
        console.error("Error summarizing board:", error);
        return "Could not summarize the board at this time.";
    }
};
