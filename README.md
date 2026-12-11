# ShortsPilot AI

A Next.js dashboard starter for an AI-powered long-video-to-Shorts workflow.

## Run locally

Requirements: Node.js 20.9+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected Next.js framework settings.
5. Click **Deploy**.

No environment variables are required for this frontend starter.

## Current implementation status

- Responsive dashboard and navigation: implemented.
- Local video file selection and preview metadata: implemented.
- Cloud storage upload: not connected yet.
- Authentication and database: not connected yet.
- AI transcription/highlight detection and FFmpeg rendering: not connected yet.
- YouTube OAuth, upload and scheduled publishing: not connected yet.

The upload interaction currently selects a local file in the browser; it does not send the video to a server. Connect authenticated storage and background workers before processing real videos or enabling automated publishing.
