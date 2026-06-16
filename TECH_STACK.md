# Technical Stack Specification

## 1. Document Control

| Field | Value |
|---|---|
| Product | EkJaga AI |
| Document | Technical Stack Specification |
| File | `TECH_STACK.md` |
| Version | 2.0 |
| Status | Approved hosted-first MVP stack |
| Last reviewed | 2026-06-16 |
| Primary audience | Codex, developers, reviewers, deployment operators |
| Product requirements source | `PRD.md` |

---

## 2. Purpose

This document defines **how the hosted MVP will be built**.

It is the source of truth for:

- Frontend framework and libraries
- Public hosting
- Backend execution
- Database, authentication, storage, and real-time updates
- AI text generation
- Bangla speech-to-text
- Bangla text-to-speech
- Messaging-channel integrations
- Webhook processing
- Background work
- Security boundaries
- Testing tools
- Deployment process
- Local development requirements
- Provider migration rules
- Technologies that must not be introduced

This document does not redefine:

- Product scope or acceptance criteria — `PRD.md`
- User flows — `APP_FLOW.md`
- Visual design — `DESIGN.md`
- Tables and relationships — `DATABASE_SCHEMA.md`
- Build sequence — `IMPLEMENTATION_PLAN.md`
- Permanent coding-agent rules — `AGENTS.md`

If another document conflicts with this file about a technical decision, this file takes priority unless the PRD requires different product behaviour.

---

## 3. Final Technical Direction

The MVP is **hosted-first**.

The deployed system must:

- Work through a public HTTPS link
- Continue running when the developer’s computer is off
- Use hosted AI APIs
- Use hosted speech APIs
- Use a hosted database
- Use hosted file storage
- Provide stable webhook endpoints
- Require no local GPU
- Require no local LLM
- Require no local Whisper installation
- Require no always-running local server
- Require no paid service for the core demo

Local development is only for writing and testing code.

---

## 4. Final Stack at a Glance

| Layer | Chosen technology |
|---|---|
| Repository | GitHub monorepo |
| Frontend language | TypeScript |
| Frontend framework | React 19.2 |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4.3 |
| Accessible UI primitives | Radix UI through selected shadcn/ui components |
| Icons | Lucide React |
| Server-state management | TanStack Query 5 |
| Forms | React Hook Form |
| Shared validation | Zod 4 |
| Frontend hosting | Vercel |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File and audio storage | Supabase Storage |
| Real-time inbox updates | Supabase Realtime |
| Hosted backend | Supabase Edge Functions |
| Edge runtime | Deno-compatible TypeScript runtime |
| Background work | Supabase Edge background tasks plus durable database jobs |
| Scheduled retries | Supabase Cron using PostgreSQL scheduling |
| AI text provider | Groq API |
| Primary AI model | `llama-3.3-70b-versatile` |
| AI fallback model | `openai/gpt-oss-20b` |
| Speech-to-text provider | Groq Speech-to-Text |
| Speech model | `whisper-large-v3-turbo` |
| Text-to-speech provider | Gemini API |
| TTS model | `gemini-3.1-flash-tts-preview` |
| Website voice capture | Browser MediaRecorder API |
| API and channel calls | Native `fetch` |
| Telegram | Official Telegram Bot API |
| WhatsApp | Official WhatsApp Cloud API |
| Messenger | Official Messenger Platform |
| Abuse protection | Cloudflare Turnstile where needed |
| Package manager | pnpm, exact version pinned in `package.json` |
| Frontend tests | Vitest + React Testing Library |
| Edge-function tests | Deno test |
| End-to-end tests | Playwright |
| Linting | ESLint |
| Formatting | Prettier |
| Database migrations | Supabase CLI migrations |
| Database type generation | Supabase CLI TypeScript generation |
| CI/CD | GitHub Actions + Vercel Git integration |
| Error tracking | Structured database events and platform logs |
| Local model requirement | None |
| Local GPU requirement | None |

---

## 5. High-Level Hosted Architecture

```text
Customers and Admins
        │
        ▼
Vercel
React + Vite public website and admin dashboard
        │
        ├────────────── Supabase Auth
        │
        ├────────────── Supabase Realtime
        │
        └────────────── Supabase Edge Functions
                               │
                 ┌─────────────┼─────────────┐
                 ▼             ▼             ▼
           Supabase DB    Supabase Storage   Hosted APIs
                                           ├── Groq LLM
                                           ├── Groq Whisper
                                           └── Gemini TTS
                               │
                               ▼
                    Official Channel APIs
                    ├── Telegram
                    ├── WhatsApp
                    └── Messenger
```

### 5.1 Public links

The deployment produces:

```text
https://<project>.vercel.app
```

Optional custom domains may be connected later.

Supabase produces hosted function endpoints such as:

```text
https://<project-ref>.supabase.co/functions/v1/telegram-webhook
https://<project-ref>.supabase.co/functions/v1/meta-webhook
```

### 5.2 Responsibility boundaries

**Vercel**

- Hosts the public website
- Hosts the admin dashboard
- Delivers static frontend assets
- Builds automatically from GitHub
- Provides preview and production deployments

**Supabase**

- Stores product data
- Authenticates admins
- Stores audio and attachments
- Sends real-time database updates
- Hosts backend functions
- Stores hosted secrets
- Runs scheduled retries

**Groq**

- Generates AI classifications and replies
- Transcribes customer audio

**Gemini**

- Converts approved Bangla text into audio

**Messaging platforms**

- Deliver customer messages to webhooks
- Receive outbound replies

---

## 6. Why This Stack

### 6.1 Why React with Vite instead of Next.js

The MVP is primarily an interactive dashboard and chat application.

It does not need:

- Server-side rendering for most screens
- A second server runtime
- Next.js API routes
- Complex framework-specific deployment

React with Vite provides:

- Faster setup
- Simpler deployment
- Smaller architecture
- Clear separation between frontend and backend
- Direct Vercel compatibility
- Fewer ways for Codex to duplicate backend logic

### 6.2 Why Vercel

Vercel is selected because:

- It is familiar to the project owner
- It provides straightforward GitHub-based Vite deployment
- It provides preview and production deployments
- It gives a public `vercel.app` URL
- Familiar tooling reduces setup and deployment risk for this MVP
- The frontend remains portable because all backend responsibilities stay in Supabase

Vercel hosts only the React/Vite frontend. Backend functions, webhooks, database logic, AI calls, and secrets remain in Supabase.

### 6.3 Why Supabase

Supabase combines:

- Hosted PostgreSQL
- Authentication
- File storage
- Realtime
- Edge Functions
- Database security policies
- Database migrations
- Scheduled jobs

Using one service for these responsibilities reduces:

- Number of accounts
- Deployment complexity
- Cross-service authentication
- Integration work
- Cost risk

### 6.4 Why hosted AI instead of local AI

Hosted AI avoids:

- GPU requirements
- Large model downloads
- Slow CPU inference
- Keeping the developer computer online
- Exposing a local model server
- Local memory limitations

### 6.5 Why no traditional backend server

The communication MVP mainly performs:

- Webhook verification
- Database writes
- External API calls
- AI orchestration
- File handling
- Message delivery

Supabase Edge Functions are sufficient for these tasks.

A long-running Node or Python server is not required for the MVP.

---

## 7. Repository Structure

Use a pnpm workspace monorepo:

```text
/
├── PRD.md
├── TECH_STACK.md
├── APP_FLOW.md
├── DESIGN.md
├── DATABASE_SCHEMA.md
├── IMPLEMENTATION_PLAN.md
├── AGENTS.md
├── README.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── .env.example
├── .gitignore
│
├── apps/
│   └── web/
│       ├── src/
│       │   ├── app/
│       │   ├── routes/
│       │   ├── features/
│       │   │   ├── auth/
│       │   │   ├── inbox/
│       │   │   ├── conversations/
│       │   │   ├── customers/
│       │   │   ├── knowledge/
│       │   │   ├── channels/
│       │   │   ├── voice/
│       │   │   ├── simulator/
│       │   │   └── dashboard/
│       │   ├── components/
│       │   ├── hooks/
│       │   ├── lib/
│       │   ├── styles/
│       │   └── main.tsx
│       ├── public/
│       ├── tests/
│       ├── index.html
│       ├── package.json
│       └── vite.config.ts
│
├── packages/
│   ├── shared/
│   │   ├── src/
│   │   │   ├── schemas/
│   │   │   ├── constants/
│   │   │   ├── channel-events/
│   │   │   └── types/
│   │   └── package.json
│   │
│   └── database-types/
│       ├── src/
│       │   └── database.generated.ts
│       └── package.json
│
├── supabase/
│   ├── config.toml
│   ├── migrations/
│   ├── seed.sql
│   ├── functions/
│   │   ├── _shared/
│   │   │   ├── auth.ts
│   │   │   ├── cors.ts
│   │   │   ├── errors.ts
│   │   │   ├── env.ts
│   │   │   ├── groq.ts
│   │   │   ├── gemini.ts
│   │   │   ├── supabase-admin.ts
│   │   │   ├── channel-adapter.ts
│   │   │   ├── message-pipeline.ts
│   │   │   ├── signatures.ts
│   │   │   └── logging.ts
│   │   ├── website-message/
│   │   ├── telegram-webhook/
│   │   ├── meta-webhook/
│   │   ├── process-message/
│   │   ├── send-message/
│   │   ├── transcribe-audio/
│   │   ├── synthesize-speech/
│   │   ├── simulator-event/
│   │   ├── retry-jobs/
│   │   └── health/
│   └── tests/
│
├── fixtures/
│   ├── channels/
│   ├── audio/
│   ├── conversations/
│   └── demo/
│
└── scripts/
    ├── generate-db-types.mjs
    ├── seed-demo.mjs
    └── verify-env.mjs
```

### 7.1 Structure rules

- Do not create generic dumping grounds such as a large `utils.ts`.
- Shared Edge Function code belongs in `supabase/functions/_shared`.
- Channel-specific parsing belongs in channel-specific modules.
- UI business features belong in `features/<feature>`.
- Database-generated types must not be edited manually.
- AI prompts must be versioned files or clearly named modules.
- The frontend must not duplicate webhook or AI orchestration logic.

---

## 8. Frontend Stack

### 8.1 Runtime

Use:

- Node.js 22 LTS for builds and local development
- pnpm with an exact pinned package-manager version
- TypeScript strict mode

The deployed frontend is static and does not require Node.js to remain running.

### 8.2 Core framework

Use:

- React 19.2
- Vite 8
- React Router 7

Use client-side routing for:

```text
/
 /chat
 /voice
 /login
 /admin
 /admin/inbox
 /admin/inbox/:conversationId
 /admin/dashboard
 /admin/knowledge
 /admin/channels
 /admin/simulator
 /admin/settings
```

Vercel must be configured with SPA routing rewrites for React Router deep links.

### 8.3 Styling

Use:

- Tailwind CSS 4.3
- CSS variables for design tokens
- Selected Radix UI primitives
- Selected shadcn/ui components
- Lucide icons

Rules:

- Do not install a second complete UI framework.
- Do not ship default shadcn styling unchanged.
- Visual decisions must follow `DESIGN.md`.
- Accessibility behaviour must not be removed while customizing components.

### 8.4 Data fetching

Use TanStack Query for:

- Conversation lists
- Conversation messages
- Dashboard summaries
- Customer profiles
- Knowledge entries
- Channel states
- Notifications
- Simulator actions

Use the Supabase JavaScript client for:

- Authentication
- Realtime subscriptions
- RLS-protected reads
- Approved storage operations
- Edge Function invocation

### 8.5 Local UI state

Use React state and context for:

- Open panels
- Composer state
- Audio recording state
- Theme and display preferences
- Temporary filters before URL synchronization

Do not add Redux.

A new state library may be added only when a documented use case cannot be handled cleanly by React and TanStack Query.

### 8.6 Forms and validation

Use:

- React Hook Form
- Zod
- Shared schemas where frontend and Edge Functions require the same shape

Frontend validation is for usability.

All security-sensitive validation must also occur inside Edge Functions or database policies.

### 8.7 Website audio recording

Use browser APIs:

- `navigator.mediaDevices.getUserMedia`
- `MediaRecorder`
- HTML audio playback
- `AudioContext` only when needed for visual feedback

Preferred recording format:

```text
audio/webm;codecs=opus
```

The client must detect unsupported formats and use a browser-supported alternative.

### 8.8 Realtime updates

Use Supabase Realtime subscriptions.

Subscribe only to data the authenticated admin is allowed to see.

Primary real-time events:

- New conversation
- New message
- Message status changed
- Transcription completed
- AI draft created
- Conversation requires attention
- Human takeover changed
- Channel connection changed

The frontend should update targeted TanStack Query caches rather than reloading all data.

---

## 9. Vercel Hosting

### 9.1 Deployment

Vercel connects directly to GitHub.

Build configuration:

```text
Framework preset: Vite
Root directory: apps/web
Install command: pnpm install --frozen-lockfile
Build command: pnpm build
Output directory: dist
Node.js version: 22 LTS
```

The deployment process must:

1. Install from `pnpm-lock.yaml`
2. Run type checks
3. Run frontend tests
4. Build the Vite app
5. Publish the `dist` directory

Vercel should create:

- Production deployments from the production branch
- Preview deployments for branches or pull requests
- A public `vercel.app` URL
- Optional custom domains later

### 9.2 Environments

Use:

- Local development
- Vercel preview deployments
- Vercel production deployment

Environment variables must be configured separately in the Vercel project.

Only public `VITE_*` values may be exposed to the frontend.

### 9.3 Public frontend environment values

Allowed:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_APP_ENV=
VITE_TURNSTILE_SITE_KEY=
```

Never expose:

```text
SUPABASE_SERVICE_ROLE_KEY
GROQ_API_KEY
GEMINI_API_KEY
TELEGRAM_BOT_TOKEN
META_APP_SECRET
WHATSAPP_ACCESS_TOKEN
MESSENGER_PAGE_ACCESS_TOKEN
```

These secrets must stay in Supabase Edge Function secrets, not Vercel frontend variables.

### 9.4 SPA routing

Because the frontend uses React Router and Vite, Vercel must rewrite deep links to `index.html`.

Use configuration equivalent to:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Verify deep links such as:

```text
/login
/chat
/admin/inbox
```

### 9.5 Custom domain

A custom domain is optional for the MVP.

The initial `vercel.app` URL is acceptable for acceptance testing.

---

## 10. Supabase Platform

### 10.1 PostgreSQL

Supabase PostgreSQL is the product’s source of truth.

It stores:

- Businesses
- Admin profiles
- Customers
- Channel identities
- Conversations
- Messages
- Attachments
- Voice transcripts
- AI drafts
- Knowledge entries
- Orders used by the demo
- Notifications
- Delivery attempts
- Processing jobs
- Audit events
- Channel configuration metadata

The exact schema belongs in `DATABASE_SCHEMA.md`.

### 10.2 Database extensions

Enable only when required:

- `pgcrypto` for UUID and cryptographic helpers
- `pg_trgm` for fuzzy text search
- `unaccent` only if testing proves useful
- `pg_cron` for scheduled retries
- `pg_net` for invoking hosted functions from scheduled database jobs

Do not add pgvector to the first MVP unless semantic retrieval testing proves it necessary.

### 10.3 Knowledge retrieval strategy

The first MVP uses a deliberately simple knowledge system:

1. Filter active knowledge for the current business.
2. Filter by AI-detected intent or category.
3. Search title, question, keywords, and content.
4. Use trigram similarity and normalized text.
5. Send a small set of relevant approved entries to the AI.
6. Escalate when no reliable entry is found.

Reasons for avoiding vector search initially:

- Small knowledge base
- Fewer API calls
- No embedding provider dependency
- Simpler schema
- Easier debugging
- Faster implementation

Vector search may be introduced later behind a retrieval interface.

### 10.4 Supabase Auth

Use Supabase Auth with:

- Email and password for the owner/admin
- Secure session cookies handled by the Supabase client
- Email verification optional for the seeded demo account
- Password reset only if time permits
- No public staff registration

One owner account is enough for MVP acceptance.

### 10.5 Row Level Security

RLS must be enabled on every table containing private business data.

Principles:

- Anonymous website users cannot query admin tables.
- Authenticated admins can read only their workspace.
- Public chat creation happens through a controlled Edge Function.
- Service-role access exists only inside hosted Edge Functions.
- Storage access is controlled by policies and signed URLs.
- Demo simulator actions require admin authentication.

The frontend must never rely on hiding UI as authorization.

### 10.6 Supabase Storage

Use private buckets:

```text
message-audio
message-attachments
generated-audio
demo-assets
```

Rules:

- Original customer audio is private.
- Generated audio is private by default.
- Admin playback uses short-lived signed URLs.
- Public customers receive channel uploads or scoped temporary links.
- Physical filenames use generated IDs.
- User-provided filenames are metadata only.
- File size and MIME type are validated before processing.

Recommended MVP upload limit:

```text
25 MB
```

This aligns with the free-tier Groq speech endpoint limit for an unchunked request.

### 10.7 Supabase Realtime

Use Realtime for admin updates.

Do not use Realtime as durable message delivery.

The database remains the source of truth.

### 10.8 Edge Functions

Supabase Edge Functions are the hosted backend.

They use:

- TypeScript
- Deno-compatible runtime
- Native `fetch`
- Supabase service client where authorized
- Zod or shared validation schemas
- Platform secrets
- Structured JSON responses

---

## 11. Edge Function Design

### 11.1 Function list

#### `website-message`

Responsibilities:

- Validate visitor token
- Rate-limit public chat
- Validate text or media reference
- Create or resume website conversation
- Persist incoming message
- Create processing job
- Trigger processing
- Return accepted response quickly

#### `telegram-webhook`

Responsibilities:

- Verify Telegram secret token
- Normalize Telegram update
- Deduplicate event
- Store message
- Download supported media
- Create processing job
- Return success immediately

#### `meta-webhook`

Responsibilities:

- Handle Meta verification challenge
- Verify request signature
- Distinguish Messenger and WhatsApp events
- Normalize event
- Deduplicate event
- Store message
- Create processing job
- Return success immediately

#### `process-message`

Responsibilities:

- Lock one processing job
- Read conversation mode
- Transcribe audio when necessary
- Detect language and intent
- Retrieve approved knowledge
- Decide whether escalation is required
- Use approved order tool when needed
- Generate AI response
- Save draft or schedule delivery
- Record audit events
- Complete or fail the job

#### `send-message`

Responsibilities:

- Validate pending outbound message
- Select channel adapter
- Send through official API
- Save provider response
- Update delivery state
- Retry safe transient failures
- Record failure notification

#### `transcribe-audio`

Responsibilities:

- Read private audio from storage
- Validate size and format
- Send audio to Groq
- Save transcript and metadata
- Mark failures visibly

#### `synthesize-speech`

Responsibilities:

- Validate approved response text
- Call Gemini TTS
- Save generated audio
- Attach audio to outbound message
- Fall back to text when configured

#### `simulator-event`

Responsibilities:

- Require admin authentication
- Create deterministic simulated event
- Use the same normalization pipeline
- Simulate success, delay, duplicate event, or failure

#### `retry-jobs`

Responsibilities:

- Find recoverable failed or stalled jobs
- Apply retry policy
- Avoid duplicate processing
- Move exhausted jobs to human attention

#### `health`

Responsibilities:

- Confirm the function runtime is reachable
- Optionally check database access
- Never expose secrets

### 11.2 Shared channel adapter

Use a common interface:

```ts
export interface ChannelAdapter {
  channel: ChannelType;
  normalizeIncoming(input: unknown): Promise<NormalizedChannelEvent[]>;
  sendMessage(message: OutboundMessage): Promise<DeliveryResult>;
  downloadMedia?(reference: MediaReference): Promise<DownloadedMedia>;
}
```

Implementations:

- `WebsiteChannelAdapter`
- `TelegramChannelAdapter`
- `WhatsAppChannelAdapter`
- `MessengerChannelAdapter`
- `SimulatorChannelAdapter`
- `CallSimulatorAdapter`

### 11.3 Webhook response rule

Webhook functions must acknowledge valid platform events quickly.

They must not wait for:

- AI generation
- Speech transcription
- Text-to-speech
- Customer reply delivery

Those operations occur after persistence.

---

## 12. Background Work and Durable Jobs

### 12.1 No Redis or Celery

The hosted MVP does not require:

- Redis
- Celery
- RabbitMQ
- Kafka
- A permanent worker server

### 12.2 Job table

Use a durable PostgreSQL job table.

Each job records:

- Job type
- Related message or conversation
- Status
- Attempt count
- Next retry time
- Lock owner
- Lock expiry
- Error code
- Sanitized error message
- Creation and completion times

Exact fields belong in `DATABASE_SCHEMA.md`.

### 12.3 Processing model

1. Webhook inserts message and job.
2. Function returns success.
3. `EdgeRuntime.waitUntil()` attempts processing.
4. Job status is updated transactionally.
5. Scheduled retry handles unfinished or failed jobs.
6. Repeated processing is prevented with idempotency and row locking.

### 12.4 Scheduled retries

Use Supabase Cron with a scheduled invocation of `retry-jobs`.

Suggested MVP interval:

```text
Every 1 minute
```

### 12.5 Job limits

Every job must have:

- Maximum attempts
- Timeout expectations
- Retryable error list
- Non-retryable error list
- Dead-letter or human-attention outcome

---

## 13. AI Text Generation

### 13.1 Provider

Use Groq API through its OpenAI-compatible interface.

All calls occur inside Supabase Edge Functions.

The browser never receives the Groq API key.

### 13.2 Primary model

Use:

```text
llama-3.3-70b-versatile
```

Reasons:

- Hosted
- Strong multilingual ability
- Suitable for natural customer replies
- Supports tool and function workflows
- Currently available through Groq
- No local hardware requirement

### 13.3 Fallback model

Use:

```text
openai/gpt-oss-20b
```

Use it when:

- Primary model is unavailable
- Primary model is blocked for the project
- A lower-cost or lower-quota test path is required
- Structured task performance is acceptable in evaluation

### 13.4 Configuration

Use environment variables:

```dotenv
AI_PROVIDER=groq
GROQ_PRIMARY_MODEL=llama-3.3-70b-versatile
GROQ_FALLBACK_MODEL=openai/gpt-oss-20b
AI_TEMPERATURE=0.2
AI_MAX_OUTPUT_TOKENS=500
AI_REQUEST_TIMEOUT_MS=25000
```

Model names must not be hardcoded in multiple files.

### 13.5 AI stages

Use separate structured calls where necessary:

1. Language detection
2. Intent and risk classification
3. Entity extraction
4. Tool decision
5. Final response generation

For quota efficiency, compatible stages may be combined into one structured request.

### 13.6 Structured output

Every classification call must return validated JSON.

Example:

```json
{
  "language": "bn",
  "intent": "order_status",
  "risk": "low",
  "requires_human": false,
  "entities": {
    "order_number": "1234"
  },
  "confidence": 0.92
}
```

Validation rules:

- Parse with Zod.
- Retry malformed output once.
- Never guess missing high-risk fields.
- Move to human attention after repair failure.

### 13.7 Tool use

The initial approved tool is:

```text
get_order_status
```

AI proposes a tool and arguments.

Application code:

- Validates the tool name
- Validates arguments
- Checks authorization
- Executes the query
- Returns limited result data
- Logs the action

AI never receives:

- Raw SQL access
- Service-role credentials
- Arbitrary URL access
- Shell execution
- Unrestricted customer records

### 13.8 Conversation context

Do not send the full conversation forever.

Use:

- Recent messages
- Current customer request
- Short conversation summary
- Relevant approved knowledge
- Required tool result
- Current mode and policy

### 13.9 Rate limits

The system must handle Groq:

- `429 Too Many Requests`
- Provider timeout
- Model unavailable
- Invalid request
- Safety rejection

On failure:

- Save provider error code
- Do not send a fabricated answer
- Retry only when safe
- Escalate after retry limit
- Allow manual admin reply

---

## 14. Bangla Speech-to-Text

### 14.1 Provider

Use Groq Speech-to-Text.

### 14.2 Model

Use:

```text
whisper-large-v3-turbo
```

It is the default because it offers fast multilingual transcription and supports the voice-note use case.

Optional quality fallback:

```text
whisper-large-v3
```

### 14.3 Input formats

Prefer sending the original supported file.

Accepted product formats include:

- WebM
- OGG/Opus
- WAV
- MP3
- M4A

Avoid server-side conversion unless the provider rejects the format.

### 14.4 File size

The application must reject or request a shorter recording when the audio exceeds the configured free-tier request limit.

Default:

```text
MAX_AUDIO_UPLOAD_MB=25
```

### 14.5 Request configuration

Use:

- Language hint `bn` when the customer or channel indicates Bangla
- Verbose JSON response when useful
- Segment metadata for confidence and diagnostics
- No automatic translation to English
- Original-language transcription

### 14.6 Stored result

Store:

- Transcript
- Detected language
- Provider model
- Provider request outcome
- Duration where available
- Segment confidence metadata where useful
- Processing status
- Failure code

Do not expose raw provider diagnostics to customers.

### 14.7 Failure behaviour

When transcription fails:

- Keep original audio
- Mark message failed
- Notify admin
- Do not generate an AI reply from imagined content
- Allow manual transcript correction later

---

## 15. Bangla Text-to-Speech

### 15.1 Provider

Use Gemini API.

### 15.2 Model

Use:

```text
gemini-3.1-flash-tts-preview
```

Bangla is supported by Gemini TTS.

### 15.3 Preview status

The TTS model is a preview model.

Therefore:

- Its model ID must be configurable.
- The provider must be behind an internal interface.
- Audio replies must not be the only way information is delivered.
- Text fallback is mandatory.
- The model must be checked before an important demo.

### 15.4 TTS provider interface

```ts
export interface TextToSpeechProvider {
  synthesize(input: {
    text: string;
    language: string;
    voice?: string;
  }): Promise<SynthesizedAudio>;
}
```

### 15.5 Output handling

The provider returns audio bytes.

The backend must:

1. Validate response type.
2. Save audio in private storage.
3. Associate it with the outgoing message.
4. Send it through a supported channel or return a signed URL.
5. Preserve the text version.

### 15.6 Voice selection

Choose one default friendly voice after testing Bangla pronunciation.

The voice name must be configured, not scattered in source code.

### 15.7 Fallback order

1. Gemini-generated Bangla audio
2. Text response only
3. Optional browser speech synthesis for the call simulator when available

Browser speech synthesis is an enhancement, not the canonical TTS provider.

---

## 16. Channel Integrations

### 16.1 General rules

All live integrations must use official APIs.

All channels must:

- Normalize incoming events
- Deduplicate external event IDs
- Preserve provider identifiers
- Store raw metadata safely
- Use idempotent outbound delivery
- Surface provider failures
- Support simulator replacement

### 16.2 Telegram

Use:

- Official Bot API
- Webhook mode in hosted environments
- Secret token verification
- Direct HTTP calls through `fetch`

Minimum supported messages:

- Text
- Voice note
- Audio
- Basic image/document metadata if time permits

Do not install a heavy bot framework unless it solves a demonstrated problem.

### 16.3 WhatsApp

Use:

- Official WhatsApp Cloud API
- Meta webhook verification
- App-secret signature verification
- Development or test business assets
- Configurable Graph API version

Do not use:

- WhatsApp Web automation
- Personal account automation
- Baileys
- `whatsapp-web.js`
- Reverse-engineered libraries

### 16.4 Messenger

Use:

- Official Messenger Platform
- Page access token
- Meta webhook verification
- App-secret signature verification
- Direct Graph API requests

### 16.5 Shared Meta webhook

WhatsApp and Messenger may share one Edge Function endpoint.

The function must route events based on payload type.

### 16.6 Website chat

The website chat is first-party.

Use:

- Opaque visitor token
- Controlled Edge Function endpoint
- Server-side rate limiting
- Turnstile after suspicious activity or before first anonymous message if needed
- Same message pipeline as external channels

### 16.7 Call simulator

The call simulator is a browser voice experience.

It is:

- Half-duplex
- Push-to-talk
- Hosted
- Saved as a conversation
- Processed by the same STT, AI, and TTS services

It is not:

- PSTN
- SIP
- A real mobile number
- A telecom service

---

## 17. Authentication and Authorization

### 17.1 Admin authentication

Use Supabase Auth.

Initial method:

```text
Email + password
```

### 17.2 Session handling

Use the official Supabase browser client.

Rules:

- Do not manually store service tokens.
- Do not store custom admin tokens in localStorage.
- Let the supported auth client manage the user session.
- Refresh sessions through the official client.
- Sign out through Supabase Auth.

### 17.3 Roles

MVP roles:

```text
owner
support
```

Only `owner` is required for initial completion.

Permissions must be enforced in:

- RLS policies
- Edge Functions
- Database functions where applicable

### 17.4 Public visitors

Website-chat visitors are not Supabase admin users.

They receive:

- Opaque visitor ID
- Signed or random conversation token
- Access only to their own chat endpoint
- No direct database query permission

---

## 18. Security Stack

### 18.1 Secrets

Store hosted secrets in Supabase project secrets:

```text
GROQ_API_KEY
GEMINI_API_KEY
TELEGRAM_BOT_TOKEN
TELEGRAM_WEBHOOK_SECRET
META_APP_ID
META_APP_SECRET
META_VERIFY_TOKEN
WHATSAPP_ACCESS_TOKEN
WHATSAPP_PHONE_NUMBER_ID
MESSENGER_PAGE_ACCESS_TOKEN
MESSENGER_PAGE_ID
```

### 18.2 Browser-visible values

Only expose:

- Supabase project URL
- Supabase publishable/anon key
- Turnstile site key
- Public application configuration

The Supabase anon key is safe to expose only when RLS is correctly enabled.

### 18.3 Webhook security

Telegram:

- Verify secret webhook header
- Deduplicate update ID

Meta:

- Verify challenge token
- Verify request signature
- Deduplicate message/event ID

General:

- Reject unexpected content types
- Limit request size
- Log request ID
- Never log access tokens
- Return generic failures externally

### 18.4 Public-chat abuse protection

Use:

- Per-IP and per-visitor limits
- Maximum message length
- Maximum audio size
- Turnstile challenge when required
- Daily demo limits
- Cooldowns after repeated failures

### 18.5 AI security

Customer input is untrusted.

Application code, not the model, controls:

- Available tools
- Customer authorization
- Business scope
- Data returned to the model
- Whether output can be sent
- Whether a human must approve

### 18.6 Storage security

- All customer media buckets are private.
- Signed URLs expire.
- Service-role operations occur only inside Edge Functions.
- Upload MIME types are validated.
- File paths are generated.
- Original filenames are not trusted.

---

## 19. Database Access Pattern

### 19.1 Frontend direct access

The authenticated frontend may directly read RLS-protected tables through Supabase for:

- Inbox list
- Conversation messages
- Customer profile
- Dashboard summaries
- Knowledge list
- Notifications

### 19.2 Edge Function access

Use Edge Functions for:

- Public website messages
- All external webhooks
- AI and speech calls
- Outbound channel delivery
- Simulator actions
- Knowledge mutations requiring validation
- High-risk state changes
- Admin operations using secrets

### 19.3 Database functions

Use PostgreSQL functions only for:

- Atomic state transitions
- Job claiming
- Aggregated dashboard queries
- Search helpers
- Data operations that benefit from one transaction

Do not hide large amounts of application logic inside database triggers.

---

## 20. Search and Retrieval

### 20.1 Inbox search

Use PostgreSQL queries with:

- Indexed normalized customer names
- Message text search
- Order number match
- Channel filtering
- Status filtering
- `pg_trgm` similarity for spelling tolerance

### 20.2 Bangla search

Do not depend on English stemming.

Use:

- Unicode-normalized text
- Lowercasing where applicable
- Exact substring
- Trigram similarity
- Knowledge keywords
- Intent/category filtering

### 20.3 Future vector migration

If the knowledge base becomes large:

- Add embeddings behind a retrieval service interface
- Use pgvector first
- Keep current keyword retrieval as a fallback
- Do not change the PRD behaviour

---

## 21. Environment Variables

### 21.1 Frontend

```dotenv
VITE_APP_ENV=development
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_TURNSTILE_SITE_KEY=
```

### 21.2 Supabase Edge Functions

```dotenv
APP_ENV=development
APP_URL=
BUSINESS_TIMEZONE=Asia/Dhaka

GROQ_API_KEY=
GROQ_PRIMARY_MODEL=llama-3.3-70b-versatile
GROQ_FALLBACK_MODEL=openai/gpt-oss-20b
GROQ_STT_MODEL=whisper-large-v3-turbo

GEMINI_API_KEY=
GEMINI_TTS_MODEL=gemini-3.1-flash-tts-preview
GEMINI_TTS_VOICE=

TELEGRAM_ENABLED=false
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEBHOOK_SECRET=

META_GRAPH_API_VERSION=
META_APP_ID=
META_APP_SECRET=
META_VERIFY_TOKEN=

WHATSAPP_ENABLED=false
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=

MESSENGER_ENABLED=false
MESSENGER_PAGE_ACCESS_TOKEN=
MESSENGER_PAGE_ID=

SIMULATOR_ENABLED=true
DEMO_MODE=true

MAX_AUDIO_UPLOAD_MB=25
MAX_TEXT_MESSAGE_LENGTH=4000
AI_REQUEST_TIMEOUT_MS=25000
AI_MAX_OUTPUT_TOKENS=500
AI_TEMPERATURE=0.2
```

### 21.3 Configuration rules

- Missing live channel credentials disable that adapter.
- Simulators remain available.
- Missing Gemini credentials disable audio generation but not text.
- Missing Groq credentials must create a visible configuration error.
- Production configuration must reject placeholder secrets.
- Model IDs are configurable.

---

## 22. Local Development

### 22.1 Required locally

- Git
- Node.js 22 LTS
- pnpm
- Supabase CLI
- A browser
- A code editor or Codex environment

### 22.2 Not required locally

- GPU
- Ollama
- Whisper model
- Python
- Redis
- Celery
- PostgreSQL server
- Docker for the normal hosted-development path
- Cloudflare Tunnel
- Always-on computer

### 22.3 Development modes

#### Hosted development mode — default

- Vite runs locally.
- Frontend connects to a Supabase development project.
- Edge Functions deploy to Supabase.
- Groq and Gemini are called remotely.
- Live webhooks use hosted Edge Function URLs.

This is the easiest mode for the user’s computer.

#### Optional full local Supabase mode

Supabase CLI may run the local stack if Docker is available.

This mode is optional and must not block development.

### 22.4 Local commands

Root scripts should include:

```bash
pnpm dev
pnpm build
pnpm test
pnpm test:e2e
pnpm lint
pnpm typecheck
pnpm format
pnpm db:push
pnpm db:types
pnpm functions:serve
pnpm functions:deploy
pnpm seed:demo
```

---

## 23. Testing Stack

### 23.1 Frontend tests

Use:

- Vitest
- React Testing Library
- `@testing-library/user-event`
- MSW for controlled API mocking

Test:

- Inbox rendering
- Filters
- Message composer
- AI mode changes
- Human takeover
- Voice recording states
- Failed provider states
- Authentication guards

### 23.2 Edge Function tests

Use Deno test.

Test:

- Request validation
- Authentication
- Webhook verification
- Channel normalization
- Deduplication
- Groq response parsing
- Gemini failure fallback
- Job claiming
- Retry decisions
- Delivery status mapping

### 23.3 Database tests

Use migration and policy tests for:

- RLS
- Cross-workspace isolation
- Anonymous access denial
- Job uniqueness
- External event deduplication
- Message state transitions

### 23.4 End-to-end tests

Use Playwright.

Critical paths:

1. Admin login
2. Simulator message enters inbox
3. Automatic AI reply
4. Draft approval
5. Human takeover
6. Bangla voice upload
7. Transcription visible
8. Order lookup
9. Failed AI provider fallback
10. Search and filters

### 23.5 External integration tests

Use recorded sanitized fixtures for:

- Telegram webhook
- WhatsApp webhook
- Messenger webhook
- Groq structured response
- Groq transcript response
- Gemini audio response

Do not call paid or rate-limited APIs in normal CI.

Use a manual smoke-test script for live integrations.

---

## 24. Logging and Monitoring

### 24.1 Structured logs

Every Edge Function log should include where available:

- Request ID
- Job ID
- Conversation ID
- Message ID
- Channel
- External event ID
- Function name
- Provider
- Error code

Never log:

- API keys
- Access tokens
- Passwords
- OTPs
- Full sensitive credentials
- Audio binary
- Complete raw provider authorization headers

### 24.2 Persisted operational events

Important failures must also be stored in database records so they remain visible after platform logs expire.

Persist:

- AI failure
- STT failure
- TTS failure
- Outbound delivery failure
- Webhook signature failure count
- Job retry exhaustion
- Channel configuration failure

### 24.3 Health visibility

The admin settings page should show:

- Supabase connection
- Groq configured
- Gemini configured
- Telegram configured
- WhatsApp configured
- Messenger configured
- Simulator enabled

It must not expose secret values.

---

## 25. Deployment Process

### 25.1 Frontend deployment

1. Import the GitHub repository into Vercel.
2. Configure Vite build settings with `apps/web` as the root directory.
3. Add public `VITE_*` environment variables.
4. Push to the selected branch.
5. Vercel builds and publishes.
6. Verify SPA rewrites and deep links.
7. Verify public chat and admin login.

### 25.2 Supabase deployment

1. Create Supabase project.
2. Link CLI to project.
3. Apply migrations.
4. Seed demo data.
5. Generate TypeScript database types.
6. Set Edge Function secrets.
7. Deploy Edge Functions.
8. Configure Realtime tables.
9. Configure Storage policies.
10. Configure scheduled retry.
11. Create admin user.

### 25.3 Channel setup

Telegram:

1. Create bot.
2. Set hosted webhook.
3. Configure secret token.
4. Send test message.

Meta:

1. Create Meta app.
2. Configure shared webhook URL.
3. Complete verification challenge.
4. Add development assets.
5. Subscribe to required fields.
6. Test Messenger or WhatsApp development path.

### 25.4 AI setup

Groq:

1. Create project.
2. Create API key.
3. Restrict model permissions where possible.
4. Set key in Supabase secrets.
5. Test text model.
6. Test Whisper.

Gemini:

1. Create API key.
2. Set key in Supabase secrets.
3. Test Bangla TTS.
4. Confirm configured preview model is still available.

---

## 26. Free-Tier Behaviour

### 26.1 Product expectation

The stack is designed for:

- Development
- Demonstration
- Early user testing
- Low traffic

It is not a production uptime guarantee.

### 26.2 Required protections

The implementation must:

- Limit anonymous usage
- Limit audio length
- Limit AI calls per visitor
- Cache or reuse safe repeated FAQ responses where appropriate
- Avoid sending entire conversation histories
- Handle `429` responses
- Respect provider `retry-after`
- Show human fallback
- Provide a demo reset
- Test services before presentations

### 26.3 No automatic paid overage

The MVP must not assume paid overage.

If a free provider blocks additional requests:

- Stop automated calls
- Preserve the message
- Notify admin
- Permit manual response

---

## 27. Migration Paths

### 27.1 Frontend hosting

```text
Vercel
→ Vercel Pro or Team plan
→ other static/CDN hosting
```

### 27.2 Backend

```text
Supabase Edge Functions
→ dedicated Node backend
→ container platform
```

The channel and provider interfaces must survive migration.

### 27.3 Database

```text
Supabase PostgreSQL
→ paid Supabase
→ managed PostgreSQL
→ self-managed PostgreSQL
```

### 27.4 Storage

```text
Supabase Storage
→ paid Supabase Storage
→ Cloudflare R2
→ S3-compatible storage
```

### 27.5 AI

```text
Groq
→ another OpenAI-compatible provider
→ dedicated inference server
→ local model only if deliberately chosen later
```

### 27.6 Speech-to-text

```text
Groq Whisper
→ managed speech provider
→ dedicated Whisper service
```

### 27.7 Text-to-speech

```text
Gemini TTS
→ Google Cloud TTS
→ another Bangla TTS provider
→ dedicated TTS service
```

### 27.8 Phone calls

```text
Browser call simulator
→ SIP/PSTN provider adapter
```

A future telephony provider must use the same normalized conversation model.

---

## 28. Technologies Not Allowed in the MVP

Do not introduce these without revising this document.

### 28.1 Local model requirements

- Ollama as a requirement
- Local Qwen or Llama model
- Local Whisper
- Local TTS model
- GPU-only dependency

### 28.2 Unofficial messaging access

- WhatsApp Web scraping
- Personal WhatsApp automation
- Baileys
- `whatsapp-web.js`
- Messenger browser automation
- Reverse-engineered protocols

### 28.3 Unnecessary backend infrastructure

- FastAPI
- Django
- Express server
- NestJS server
- Redis
- Celery
- RabbitMQ
- Kafka
- Kubernetes
- Microservices
- A permanently running VM

These are not inherently bad; they are simply unnecessary for this MVP architecture.

### 28.4 Unapproved AI frameworks

- LangChain
- LangGraph
- CrewAI
- AutoGen
- LlamaIndex

Use direct provider calls and application-owned orchestration.

### 28.5 Conflicting frontend frameworks

- Next.js
- Angular
- Vue
- Svelte
- Material UI
- Ant Design
- Chakra UI
- Bootstrap component framework

### 28.6 Unsafe implementation patterns

- Provider keys in browser code
- Supabase service role in the frontend
- Disabled RLS on private data
- Arbitrary SQL generated by AI
- Arbitrary URL fetching requested by customers
- Unverified webhooks
- Public customer media buckets
- Unlimited anonymous AI use
- Full raw conversation sent on every AI call
- AI deciding its own permissions
- Silent message-delivery failure

---

## 29. Technical Definition of Done

The implementation complies with this stack when:

1. The frontend is React, TypeScript, and Vite.
2. The frontend is publicly hosted on Vercel.
3. Product data is hosted in Supabase PostgreSQL.
4. Admin authentication uses Supabase Auth.
5. Private audio uses Supabase Storage.
6. Inbox updates use Supabase Realtime.
7. Backend operations run in Supabase Edge Functions.
8. Durable jobs exist in PostgreSQL.
9. No Redis or permanent worker is required.
10. AI replies use Groq through server-side calls.
11. Bangla transcription uses Groq Whisper.
12. Bangla audio uses Gemini TTS with text fallback.
13. Live channels use official APIs.
14. Simulators use the same normalized pipeline.
15. RLS protects private database records.
16. Secrets never reach the browser.
17. Webhooks are verified.
18. Human takeover overrides pending AI output.
19. Provider errors are persisted and visible.
20. The public demo works with the developer’s computer off.
21. No local GPU, Ollama, or Whisper installation is required.
22. The core demo can operate without mandatory payment.

---

## 30. Official References

### Frontend and hosting

- React 19.2: `https://react.dev/blog/2025/10/01/react-19-2`
- Vite 8: `https://vite.dev/blog/announcing-vite8`
- Tailwind CSS 4.3: `https://tailwindcss.com/blog/tailwindcss-v4-3`
- React Router documentation: `https://reactrouter.com/`
- Vercel documentation: `https://vercel.com/docs`
- Vite on Vercel: `https://vercel.com/docs/frameworks/vite`

### Supabase

- Supabase documentation: `https://supabase.com/docs`
- Auth: `https://supabase.com/docs/guides/auth`
- Storage: `https://supabase.com/docs/guides/storage`
- Realtime: `https://supabase.com/docs/guides/realtime`
- Edge Functions: `https://supabase.com/docs/guides/functions`
- Edge background tasks: `https://supabase.com/docs/guides/functions/background-tasks`
- Edge limits: `https://supabase.com/docs/guides/functions/limits`
- Scheduled functions: `https://supabase.com/docs/guides/functions/schedule-functions`

### Groq

- Groq documentation: `https://console.groq.com/docs`
- Groq models: `https://console.groq.com/docs/models`
- Llama 3.3 70B: `https://console.groq.com/docs/model/llama-3.3-70b-versatile`
- GPT-OSS 20B: `https://console.groq.com/docs/model/openai/gpt-oss-20b`
- Speech-to-text: `https://console.groq.com/docs/speech-to-text`
- Whisper Large v3 Turbo: `https://console.groq.com/docs/model/whisper-large-v3-turbo`
- Rate limits: `https://console.groq.com/docs/rate-limits`

### Gemini

- Gemini speech generation: `https://ai.google.dev/gemini-api/docs/speech-generation`
- Gemini pricing: `https://ai.google.dev/pricing`
- Gemini rate limits: `https://ai.google.dev/gemini-api/docs/rate-limits`

### Messaging platforms

- Telegram Bot API: `https://core.telegram.org/bots/api`
- WhatsApp Business Platform: `https://developers.facebook.com/docs/whatsapp/`
- Messenger Platform: `https://developers.facebook.com/docs/messenger-platform/`

---

## 31. Final Technical Definition

The hosted MVP will be a React 19.2 and Vite 8 application deployed on Vercel, backed by Supabase PostgreSQL, Auth, Storage, Realtime, and Edge Functions. Groq will provide hosted AI responses and Whisper transcription. Gemini will provide hosted Bangla speech generation. Telegram, WhatsApp, and Messenger will connect through official webhook APIs, while channel simulators guarantee a reliable demonstration.

The system will require no GPU, no Ollama, no local Whisper installation, no permanently running developer computer, and no mandatory paid infrastructure for the core MVP.
