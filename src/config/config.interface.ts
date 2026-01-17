/**
 * Application configuration interface
 */
export interface AppConfig {
  port: number;
  nodeEnv: string;
}

/**
 * Google Gen AI configuration interface
 */
export interface GenAIConfig {
  apiKey: string;
  model: string;
}

/**
 * Complete application configuration
 */
export interface Config {
  app: AppConfig;
  genai: GenAIConfig;
}
