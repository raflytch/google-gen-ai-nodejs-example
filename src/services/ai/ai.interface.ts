import { GenerationResponse } from "../../libs/genai/genai.interface";

/**
 * AI Service interface for dependency injection
 */
export interface IAIService {
  generateText(prompt: string): Promise<GenerationResponse>;
  generateFromImage(
    prompt: string,
    imageBuffer: Buffer,
    mimeType: string,
  ): Promise<GenerationResponse>;
}
