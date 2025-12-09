
import { GoogleGenAI, Type, Chat } from '@google/genai';
import type { BreedDetails } from './types.ts';

// ===================================================================================
// S E C U R I T Y   W A R N I N G
// ===================================================================================
// You have requested to hardcode your API key directly into the source code.
// This is EXTREMELY DANGEROUS and against all security best practices.
// If you push this file to a public repository like GitHub, your API key WILL BE
// STOLEN by automated bots, leading to potential misuse and financial charges on
// your account.
//
// IT IS STRONGLY RECOMMENDED TO REMOVE THE KEY AND USE ENVIRONMENT VARIABLES
// AS DESCRIBED IN THE README FILE BEFORE MAKING THIS CODE PUBLIC.
// ===================================================================================
const API_KEY = "AIzaSyCYLRi3a7_4PU1Lsc0l-ajExGbV9vIkQUc";

const ai = new GoogleGenAI({ apiKey: API_KEY, vertexai: true });

const breedDetailsSchema = {
  type: Type.OBJECT,
  properties: {
    scientificName: { type: Type.STRING, description: "The scientific name of the dog breed." },
    origin: { type: Type.STRING, description: "The country or region where the breed originated." },
    size: {
      type: Type.OBJECT,
      properties: {
        height: { type: Type.STRING, description: "Average height range (e.g., '22-25 inches')." },
        weight: { type: Type.STRING, description: "Average weight range (e.g., '60-70 pounds')." },
      },
      required: ['height', 'weight']
    },
    lifespan: { type: Type.STRING, description: "Average lifespan (e.g., '10-13 years')." },
    temperament: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of common temperament traits (e.g., 'Friendly', 'Intelligent', 'Loyal')." },
    health: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of common health issues or concerns for the breed." },
    diet: { type: Type.STRING, description: "A brief summary of dietary recommendations for the breed." },
  },
  required: ['scientificName', 'origin', 'size', 'lifespan', 'temperament', 'health', 'diet']
};

const fileToGenerativePart = (imageDataUrl: string) => {
  const [header, data] = imageDataUrl.split(',');
  const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
  return {
    inlineData: {
      mimeType,
      data,
    },
  };
};

export function useGemini() {
  const identifyBreed = async (imageDataUrl: string): Promise<string> => {
    if (!API_KEY) throw new Error("API Key is not configured.");
    const imagePart = fileToGenerativePart(imageDataUrl);
    const prompt = "Identify the breed of the dog in this image. If it's a mixed breed, state the most dominant breed. If it's not a dog, respond with 'Not a dog'. Respond with only the breed name.";
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            role: 'user',
            parts: [imagePart, { text: prompt }]
        }
    });

    return response.text.trim();
  };

  const getBreedDetails = async (breedName: string): Promise<BreedDetails> => {
    if (!API_KEY) throw new Error("API Key is not configured.");
    const prompt = `Provide detailed information for the dog breed: ${breedName}.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { role: 'user', parts: [{ text: prompt }] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: breedDetailsSchema,
        }
    });

    const jsonText = response.text.trim();
    try {
        return JSON.parse(jsonText) as BreedDetails;
    } catch (e) {
        console.error("Failed to parse breed details JSON:", e);
        throw new Error("Could not retrieve valid breed details.");
    }
  };

  const startChat = (breedName: string): Chat => {
    if (!API_KEY) {
        // Return a mock chat instance that informs the user about the missing key
        return {
            sendMessageStream: async () => {
                return (async function*() {
                    yield { text: "The chat feature is disabled because the API key is not configured." };
                })();
            }
        } as unknown as Chat;
    }
    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are a friendly and knowledgeable expert on dog breeds. You are currently discussing the ${breedName} breed. Answer the user's questions concisely and accurately based on this context.`,
      },
    });
  };

  return { identifyBreed, getBreedDetails, startChat };
}
