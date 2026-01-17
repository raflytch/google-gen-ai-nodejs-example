import express, { Application, Request, Response } from "express";
import { config } from "./config/config";
import router from "./routes/routes";

const app: Application = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Routes
app.use("/api", router);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    data: null,
    error: "Route not found",
  });
});

// Start server
app.listen(config.app.port, () => {
  console.log(`Server running on http://localhost:${config.app.port}`);
  console.log(`Health check: http://localhost:${config.app.port}/health`);
  console.log(`AI Text: POST http://localhost:${config.app.port}/api/ai/text`);
  console.log(
    `AI Image: POST http://localhost:${config.app.port}/api/ai/image`,
  );
});

export default app;
