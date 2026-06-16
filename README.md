# EkJaga AI

Hosted AI-assisted omnichannel communication MVP for small businesses.

## Stack

- React, TypeScript, Vite, React Router, Tailwind CSS
- Supabase PostgreSQL, Auth, Storage, Realtime, Edge Functions, Cron
- Groq for hosted AI and Whisper speech-to-text
- Gemini for hosted text-to-speech
- Vercel for the static React/Vite frontend

Backend functions, webhooks, AI calls, channel sends, and secrets stay in
Supabase. Vercel receives only browser-safe `VITE_*` environment values.

## Prerequisites

- Node.js 22 LTS
- pnpm 10.12.4
- Supabase CLI for database and Edge Function work

```bash
corepack enable
corepack prepare pnpm@10.12.4 --activate
```

## Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Verification

Run these before reporting implementation work complete:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Use Playwright for critical flows:

```bash
pnpm test:e2e
```

## Vercel Frontend Deployment

Configure Vercel with:

```text
Framework preset: Vite
Root directory: apps/web
Install command: pnpm install --frozen-lockfile
Build command: pnpm build
Output directory: dist
Node.js version: 22 LTS
```

The repository includes `vercel.json` so React Router deep links rewrite to
`index.html`.

Public frontend variables:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_APP_ENV=
VITE_TURNSTILE_SITE_KEY=
```

Never put service-role keys, Groq, Gemini, Telegram, Meta, WhatsApp, or
Messenger secrets in Vercel frontend variables.

## Work Package Status

WP-01 creates the repository foundation only. It intentionally does not implement
auth, database tables, RLS, chat persistence, AI, voice, or channel integrations.
