import { Router } from "express";
import { AIController } from "../controllers/ai/ai.controller";
import { upload } from "../middlewares/upload.middleware";

const router = Router();
const aiController = new AIController();

/**
 * AI Routes
 *
 * POST /api/ai/text - Generate text from prompt
 * POST /api/ai/image - Generate text from image + prompt
 */

router.post("/text", aiController.generateText);
router.post("/image", upload.single("image"), aiController.generateFromImage);

export default router;
