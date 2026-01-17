import dotenv from "dotenv";
import { Config } from "./config.interface";

dotenv.config();

/**
 * Application configuration
 * Loads environment variables with fallback defaults
 */
export const config: Config = {
  app: {
    port: parseInt(process.env.PORT || "3000", 10),
    nodeEnv: process.env.NODE_ENV || "development",
  },
  genai: {
    apiKey: process.env.GOOGLE_GENAI_API_KEY || "",
    model: "gemini-2.5-flash",
  },
};
