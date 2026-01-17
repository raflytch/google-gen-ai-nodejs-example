import { GoogleGenAI } from "@google/genai";
import { config } from "../../config/config";
import {
  GenerationResponse,
  ImageGenerationRequest,
  TextGenerationRequest,
} from "./genai.interface";

/**
 * Google Gen AI Client Library
 * Reusable component for text and image generation using Gemini
 */
export class GenAIClient {
  private readonly client: GoogleGenAI;
  private readonly model: string;

  constructor() {
    if (!config.genai.apiKey) {
      throw new Error("GOOGLE_GENAI_API_KEY is not configured");
    }
    this.client = new GoogleGenAI({ apiKey: config.genai.apiKey });
    this.model = config.genai.model;
  }

  /**
   * Generate text content from a prompt
   * @param request - Text generation request containing the prompt
   * @returns Promise with generation response
   */
  async generateText(
    request: TextGenerationRequest,
  ): Promise<GenerationResponse> {
    try {
      const response = await this.client.models.generateContent({
        model: this.model,
        contents: request.prompt,
      });

      const text = response.text || null;

      return {
        success: true,
        data: text,
        error: null,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      return {
        success: false,
        data: null,
        error: errorMessage,
      };
    }
  }

  /**
   * Generate content from an image buffer with a prompt
   * @param request - Image generation request containing prompt, image buffer, and mime type
   * @returns Promise with generation response
   */
  async generateFromImage(
    request: ImageGenerationRequest,
  ): Promise<GenerationResponse> {
    try {
      const base64Image = request.imageBuffer.toString("base64");

      const response = await this.client.models.generateContent({
        model: this.model,
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: request.mimeType,
                  data: base64Image,
                },
              },
              {
                text: request.prompt,
              },
            ],
          },
        ],
      });

      const text = response.text || null;

      return {
        success: true,
        data: text,
        error: null,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      return {
        success: false,
        data: null,
        error: errorMessage,
      };
    }
  }
}

/**
 * Singleton instance of GenAI Client
 */
let genaiClientInstance: GenAIClient | null = null;

/**
 * Get or create GenAI Client instance
 * @returns GenAIClient instance
 */
export const getGenAIClient = (): GenAIClient => {
  if (!genaiClientInstance) {
    genaiClientInstance = new GenAIClient();
  }
  return genaiClientInstance;
};
