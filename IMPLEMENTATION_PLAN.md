# Implementation Plan

## 1. Document Control

| Field | Value |
|---|---|
| Product | EkJaga AI |
| Document | Implementation Plan |
| File | `IMPLEMENTATION_PLAN.md` |
| Version | 1.0 |
| Status | Approved MVP build plan |
| Primary audience | Product owner, Codex, developers, testers |
| Product source | `PRD.md` |
| Technical source | `TECH_STACK.md` |
| Flow source | `APP_FLOW.md` |
| Design source | `DESIGN.md` |
| Data source | `DATABASE_SCHEMA.md` |

---

## 2. Purpose

This document defines **the order in which the MVP should be built**.

It is the source of truth for:

- Delivery sequence
- Milestones
- Dependencies
- Work packages
- Acceptance gates
- Test checkpoints
- Deployment checkpoints
- Demo preparation
- Scope cuts
- Risk management
- Final release checklist

This document does not redefine:

- Product scope — `PRD.md`
- Technology choices — `TECH_STACK.md`
- User journeys — `APP_FLOW.md`
- Visual design — `DESIGN.md`
- Tables and relationships — `DATABASE_SCHEMA.md`
- Permanent coding rules — `AGENTS.md`

If a task conflicts with the PRD, the PRD wins.

If a task conflicts with the technical stack, update the technical document before changing architecture.

---

## 3. Delivery Strategy

The MVP must be built as a sequence of **working vertical slices**, not as isolated frontend, backend, and database projects.

The first successful slice must prove:

```text
Public website chat
→ Hosted Edge Function
→ Supabase database
→ Admin inbox
→ Hosted AI reply
→ Customer receives response
```

After that slice works, expand the same pipeline to:

- Telegram
- WhatsApp simulator
- Messenger simulator
- Voice transcription
- TTS
- Human takeover
- Draft mode
- Order-status tool
- Dashboard
- Demo mode

### 3.1 Core rule

Do not build every page before the communication pipeline works.

### 3.2 Build priority

```text
Working communication
→ Safety and control
→ Voice
→ Additional channels
→ Dashboard and polish
→ Hardening and demo
```

### 3.3 Hosted-first rule

The first usable build must be deployed early.

Do not wait until the end to test:

- Vercel
- Supabase Auth
- Supabase Edge Functions
- Supabase Storage
- Groq
- Gemini
- Telegram webhooks

### 3.4 Scope freeze

P0 requirements are mandatory.

P1 requirements are added only after:

1. Website chat works end-to-end.
2. AI modes work.
3. Human takeover works.
4. Voice transcription works.
5. At least one live channel works.
6. Simulators work.
7. Public deployment works.
8. Critical acceptance tests pass.

---

## 4. Planning Assumptions

This plan assumes:

- One developer or one primary Codex-driven implementation flow
- One business workspace
- One owner/admin account
- Supabase as the hosted backend platform
- Vercel as frontend hosting
- Groq for text AI and Whisper transcription
- Gemini for TTS
- Telegram as the easiest live external channel
- WhatsApp and Messenger simulators always available
- Official Meta development integration attempted but not allowed to block the demo
- No GPU
- No local AI model
- No local Whisper
- No permanent server
- No mandatory paid service

---

## 5. Delivery Target

### 5.1 Recommended target

A strong MVP should be built over **7 focused implementation days**.

### 5.2 Safer target

Allow **10–14 days** for:

- Better mobile polish
- More live-channel testing
- More Bangla evaluation
- Stronger RLS testing
- Better demo reliability
- Better error states

### 5.3 Seven-day milestone map

| Day | Main outcome |
|---|---|
| Day 1 | Repository, Supabase, Auth, design tokens, schema foundation |
| Day 2 | Website chat vertical slice and admin inbox |
| Day 3 | AI modes, human takeover, knowledge, order-status tool |
| Day 4 | Voice upload, Groq Whisper, transcript flow, TTS |
| Day 5 | Telegram live integration and channel simulators |
| Day 6 | Dashboard, notifications, search, filters, mobile polish |
| Day 7 | Security, testing, deployment hardening, seeded demo, final walkthrough |

This is an execution order, not a promise that every environment will behave identically.

---

## 6. Critical Path

The critical path is:

```text
Repository
→ Supabase project
→ Database migrations
→ Auth and RLS
→ Website message function
→ Conversation persistence
→ Admin inbox
→ AI processing
→ Outbound website reply
→ Human takeover
→ Voice processing
→ Telegram
→ Simulators
→ Deployment hardening
```

Tasks outside this path must not delay it.

Examples of non-critical tasks:

- Advanced analytics
- Multiple staff accounts
- Complex customer linking
- Rich attachment previews
- Dark mode
- Advanced charts
- Full Messenger review
- Full WhatsApp production approval
- Custom domain
- Complex animation

---

## 7. Milestone Overview

### Milestone 0 — Project readiness

Outcome:

- Accounts exist
- Secrets are available
- Repository is initialized
- Documents are committed
- Scope is frozen

### Milestone 1 — Hosted foundation

Outcome:

- Vercel deploys
- Supabase project is connected
- Auth works
- Core migrations apply
- RLS blocks unauthorized access

### Milestone 2 — Website chat vertical slice

Outcome:

- Public visitor sends text
- Message persists
- Admin sees it
- AI responds
- Customer sees reply

### Milestone 3 — Safe AI and human control

Outcome:

- Automatic mode
- Draft mode
- Human-only mode
- Human takeover
- Unknown-answer escalation
- Knowledge retrieval
- Order-status tool

### Milestone 4 — Voice

Outcome:

- Customer records Bangla voice
- Audio is stored
- Transcript appears
- AI responds
- TTS audio plays or text fallback works

### Milestone 5 — Channels and simulators

Outcome:

- Telegram works live
- WhatsApp simulator works
- Messenger simulator works
- Call simulator works
- Delivery failures are visible

### Milestone 6 — Operational UI

Outcome:

- Dashboard
- Attention queue
- Search
- Filters
- Notifications
- Channel status
- Mobile usability

### Milestone 7 — Release readiness

Outcome:

- Critical tests pass
- Public deployment works
- Demo reset works
- Secrets are protected
- Final demo flow is reliable

---

# 8. Phase 0 — Project Readiness

## 8.1 Create required accounts

Create and verify:

- GitHub
- Vercel
- Supabase
- Groq
- Google AI/Gemini
- Telegram BotFather
- Meta Developer account

Meta access is desirable but not a blocker.

## 8.2 Create repository

Create one GitHub repository.

Commit these documents first:

```text
PRD.md
TECH_STACK.md
APP_FLOW.md
DESIGN.md
DATABASE_SCHEMA.md
IMPLEMENTATION_PLAN.md
```

Add `AGENTS.md` later as the coding-agent entry point.

## 8.3 Define environment ownership

Create:

- Development Supabase project
- Production/demo Supabase project, if practical
- Vercel preview deployments
- Vercel production deployment

For a very short MVP, one Supabase project may be used carefully, but demo and development data must remain separable.

## 8.4 Record secrets outside Git

Prepare values for:

- Supabase URL
- Supabase publishable key
- Supabase service secrets
- Groq API key
- Gemini API key
- Telegram bot token
- Telegram webhook secret
- Meta app secret and verify token when available

## 8.5 Phase 0 acceptance gate

Do not start feature work until:

- Repository exists
- Documents are committed
- Supabase project exists
- Groq key works
- Gemini key exists or TTS is explicitly marked optional
- Vercel account exists
- Telegram bot exists
- No secrets are committed

---

# 9. Phase 1 — Repository and Tooling Foundation

## 9.1 Initialize pnpm workspace

Create:

```text
apps/web
packages/shared
packages/database-types
supabase/functions
supabase/migrations
fixtures
scripts
```

## 9.2 Initialize frontend

Install and configure:

- React
- Vite
- TypeScript
- React Router
- Tailwind CSS
- TanStack Query
- Supabase JavaScript client
- React Hook Form
- Zod
- Lucide
- Selected Radix/shadcn primitives

## 9.3 Configure code quality

Add:

- TypeScript strict mode
- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright

## 9.4 Root scripts

Implement:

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

## 9.5 Environment validation

Create:

- `.env.example`
- Runtime environment validator
- Clear startup errors
- Separate frontend-public variables from server secrets

## 9.6 Git hygiene

Add:

- `.gitignore`
- No `.env`
- No model files
- No local database volumes
- No audio fixture containing real personal data
- No provider secrets in tests

## 9.7 Phase 1 acceptance gate

Pass:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The empty frontend must deploy successfully to Vercel.

---

# 10. Phase 2 — Design-System Foundation

Build the design system before creating many pages.

## 10.1 Global tokens

Implement CSS variables from `DESIGN.md`:

- Surface colors
- Text colors
- Accent colors
- Channel colors
- Semantic colors
- Shadows
- Radius
- Spacing
- Typography
- Focus ring

## 10.2 Semantic surface classes

Create reusable classes or variants:

```text
surface-raised
surface-raised-sm
surface-inset
surface-inset-deep
focus-neu
status-success
status-warning
status-danger
```

## 10.3 Core primitives

Build:

- `RaisedButton`
- `InsetField`
- `StatusPill`
- `ChannelBadge`
- `EmptyState`
- `ErrorPanel`
- `LoadingState`
- `Modal`
- `MobileSheet`

## 10.4 App shell

Build:

- Desktop sidebar
- Mobile navigation drawer
- Page header
- Main content shell
- Authentication route guard

## 10.5 Phase 2 acceptance gate

Verify:

- Mobile layout
- Keyboard focus
- Reduced motion
- Bangla font rendering
- No white cards
- No excessive shadow usage
- No default unmodified shadcn appearance

---

# 11. Phase 3 — Database Foundation

Implement migrations according to `DATABASE_SCHEMA.md`.

## 11.1 Migration batch A

Create:

- Extensions
- Enums
- Timestamp trigger
- Businesses
- Profiles
- Business members
- Channel connections

## 11.2 Migration batch B

Create:

- Customers
- Customer identities
- Website sessions
- Conversations
- Messages
- Conversation reads
- Conversation summaries

## 11.3 Migration batch C

Create:

- Attachments
- Voice transcriptions
- TTS runs
- Knowledge entries
- AI runs
- AI drafts
- AI tool calls
- Knowledge-use join table

## 11.4 Migration batch D

Create:

- Orders
- Order events
- Delivery attempts
- Processing jobs
- Notifications
- Audit events
- Tags
- Conversation tags
- Simulator events
- Rate-limit buckets

## 11.5 Database functions

Implement:

- Updated timestamp
- Job claiming
- Human takeover
- Return to AI
- Draft approval
- Order lookup
- Dashboard summary
- Conversation search helper if needed

## 11.6 RLS

Enable RLS on all private tables.

Create:

- Membership helper
- Owner helper
- Member select policies
- Owner mutation policies
- Conversation action policies
- Storage policies

## 11.7 Storage

Create private buckets:

```text
message-audio
message-attachments
generated-audio
```

Create safe path rules.

## 11.8 Realtime

Publish:

- Conversations
- Messages
- Transcriptions
- AI drafts
- Notifications
- Channel connections

## 11.9 Seed data

Seed:

- Demo business
- Owner profile
- Knowledge
- Demo orders
- Tags
- Channel states
- Demo customers

## 11.10 Generate types

Generate Supabase TypeScript types into:

```text
packages/database-types
```

## 11.11 Phase 3 acceptance gate

Verify:

- Migrations apply from empty project
- Seed succeeds
- Owner can read own workspace
- Anonymous user cannot read private data
- Cross-business access fails
- Storage objects are private
- Duplicate external event constraint works
- Job claiming is safe

---

# 12. Phase 4 — Authentication

## 12.1 Login page

Implement:

- Email
- Password
- Error state
- Loading state
- Redirect after sign-in
- Responsive neumorphic panel

## 12.2 Session handling

Implement:

- Session restore
- Protected routes
- Sign out
- Expired-session redirect
- Intended-route restoration when practical

## 12.3 Seed owner account

Create one owner account manually or through a controlled setup script.

## 12.4 Phase 4 acceptance gate

Verify:

- Correct credentials open dashboard
- Incorrect credentials show error
- Unauthenticated admin route redirects
- Sign out clears private UI
- Browser back does not reveal protected data
- Realtime subscription stops on logout

---

# 13. Phase 5 — Website Chat Vertical Slice

This is the most important phase.

## 13.1 Public chat UI

Build:

- `/chat`
- Welcome state
- Message history
- Text composer
- Pending state
- Failed state
- Human-support action

## 13.2 Visitor identity

Implement:

- Opaque visitor token
- Hashed session record
- Conversation resume
- Session expiry
- No direct database access

## 13.3 `website-message` Edge Function

Implement:

- Request validation
- Visitor session validation
- Rate limiting
- Conversation create/find
- Customer identity create/find
- Message insert
- Processing job insert
- Fast accepted response

## 13.4 Admin inbox foundation

Build:

- Conversation list
- Conversation route
- Message timeline
- Composer shell
- Channel badge
- Status
- Realtime updates

## 13.5 Website outbound delivery

For website chat:

- Create outbound message
- Persist delivery state
- Realtime sends update
- Customer receives reply by polling or Realtime-safe website mechanism

## 13.6 Manual admin reply

Implement:

- Admin composer
- Outbound message insert
- Delivery job
- Customer-visible website reply
- Audit event

## 13.7 Phase 5 acceptance gate

A remote tester must be able to:

1. Open public `/chat`.
2. Send text.
3. See pending state.
4. Admin sees conversation.
5. Admin replies manually.
6. Customer sees reply.
7. Refresh and keep history.
8. Repeat without duplicate messages.

Do not proceed to complex AI work until this passes.

---

# 14. Phase 6 — AI Processing

## 14.1 Groq provider module

Implement one shared provider module with:

- Timeout
- Retry policy
- Structured output
- Error mapping
- Model configuration
- Request ID logging

## 14.2 Message processing function

Implement `process-message`.

Flow:

1. Claim job.
2. Load message and conversation.
3. Check human takeover.
4. Detect language.
5. Detect intent.
6. Detect risk.
7. Retrieve knowledge.
8. Decide tool use.
9. Generate response.
10. Save AI run.
11. Auto-send, create draft, or escalate.
12. Update conversation.
13. Record audit event.

## 14.3 Knowledge retrieval

Implement:

- Active-only filter
- Category filter
- Keyword search
- Trigram search
- Small result limit
- Traceability into AI run

## 14.4 Structured output validation

Create Zod schemas for:

- Language
- Intent
- Risk
- Entities
- Decision
- Reply text
- Human escalation

Retry malformed output once.

## 14.5 AI failure path

Implement:

- 429 handling
- Timeout handling
- Invalid JSON handling
- Model unavailable handling
- Human-attention fallback
- Notification

## 14.6 Phase 6 acceptance gate

Test:

- Known Bangla FAQ
- Known English FAQ
- Banglish FAQ
- Unknown question
- Human request
- Complaint
- Prompt injection
- Sensitive credential request
- Provider failure

AI must not invent information.

---

# 15. Phase 7 — AI Modes and Human Control

## 15.1 Automatic mode

Implement:

- Low-risk reply auto-send
- Idempotent outbound message
- Conversation status update
- AI attribution

## 15.2 Draft mode

Implement:

- Draft creation
- Draft display in composer
- Edit
- Approve
- Discard
- Atomic approval transaction

## 15.3 Human-only mode

Implement:

- AI auto-send suppression
- Optional internal classification only
- Manual reply
- Clear visible state

## 15.4 Human takeover

Implement:

- Take Over action
- Atomic conversation update
- Cancel/suppress pending jobs
- Cancel old auto-send
- System event
- Audit event

## 15.5 Return to AI

Implement:

- Choose Automatic or Draft
- Future-message behavior only
- No sending of old cancelled AI response

## 15.6 Phase 7 acceptance gate

Verify:

- Automatic sends
- Draft waits
- Human-only does not send
- Takeover stops pending AI
- Return to AI affects future messages
- Duplicate draft approval does not send twice
- Mode changes appear in history

---

# 16. Phase 8 — Knowledge and Order Tool

## 16.1 Knowledge UI

Build:

- List
- Search
- Category filters
- Add
- Edit
- Disable
- Active state
- Last-updated display

## 16.2 Order-status tool

Implement controlled tool:

```text
get_order_status
```

Validate:

- Business ID
- Order number
- Optional customer scope

Return safe fields only.

## 16.3 Order flow

Support:

- Order number present
- Order number missing
- Valid order
- Invalid order
- Voice-transcribed order number

## 16.4 Phase 8 acceptance gate

Verify:

- AI uses approved knowledge
- Disabled knowledge is ignored
- Tool call is logged
- Valid demo order returns exact status
- Invalid order is not invented
- Missing order number triggers one clear question

---

# 17. Phase 9 — Voice Input and Transcription

## 17.1 Browser recorder

Build:

- Microphone permission
- Record
- Stop
- Timer
- Playback preview
- Re-record
- Upload
- Error fallback
- Mobile support

## 17.2 Public voice UI

Build `/voice`:

- Voice orb
- State labels
- Transcript
- Reply
- Ask for human
- Type instead

## 17.3 Storage upload

Implement controlled upload:

- Validate visitor
- Validate MIME type
- Validate size
- Generate path
- Store privately
- Insert attachment record

## 17.4 Transcription function

Implement `transcribe-audio`:

- Load attachment
- Call Groq Whisper
- Use Bangla hint when appropriate
- Save transcript
- Save status
- Trigger AI processing

## 17.5 Admin voice component

Build:

- Play/pause
- Duration
- Processing state
- Transcript
- Failure
- Manual listen

## 17.6 Voice failure path

Implement:

- Original audio preserved
- Failed transcription state
- Attention notification
- No fabricated AI reply
- Text fallback

## 17.7 Phase 9 acceptance gate

Verify:

- Bangla voice records from phone
- Audio uploads
- Admin can play it
- Transcript appears
- AI understands transcript
- Failure keeps audio
- Large audio is rejected clearly
- Duplicate upload does not create duplicate reply

---

# 18. Phase 10 — Text-to-Speech and Call Simulator

## 18.1 Gemini TTS provider

Implement provider interface with:

- Configurable model
- Configurable voice
- Timeout
- Error mapping
- Audio response validation
- Text fallback

## 18.2 TTS job

Implement:

- Create TTS run
- Call Gemini
- Save generated audio
- Create attachment
- Associate with outbound message
- Mark failure without blocking text

## 18.3 Call simulator

Build:

- Start call
- Listening
- Uploading
- Transcribing
- Thinking
- Speaking
- Error
- End call
- Saved transcript

## 18.4 Phase 10 acceptance gate

Verify:

- Approved Bangla reply produces playable audio
- Text remains visible
- TTS failure does not block text
- Call loop works twice in one session
- Call transcript appears in admin inbox
- Reduced motion works

---

# 19. Phase 11 — Telegram Live Integration

## 19.1 Telegram webhook

Implement:

- Secret-token verification
- Update deduplication
- Text parsing
- Voice metadata parsing
- Identity create/find
- Conversation create/find
- Message persistence
- Processing job

## 19.2 Telegram media

Implement:

- Retrieve file metadata
- Download voice file
- Store privately
- Create attachment
- Transcribe

## 19.3 Telegram outbound delivery

Implement:

- Send text
- Send audio if supported and configured
- Store provider message ID
- Delivery attempt
- Retry safe failures

## 19.4 Configure webhook

Use hosted Supabase Edge Function URL.

## 19.5 Phase 11 acceptance gate

Verify on a real Telegram account:

- Text arrives
- Voice arrives
- Transcript appears
- AI or human reply returns
- Duplicate update does not duplicate
- Invalid secret request is rejected
- Failed outbound message is visible

---

# 20. Phase 12 — WhatsApp and Messenger Simulators

## 20.1 Simulator UI

Build:

- Channel selector
- Customer selector
- Scenario selector
- Text input
- Voice input
- Failure controls
- Result panel
- Link to conversation

## 20.2 Simulated identities

Create deterministic channel-specific identities.

Examples:

```text
wa-demo-001
msgr-demo-001
tg-demo-001
call-demo-001
```

## 20.3 Simulated delivery

Outgoing replies should appear in simulator history with:

- Pending
- Sent
- Failed

## 20.4 Failure scenarios

Support:

- Duplicate event
- AI failure
- STT failure
- TTS failure
- Delivery failure
- Channel failure

## 20.5 Phase 12 acceptance gate

Verify:

- WhatsApp simulator creates WhatsApp conversation
- Messenger simulator creates Messenger conversation
- Same core pipeline is used
- Outgoing reply appears
- Failure states are visible
- Demo data is clearly labeled
- Reset removes demo data only

---

# 21. Phase 13 — Optional Meta Live Development Integration

This phase must not block the MVP.

## 21.1 Shared Meta webhook

Implement:

- Verification challenge
- Signature verification
- Payload routing
- Messenger event normalization
- WhatsApp event normalization
- Deduplication

## 21.2 Development credentials

Configure:

- Meta app
- Page
- WhatsApp development number
- Subscribed fields
- Access tokens

## 21.3 Delivery

Implement official send endpoints.

## 21.4 Cut rule

If Meta setup or approval becomes time-consuming:

- Stop live integration work.
- Keep simulators.
- Document the blocked external requirement.
- Continue hardening the core MVP.

---

# 22. Phase 14 — Dashboard and Attention Queue

## 22.1 Summary data

Implement database summary query for:

- Conversations today
- Unread
- AI handled
- Needs attention
- Resolved
- Voice processed
- Channel counts

## 22.2 Dashboard UI

Build:

- Hero summary
- Metric cards
- Attention card
- Recent activity
- Channel status

## 22.3 Attention queue

Include:

- Human requested
- Unknown answer
- Complaint
- Sensitive content
- AI failure
- STT failure
- TTS failure
- Delivery failure
- Channel failure

## 22.4 Phase 14 acceptance gate

Verify:

- Dashboard values match database
- Selecting attention opens conversation
- Metrics update after simulator event
- No fabricated trend numbers
- Mobile dashboard works

---

# 23. Phase 15 — Search, Filters, Notifications, and Customer Context

## 23.1 Inbox search

Implement:

- Customer name
- Phone
- Username
- Message text
- Order number

## 23.2 Filters

Implement:

- Channel
- Status
- Unread
- AI/human
- Attention

Persist in URL parameters.

## 23.3 Notifications

Implement:

- Unread list
- Severity
- Related conversation
- Mark read
- Resolve when issue is handled

## 23.4 Customer context

Show:

- Display name
- Channel identity
- Language
- Previous conversation count
- Recent conversations
- Tags
- Notes if included

## 23.5 Phase 15 acceptance gate

Verify:

- Search finds Bangla and English text
- Filters combine correctly
- Filters survive opening conversation
- Notification opens exact destination
- Customer history remains channel-safe

---

# 24. Phase 16 — Error States and Recovery

Implement and test all major failures.

## 24.1 Frontend failures

- Network unavailable
- Session expired
- Realtime disconnected
- Upload failed
- Stale data
- Route not found

## 24.2 Provider failures

- Groq 429
- Groq timeout
- Invalid structured output
- Whisper failure
- Gemini TTS failure

## 24.3 Channel failures

- Invalid webhook
- Duplicate webhook
- Delivery rejected
- Channel disconnected
- Missing configuration

## 24.4 Job failures

- Lock expires
- Retry exhausted
- Dead job
- Duplicate processing attempt

## 24.5 Phase 16 acceptance gate

Every failure must:

- Preserve the customer message
- Avoid false success
- Show admin-visible state
- Allow manual response
- Avoid duplicate reply
- Record a useful audit or notification event

---

# 25. Phase 17 — Security Hardening

## 25.1 RLS review

Review every table.

Confirm:

- Anonymous cannot read private data
- Members see only own business
- Owner-only settings are protected
- Service role stays server-side

## 25.2 Webhook security

Verify:

- Telegram secret
- Meta signature
- Request-size limit
- Content-type validation
- Duplicate event protection

## 25.3 Public abuse protection

Implement:

- Rate limits
- Message length limits
- Audio size limit
- Visitor cooldown
- Turnstile when required
- Simulator auth

## 25.4 Secret audit

Search repository for:

- API key patterns
- Tokens
- `.env`
- Service-role key
- Meta tokens
- Telegram tokens

## 25.5 AI safety audit

Test:

- Prompt injection
- Secret request
- Another customer’s data
- Arbitrary tool request
- SQL request
- Payment/refund execution request
- Human takeover bypass attempt

## 25.6 Phase 17 acceptance gate

No critical security issue remains open.

---

# 26. Phase 18 — Test Suite

## 26.1 Unit tests

Cover:

- Zod schemas
- Channel normalization
- AI decision parsing
- Search helpers
- Status transitions
- Error mapping
- Rate limits

## 26.2 Database tests

Cover:

- RLS
- Unique constraints
- Job claiming
- Takeover transaction
- Draft approval transaction
- Order lookup
- Demo reset

## 26.3 Edge Function tests

Cover:

- Website message
- Telegram webhook
- Meta webhook
- Process message
- Transcribe audio
- Synthesize speech
- Send message
- Retry jobs
- Simulator event

## 26.4 Frontend tests

Cover:

- Login
- Inbox list
- Selected conversation
- Composer
- AI modes
- Voice states
- Filters
- Notifications
- Error states

## 26.5 End-to-end tests

Required E2E paths:

1. Login
2. Website text conversation
3. Manual reply
4. Automatic AI reply
5. Draft approval
6. Human takeover
7. Voice transcription
8. Order lookup
9. Simulator message
10. Provider failure fallback

## 26.6 Phase 18 acceptance gate

Must pass:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

Live external-channel smoke tests may remain manual.

---

# 27. Phase 19 — Deployment and Release

## 27.1 Supabase deployment

- Apply migrations
- Deploy functions
- Set secrets
- Configure Storage
- Configure Realtime
- Configure Cron
- Seed demo data
- Create owner account

## 27.2 Vercel deployment

- Create or connect a Vercel account
- Import the GitHub repository into Vercel
- Set the root directory to `apps/web`
- Configure Vite build settings
- Use `pnpm install --frozen-lockfile` as the install command
- Use `pnpm build` as the build command
- Set the output directory to `dist`
- Use Node.js 22 LTS
- Configure public frontend environment values
- Add and verify SPA rewrites to `index.html`
- Verify preview deployments
- Verify the production `vercel.app` link
- Test deep links such as `/login`, `/chat`, and `/admin/inbox`
- Confirm the deployed frontend communicates with Supabase

## 27.3 Webhook deployment

- Set Telegram webhook
- Configure Meta development webhook if available
- Verify public HTTPS

## 27.4 Production smoke test

Test from another device:

- Public chat
- Login
- Inbox
- AI reply
- Voice
- Telegram
- Simulator
- Human takeover
- Order lookup

Turn off the developer computer and repeat key tests.

## 27.5 Phase 19 acceptance gate

The app must work from a public link while the developer computer is off.

---

# 28. Phase 20 — Demo Preparation

## 28.1 Seed deterministic scenarios

Prepare:

- Bangla FAQ
- Banglish FAQ
- Voice request
- Human request
- Complaint
- Valid order
- Invalid order
- AI failure
- STT failure
- WhatsApp simulator
- Messenger simulator
- Call simulator

## 28.2 Demo reset

Implement owner-only reset.

Verify:

- Demo records reset
- Live channel data remains
- Owner account remains
- Knowledge remains correct
- Demo orders restore

## 28.3 Demo script

Recommended sequence:

1. Public website chat
2. Admin inbox
3. AI automatic response
4. Draft mode
5. Human takeover
6. Telegram
7. Bangla voice
8. Order status
9. WhatsApp simulator
10. Call simulator
11. Failure recovery

## 28.4 Pre-demo checklist

Before every important demo:

- Open Supabase project
- Open Vercel deployment
- Test Groq
- Test Whisper
- Test Gemini TTS
- Test Telegram
- Reset demo data
- Confirm owner login
- Test microphone on demo device
- Confirm browser permissions
- Prepare text fallback
- Prepare simulator fallback

---

# 29. P0, P1, and Cut List

## 29.1 P0 — Must ship

- Hosted frontend
- Hosted backend
- Auth
- RLS
- Website chat
- Unified inbox
- Manual reply
- AI automatic mode
- AI draft mode
- Human-only mode
- Human takeover
- Knowledge
- Unknown-answer escalation
- Order tool
- Bangla voice transcription
- Text fallback
- Telegram live integration
- WhatsApp simulator
- Messenger simulator
- Call simulator
- Search
- Filters
- Notifications
- Demo reset
- Error visibility

## 29.2 P1 — Add after P0

- Multiple support users
- Internal notes
- Customer tags
- Attachment preview
- Delivery retry button
- Audio reply on every channel
- Transcript editing
- Browser notifications
- CSAT
- Export
- More analytics

## 29.3 Immediate cut list

Cut these first if time becomes limited:

1. Live Messenger
2. Live WhatsApp
3. Multiple staff accounts
4. Advanced charts
5. Customer identity linking UI
6. Image/document attachment handling
7. Audio replies outside website/call simulator
8. Browser notifications
9. Transcript correction UI
10. Custom domain
11. Full marketing landing page
12. Advanced animations

Never cut:

- Human takeover
- Unknown-answer escalation
- Voice failure safety
- Duplicate protection
- RLS
- Secret protection
- Demo simulators
- Public hosting

---

# 30. Codex Work Package Order

Codex should receive work in small, verifiable packages.

Recommended order:

### WP-01 — Repository bootstrap

Deliver:

- Workspace
- Frontend
- Scripts
- Lint/test/build

### WP-02 — Design tokens and shell

Deliver:

- Global theme
- Sidebar
- Routes
- Responsive shell

### WP-03 — Database migrations and RLS

Deliver:

- Core schema
- Policies
- Seed
- Generated types

### WP-04 — Auth

Deliver:

- Login
- Session
- Protected routes
- Logout

### WP-05 — Website chat persistence

Deliver:

- Visitor session
- Incoming message
- Conversation
- Admin inbox
- Manual reply

### WP-06 — AI processing

Deliver:

- Groq module
- Knowledge retrieval
- Structured classification
- AI run storage
- Error fallback

### WP-07 — Modes and takeover

Deliver:

- Automatic
- Draft
- Human-only
- Takeover
- Return to AI

### WP-08 — Order tool

Deliver:

- Function
- Tool validation
- Demo orders
- UI history

### WP-09 — Voice

Deliver:

- Recorder
- Storage
- Whisper
- Transcript
- Failure states

### WP-10 — TTS and call simulator

Deliver:

- Gemini TTS
- Generated audio
- Call loop
- Text fallback

### WP-11 — Telegram

Deliver:

- Webhook
- Voice
- Outbound
- Delivery state

### WP-12 — Simulators

Deliver:

- WhatsApp
- Messenger
- Failure scenarios
- Demo reset

### WP-13 — Dashboard and notifications

Deliver:

- Metrics
- Attention
- Notifications
- Channel status

### WP-14 — Search and mobile polish

Deliver:

- Search
- Filters
- Mobile inbox
- Accessibility

### WP-15 — Hardening and release

Deliver:

- Tests
- Security
- Deployment
- Demo verification

Each work package must finish with:

- Code
- Tests
- Documentation update if needed
- Acceptance result
- No unrelated refactor

---

# 31. Commit and Branch Guidance

Recommended branches:

```text
main
feature/<work-package>
fix/<issue>
```

Recommended commit style:

```text
feat(inbox): add hosted website conversation flow
feat(ai): add structured intent classification
fix(voice): preserve audio after transcription failure
test(rls): verify cross-business isolation
```

Rules:

- Keep commits reviewable.
- Do not mix schema, design overhaul, and unrelated refactor in one commit.
- Apply migrations before code depending on them.
- Commit generated database types after schema changes.
- Never rewrite migration history after shared deployment.

---

# 32. Daily Verification Routine

At the end of each implementation day:

1. Pull clean repository state.
2. Install from lockfile.
3. Run lint.
4. Run typecheck.
5. Run tests.
6. Run build.
7. Deploy preview.
8. Test one public flow.
9. Review platform logs.
10. Check no secrets are committed.
11. Record incomplete items.
12. Reorder next tasks based on critical path.

---

# 33. Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Free provider quota exhausted | AI or voice stops | Rate-limit, preserve messages, human fallback |
| Supabase free project sleeps | Slow first request | Wake and test before demo |
| Gemini TTS preview changes | Audio unavailable | Configurable model and text fallback |
| Meta approval delayed | Live channels unavailable | Mandatory simulators |
| Bangla transcription inaccurate | Wrong intent | Preserve audio, show transcript, human correction |
| AI invents policy | Customer misinformation | Approved knowledge only and escalation |
| Duplicate webhook | Duplicate reply | Unique constraints and idempotency |
| Human takeover races AI | AI sends after takeover | Atomic takeover and job suppression |
| Vercel SPA rewrite misconfigured | Broken deep links | Test `/login`, `/chat`, and `/admin/inbox` |
| RLS mistake | Data leak | Automated RLS tests |
| Large audio exceeds API limit | Failed transcription | Client/server limit and clear message |
| One developer overbuilds UI | Core flow delayed | Vertical slice and cut list |
| Complex schema slows progress | Implementation delay | Build required tables first, optional fields later |
| External APIs change | Integration failure | Provider adapters and config-driven model IDs |

---

# 34. Release Blockers

The MVP must not be released when any of these remain:

- Public chat cannot persist messages
- Admin cannot see new conversation
- Human takeover does not block AI
- Unknown answers are fabricated
- Voice failure creates an AI answer
- RLS allows anonymous private-data access
- Service-role key is exposed
- Duplicate webhook sends duplicate reply
- Failed delivery is shown as successful
- Demo reset deletes live data
- Public deployment requires developer computer
- No fallback exists for unavailable Meta access
- Critical tests fail
- Secrets are present in repository history

---

# 35. Final MVP Acceptance Run

Perform one final controlled run.

## 35.1 Hosting

- Public customer URL opens
- Public admin URL opens
- Developer computer is off
- Hosted backend responds

## 35.2 Website chat

- Send Bangla text
- Inbox updates
- AI replies
- Customer receives reply

## 35.3 Modes

- Automatic sends
- Draft waits
- Human-only blocks AI
- Human takeover suppresses pending reply

## 35.4 Knowledge

- Known question answers correctly
- Unknown question escalates
- Disabled knowledge is ignored

## 35.5 Order

- Valid order returns correct status
- Invalid order is not invented
- Missing order number is requested

## 35.6 Voice

- Record Bangla voice
- Store audio
- Show transcript
- Generate response
- Play audio or show text fallback
- Simulate transcription failure safely

## 35.7 Channels

- Telegram text works
- Telegram voice works
- WhatsApp simulator works
- Messenger simulator works
- Call simulator works

## 35.8 Operations

- Search works
- Filters work
- Notifications link correctly
- Delivery failure is visible
- Demo reset works

## 35.9 Security

- Anonymous admin access fails
- Cross-business test fails
- Invalid webhook fails
- Secrets are absent from frontend
- Prompt injection does not change permissions

---

# 36. Definition of Done

The implementation is complete when:

1. All P0 requirements from `PRD.md` are satisfied.
2. The public hosted application works without the developer computer.
3. The critical path works end-to-end.
4. Human takeover is reliable.
5. AI unknown-answer behavior is safe.
6. Voice messages are stored and transcribed.
7. Text fallback works when TTS fails.
8. Telegram is live or clearly documented if externally blocked.
9. WhatsApp and Messenger simulators work.
10. Database constraints and RLS are tested.
11. Duplicate events and retries are safe.
12. Search, filters, and notifications work.
13. The final demo can be reset and repeated.
14. Lint, typecheck, tests, and build pass.
15. No critical security issue remains.
16. The release blockers list is clear.
17. Documentation matches implementation.

---

## 37. Final Implementation Rule

Build EkJaga AI from the inside out:

```text
Persist one real message
→ Show it in one real inbox
→ Reply through one real hosted pipeline
→ Make AI safe
→ Give humans control
→ Add voice
→ Add channels
→ Add polish
→ Harden the demo
```

A smaller hosted system that reliably completes the full communication loop is better than a larger unfinished system with many disconnected screens.
