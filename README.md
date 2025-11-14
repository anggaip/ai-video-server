# AI Video Server

Express-based API service that proxies requests to the KIE.ai platform so other apps in this workspace can trigger or monitor AI video generation jobs in a consistent way.

## Prerequisites

- Node.js 18+
- npm 9+
- KIE.ai API key with access to the video endpoints you plan to use

## Getting Started

1. Copy the sample environment file and edit it with your credentials:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm run dev
   # or
   npm start
   ```

The API listens on the port defined in `PORT` (default `4000`).

## Environment Variables

| Name | Description | Default |
| --- | --- | --- |
| `PORT` | Port for the Express server | `4000` |
| `KIE_AI_BASE_URL` | Base URL of the KIE.ai API | `https://api.kie.ai/v1` |
| `KIE_AI_VIDEO_RESOURCE` | Relative resource path to the video job endpoint | `/video-jobs` |
| `KIE_AI_API_KEY` | Bearer token for KIE.ai | _required_ |
| `KIE_AI_TIMEOUT_MS` | Axios timeout (ms) for upstream calls | `15000` |

## API Routes

- `GET /health` – simple health probe for uptime checks.
- `GET /api/kie-ai/video-jobs` – list or search video jobs and proxies query params to KIE.ai.
- `GET /api/kie-ai/video-jobs/:jobId` – fetch job details from KIE.ai.
- `POST /api/kie-ai/video-jobs` – create a new video job by sending the payload directly to KIE.ai.

All `/api/kie-ai/*` routes forward the request to the configured KIE.ai resource and return its response (or surface upstream errors).

### Example Requests

```bash
# Create a job
curl -X POST http://localhost:4000/api/kie-ai/video-jobs \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Generate an explainer video about AI","style":"cinematic"}'

# Check job status
curl http://localhost:4000/api/kie-ai/video-jobs/your-job-id
```

## Scripts

- `npm run dev` – start the API with live reload via nodemon.
- `npm start` – run the production server.
- `npm test` – placeholder script.

## Folder Structure

```
ai-video-server/
├─ src/
│  ├─ server.js              # Bootstraps Express
│  ├─ config.js              # Loads environment variables
│  ├─ middleware/
│  │  └─ errorHandler.js     # Shared error handling
│  ├─ routes/
│  │  ├─ kieAiRoutes.js      # REST routes for video jobs
│  │  └─ healthRoutes.js     # Health check route
│  └─ services/
│     └─ kieAiClient.js      # Axios client + helpers
└─ .env.example              # Reference env vars
```

## Notes

- The server surfaces upstream errors to help debugging. Avoid exposing the `debug` field in production by setting `NODE_ENV=production`.
- Adjust `KIE_AI_VIDEO_RESOURCE` if KIE.ai changes the path you need to call.
