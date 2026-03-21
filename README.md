# BLU By Manjeet

## Vercel AI setup

1. Deploy this project to Vercel.
2. In Vercel Project Settings, add an environment variable:
   `GROQ_API_KEY=your_groq_api_key`
3. Optional: if you want to force a specific model, add:
   `GROQ_MODEL=llama-3.3-70b-versatile`
4. Redeploy the project after saving the variables.

The chatbot uses:
- Groq Chat Completions API
- model: `GROQ_MODEL` or fallback `llama-3.3-70b-versatile`
- server route: `/api/chat`

## Local note

The current local static server only serves frontend files. The real AI chatbot works after deployment on Vercel or in any Node server environment that exposes `/api/chat` with `GROQ_API_KEY` configured.
