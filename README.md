# BLU By Manjeet

## Vercel AI setup

1. Deploy this project to Vercel.
2. In Vercel Project Settings, add an environment variable:
   `OPENAI_API_KEY=your_openai_api_key`
3. Redeploy the project.

The chatbot uses:
- OpenAI Responses API
- model: `gpt-5.4`
- server route: `/api/chat`

## Local note

The current local static server only serves frontend files. The real AI chatbot works after deployment on Vercel or in any Node server environment that exposes `/api/chat` with `OPENAI_API_KEY` configured.
