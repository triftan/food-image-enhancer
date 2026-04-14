import { GoogleGenAI, Modality } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const applyStyleToImage = async (
  base64ImageData: string,
  stylePrompt: string,
): Promise<string> => {
   const fullPrompt = `
    You are a professional food photographer editing a photo for a top-tier food delivery app (like Foodpanda).
    The user has provided a photo of a Singaporean hawker dish.
    Your task is to completely re-render this image, using the original photo as a strong reference for the dish itself.
    Crucially, you must remove any watermarks (like 'Shutterstock' or any other text overlays) from the original photo and generate a completely clean image.
    Apply the following style guide to enhance the photo dramatically. Improve the lighting, composition, plating, and overall realism.
    The final output MUST be an ultra-realistic, appetizing photograph. Do not make it look like an illustration.

    Style Guide to apply: "${stylePrompt}"
  `;

   try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    // Safely access the response data to prevent crashes.
    const candidate = response?.candidates?.[0];
    
    if (!candidate) {
      const blockReason = response?.promptFeedback?.blockReason;
      if (blockReason) {
        console.error(`Image generation blocked. Reason: ${blockReason}`);
        throw new Error(`Image was blocked: ${blockReason}. Please try a different photo.`);
      }
      console.error("Invalid response from Gemini API, no candidates found:", response);
      throw new Error("The AI model returned an empty response. Please try again.");
    }
    
    const imagePart = candidate.content?.parts?.find(p => p.inlineData);

    if (imagePart?.inlineData) {
      return imagePart.inlineData.data;
    }
    
    throw new Error("The AI model's response did not contain an image. Please try again.");

  } catch (error) {
    console.error("Error calling Gemini API for image enhancement:", error);
    // Re-throw the error, which will now be more specific and user-friendly.
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unknown error occurred during image enhancement.");
  }
};

export const editImageWithPrompt = async (
  base64ImageData: string,
  editPrompt: string,
): Promise<string> => {
   const fullPrompt = `
    You are a professional photo editor. You are given a photograph and an instruction to edit it.
    Your task is to re-render the image based on the user's instruction, while preserving the overall style, quality, and realism of the original photo.
    The final output must be an ultra-realistic photograph. Do not make it look like an illustration or a cartoon.

    User's instruction: "${editPrompt}"
  `;

   try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });
    
    const candidate = response?.candidates?.[0];
    
    if (!candidate) {
      const blockReason = response?.promptFeedback?.blockReason;
      if (blockReason) {
        console.error(`Image editing blocked. Reason: ${blockReason}`);
        throw new Error(`Edit was blocked: ${blockReason}. Please try a different instruction.`);
      }
      console.error("Invalid response from Gemini API, no candidates found:", response);
      throw new Error("The AI model returned an empty response. Please try again.");
    }
    
    const imagePart = candidate.content?.parts?.find(p => p.inlineData);

    if (imagePart?.inlineData) {
      return imagePart.inlineData.data;
    }
    
    throw new Error("The AI model's response did not contain an image. Please try again.");

  } catch (error) {
    console.error("Error calling Gemini API for image editing:", error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unknown error occurred during image editing.");
  }
};