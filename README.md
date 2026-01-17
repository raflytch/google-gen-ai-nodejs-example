# Google Gen AI Node.js Example

Simple Express TypeScript API integrating with Google Gen AI (Gemini 2.5 Flash).

## Project Structure

```
src/
├── config/
│   ├── config.interface.ts  # Configuration interfaces
│   └── config.ts            # Configuration loader
├── controllers/
│   └── ai/
│       └── ai.controller.ts # HTTP request handlers
├── libs/
│   └── genai/
│       ├── genai.client.ts     # GenAI reusable component
│       └── genai.interface.ts  # GenAI interfaces
├── middlewares/
│   └── upload.middleware.ts # File upload middleware (memory storage)
├── routes/
│   ├── ai.routes.ts         # AI routes
│   └── routes.ts            # Main router
├── services/
│   └── ai/
│       ├── ai.interface.ts  # Service interface
│       └── ai.service.ts    # Business logic
└── app.ts                   # Application entry point
```

## Installation

```bash
# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# Edit .env and add your Google API key
# GOOGLE_GENAI_API_KEY=your_api_key
```

## Development

```bash
# Run in development mode (hot-reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## API Endpoints

### Health Check

```
GET /health
```

### Generate Text

```
POST /api/ai/text
Content-Type: application/json

{
  "prompt": "Explain quantum computing in simple terms"
}
```

### Generate from Image

```
POST /api/ai/image
Content-Type: multipart/form-data

- prompt: "What is in this image?"
- image: [file]
```

Note: Images are processed in memory and not saved to disk.

## Response Format

```json
{
  "success": true,
  "data": "Generated text response...",
  "error": null
}
```

## Environment Variables

| Variable               | Description                          |
| ---------------------- | ------------------------------------ |
| `GOOGLE_GENAI_API_KEY` | Google Gen AI API Key                |
| `PORT`                 | Server port (default: 3000)          |
| `NODE_ENV`             | Environment (development/production) |
