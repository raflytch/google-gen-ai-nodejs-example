/**
 * Text generation request interface
 */
export interface TextGenerationRequest {
  prompt: string;
}

/**
 * Image generation request interface
 */
export interface ImageGenerationRequest {
  prompt: string;
  imageBuffer: Buffer;
  mimeType: string;
}

/**
 * Generation response interface
 */
export interface GenerationResponse {
  success: boolean;
  data: string | null;
  error: string | null;
}
