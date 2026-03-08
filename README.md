# Reddit Summarizer (n8n + Gemini AI)

Scrapes Reddit for top posts and comments by keyword, summarizes them using Google Gemini AI, and displays the results in a clean web UI.

## Architecture

```
[Frontend (Vercel)]  →  [API Proxy]  →  [n8n Webhook (Docker)]  →  [Reddit API + Gemini API]
```

- **Frontend**: Next.js 15 + Tailwind CSS, deployed on Vercel
- **Backend**: n8n workflow running in Docker
- **AI**: Google Gemini 2.0 Flash
- **Auth**: Password-protected via NextAuth.js

## Prerequisites

- Docker & Docker Compose
- Node.js 18+
- Gemini API key from [aistudio.google.com](https://aistudio.google.com)

## Setup

### 1. n8n (Backend)

```bash
cd n8n
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
docker compose up -d
```

Open `http://localhost:5678`, log in with admin/changeme, then:
1. Go to **Workflows** → **Import from File**
2. Import `workflows/reddit-summarizer.json`
3. **Activate** the workflow (toggle in top-right)

Test the webhook:
```bash
curl -X POST http://localhost:5678/webhook/reddit-summary \
  -H "Content-Type: application/json" \
  -d '{"keyword":"nextjs"}'
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
# Edit .env.local with your values
npm install
npm run dev
```

Open `http://localhost:3000` and log in with the password you configured.

### 3. Set a Client Password

Generate a bcrypt hash for your chosen password:
```bash
node -e "require('bcryptjs').hash('YOUR_PASSWORD', 10).then(h => console.log(h))"
```

Set `APP_PASSWORD_HASH` in your frontend `.env.local` (or Vercel env vars) to the generated hash.

## Environment Variables

### Frontend (.env.local / Vercel)

| Variable | Description |
|---|---|
| `AUTH_SECRET` | Random string for NextAuth session encryption |
| `NEXTAUTH_URL` | Public URL of the frontend |
| `APP_PASSWORD_HASH` | bcrypt hash of the client password |
| `N8N_WEBHOOK_URL` | Full URL to n8n webhook endpoint |

### n8n (.env)

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |
| `N8N_BASIC_AUTH_USER` | n8n editor username |
| `N8N_BASIC_AUTH_PASSWORD` | n8n editor password |
| `WEBHOOK_URL` | Public URL of n8n instance |

## Deploy

### Frontend → Vercel
1. Push to GitHub
2. Import repo in Vercel, set root directory to `frontend`
3. Add all env vars from the table above
4. Deploy

### n8n → Any Docker host
Run `docker compose up -d` on your server. Set up a reverse proxy (Nginx/Caddy) for HTTPS.

## Default Dev Credentials

- **Frontend password**: `demo123`
- **n8n editor**: admin / changeme
