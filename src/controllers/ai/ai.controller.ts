import { Request, Response } from "express";
import { AIService } from "../../services/ai/ai.service";

/**
 * AI Controller
 * Handles HTTP requests for AI generation endpoints
 */
export class AIController {
  private readonly aiService: AIService;

  constructor() {
    this.aiService = new AIService();
  }

  /**
   * Generate text content from a prompt
   * POST /api/ai/text
   */
  generateText = async (req: Request, res: Response): Promise<void> => {
    try {
      const { prompt } = req.body as { prompt: string };
      const result = await this.aiService.generateText(prompt);

      if (!result.success) {
        res.status(400).json(result);
        return;
      }

      res.json(result);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Internal server error";
      res.status(500).json({
        success: false,
        data: null,
        error: errorMessage,
      });
    }
  };

  /**
   * Generate content from an image with a prompt
   * POST /api/ai/image
   */
  generateFromImage = async (req: Request, res: Response): Promise<void> => {
    try {
      const { prompt } = req.body as { prompt: string };
      const file = req.file;

      if (!file) {
        res.status(400).json({
          success: false,
          data: null,
          error: "Image file is required",
        });
        return;
      }

      const result = await this.aiService.generateFromImage(
        prompt,
        file.buffer,
        file.mimetype,
      );

      if (!result.success) {
        res.status(400).json(result);
        return;
      }

      res.json(result);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Internal server error";
      res.status(500).json({
        success: false,
        data: null,
        error: errorMessage,
      });
    }
  };
}
