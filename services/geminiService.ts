
import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

export const generateStyledImage = async (
    faceImageFile: File,
    stylePrompt: string,
    aspectRatio: string
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const faceImagePart = await fileToGenerativePart(faceImageFile);
    
    const fullPrompt = `Photorealistic, 8K professional portrait of a Vietnamese businesswoman with the exact face, features, and identity from the provided image.
    The style is: "${stylePrompt}".
    The image must have a ${aspectRatio} aspect ratio.
    Ensure the final image is extremely high quality, detailed, and matches the described aesthetic precisely, while perfectly preserving the person's facial identity.
    `;

    const textPart = { text: fullPrompt };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    faceImagePart,
                    textPart
                ]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No image was generated in the response.");

    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to generate image. Please check the console for more details.");
    }
};
