import { getGenAIClient } from "../../libs/genai/genai.client";
import { GenerationResponse } from "../../libs/genai/genai.interface";
import { IAIService } from "./ai.interface";

/**
 * AI Service implementation
 * Handles all AI generation operations using GenAI library
 */
export class AIService implements IAIService {
  private readonly genaiClient = getGenAIClient();

  /**
   * Generate text content from a prompt
   * @param prompt - The text prompt for generation
   * @returns Promise with generation response
   */
  async generateText(prompt: string): Promise<GenerationResponse> {
    if (!prompt || prompt.trim().length === 0) {
      return {
        success: false,
        data: null,
        error: "Prompt is required",
      };
    }

    return this.genaiClient.generateText({ prompt });
  }

  /**
   * Generate content from an image with a prompt
   * @param prompt - The text prompt for generation
   * @param imageBuffer - Image buffer from memory
   * @param mimeType - MIME type of the image
   * @returns Promise with generation response
   */
  async generateFromImage(
    prompt: string,
    imageBuffer: Buffer,
    mimeType: string,
  ): Promise<GenerationResponse> {
    if (!prompt || prompt.trim().length === 0) {
      return {
        success: false,
        data: null,
        error: "Prompt is required",
      };
    }

    if (!imageBuffer || imageBuffer.length === 0) {
      return {
        success: false,
        data: null,
        error: "Image buffer is required",
      };
    }

    return this.genaiClient.generateFromImage({
      prompt,
      imageBuffer,
      mimeType,
    });
  }
}
