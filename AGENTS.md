# AGENTS.md

## 1. Purpose

This file is the primary instruction set for Codex and any other coding agent working on EkJaga AI.

Read this file first.

It explains:

- Which document controls each type of decision
- Which architectural choices are fixed
- How to plan and execute changes
- How to avoid scope drift
- How to work safely with Supabase, Groq, Gemini, Telegram, WhatsApp, and Messenger
- How to preserve the hosted-first architecture
- How to maintain the neumorphic design system
- How to implement and test database changes
- How to handle AI, voice, human takeover, retries, and failures
- How to report completed work

This file does not replace the project documents. It directs the agent to the correct source of truth.

---

## 2. Project Summary

EkJaga AI is a hosted AI-assisted omnichannel communication platform for small businesses.

Customers may communicate through:

- Website chat
- Website voice
- Telegram
- WhatsApp
- Facebook Messenger
- Voice notes
- Simulated phone calls

Admins manage all supported conversations from one unified inbox.

The product supports:

- Bangla
- English
- Banglish
- Mixed-language conversations
- Hosted AI replies
- Hosted speech-to-text
- Hosted text-to-speech
- Automatic mode
- Draft mode
- Human-only mode
- Human takeover
- Approved business knowledge
- Controlled order-status lookup
- Channel simulators
- Hosted public deployment

The deployed MVP must not require:

- A local GPU
- Ollama
- Local Whisper
- A permanent local server
- The developer computer to stay online
- Mandatory paid infrastructure

---

## 3. Required Reading Order

Before editing code, read the relevant documents in this order:

1. `AGENTS.md`
2. `PRD.md`
3. `TECH_STACK.md`
4. `APP_FLOW.md`
5. `DESIGN.md`
6. `DATABASE_SCHEMA.md`
7. `IMPLEMENTATION_PLAN.md`

Do not begin a significant feature without reading the documents that control it.

### 3.1 Minimum reading by task

#### Product behavior

Read:

- `PRD.md`
- `APP_FLOW.md`

#### Architecture, dependencies, or hosting

Read:

- `TECH_STACK.md`
- `IMPLEMENTATION_PLAN.md`

#### Frontend layout or component work

Read:

- `APP_FLOW.md`
- `DESIGN.md`
- `TECH_STACK.md`

#### Database or RLS work

Read:

- `DATABASE_SCHEMA.md`
- `TECH_STACK.md`
- `PRD.md`

#### AI, tools, or automation

Read:

- `PRD.md`
- `TECH_STACK.md`
- `APP_FLOW.md`
- `DATABASE_SCHEMA.md`

#### Voice or audio

Read:

- `PRD.md`
- `APP_FLOW.md`
- `TECH_STACK.md`
- `DESIGN.md`
- `DATABASE_SCHEMA.md`

#### Deployment

Read:

- `TECH_STACK.md`
- `IMPLEMENTATION_PLAN.md`

---

## 4. Source-of-Truth Hierarchy

When documents appear to conflict, apply this hierarchy.

### 4.1 Product behavior

`PRD.md` is authoritative for:

- What the product must do
- What is P0, P1, or out of scope
- Safety behavior
- Acceptance criteria
- Product rules
- Required failure behavior

### 4.2 Technical choices

`TECH_STACK.md` is authoritative for:

- Frameworks
- Providers
- Runtime
- Hosting
- Libraries
- Architecture
- Environment variables
- Deployment model
- Technologies that are forbidden

### 4.3 User and system journeys

`APP_FLOW.md` is authoritative for:

- Navigation
- Customer flow
- Admin flow
- Conversation flow
- AI mode flow
- Human takeover flow
- Voice flow
- Error recovery flow
- Demo flow

### 4.4 Visual decisions

`DESIGN.md` is authoritative for:

- Color
- Typography
- Radius
- Shadows
- Neumorphic depth
- Components
- Responsive behavior
- Accessibility
- Motion
- Screen-level visual treatment

### 4.5 Persistence

`DATABASE_SCHEMA.md` is authoritative for:

- Tables
- Enums
- Columns
- Relationships
- Constraints
- Indexes
- RLS
- Storage paths
- Durable jobs
- Realtime publication
- Seed data

### 4.6 Work order

`IMPLEMENTATION_PLAN.md` is authoritative for:

- Phase order
- Milestones
- Work packages
- Acceptance gates
- Cut list
- Release blockers
- Final test sequence

### 4.7 Agent behavior

`AGENTS.md` is authoritative for:

- How Codex should approach work
- What must be verified
- What is forbidden
- How changes should be reported

---

## 5. Non-Negotiable Architecture

The MVP architecture is fixed.

### 5.1 Frontend

Use:

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- TanStack Query
- Supabase JavaScript client
- React Hook Form
- Zod
- Selected Radix/shadcn primitives

Host on:

- Vercel

Vercel is only for the React/Vite frontend. Do not move backend functions, webhooks, database logic, AI provider calls, channel sends, or server secrets into Vercel frontend code.

Vercel deployment must use:

- Framework preset: Vite
- Root directory: `apps/web`
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm build`
- Output directory: `dist`
- Node.js 22 LTS
- React Router SPA rewrites to `index.html`
- Only public `VITE_*` environment variables

### 5.2 Backend

Use:

- Supabase Edge Functions
- TypeScript
- Deno-compatible runtime
- Native `fetch`
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Supabase Realtime
- PostgreSQL-backed durable jobs
- Supabase Cron

Backend operations and secrets stay in Supabase. Do not switch frontend hosting providers without first updating `TECH_STACK.md`.

### 5.3 AI and speech

Use:

- Groq for text generation
- Groq Whisper for speech-to-text
- Gemini for text-to-speech
- Application-owned provider interfaces
- Server-side API calls only

### 5.4 Messaging

Use only official APIs:

- Telegram Bot API
- WhatsApp Cloud API
- Messenger Platform

### 5.5 Do not introduce

Without an explicit update to `TECH_STACK.md`, do not add:

- Next.js
- FastAPI
- Express
- NestJS
- Django
- Redis
- Celery
- RabbitMQ
- Kafka
- Docker as a required runtime
- Ollama
- Local Whisper
- Local TTS
- LangChain
- LangGraph
- CrewAI
- AutoGen
- LlamaIndex
- Kubernetes
- Microservices
- GraphQL
- Unofficial WhatsApp automation
- A second component framework
- A mandatory paid provider

---

## 6. Core Product Rules

These rules must remain true in every implementation.

### 6.1 Human control always wins

When a human takes over:

- AI auto-send stops
- Pending auto-send is cancelled or suppressed
- Old pending AI output must not send later
- Conversation ownership changes persist in the database
- The action is audited

### 6.2 AI must not guess

When approved knowledge or a valid tool result is unavailable:

- AI must say it is unsure
- Conversation moves to human attention
- No invented price, policy, stock, delivery promise, refund, or order status is allowed

### 6.3 Failures must be visible

Never silently swallow:

- AI failure
- Speech-to-text failure
- Text-to-speech failure
- Storage failure
- Delivery failure
- Webhook verification failure
- Channel disconnection
- Job retry exhaustion

### 6.4 Original-channel reply

A response returns through the channel that received the customer message.

### 6.5 Duplicate protection

Repeated webhooks, retries, page refreshes, or draft approvals must not create duplicate messages or duplicate customer replies.

### 6.6 Secrets stay server-side

Never expose:

- Groq key
- Gemini key
- Telegram token
- Meta app secret
- WhatsApp token
- Messenger token
- Supabase service-role key

### 6.7 Public demo must remain usable

Live Meta approval must never block the core demo.

WhatsApp and Messenger simulators are mandatory.

### 6.8 No local runtime dependency

The public application must work while the developer computer is off.

---

## 7. Work Method

For every task, follow this sequence.

### 7.1 Step 1 — Identify the controlling documents

State internally:

- Which requirement is being implemented
- Which flow applies
- Which technical constraints apply
- Which schema objects are involved
- Which design rules apply

### 7.2 Step 2 — Inspect existing code

Before changing code:

- Locate relevant files
- Understand folder structure
- Identify existing patterns
- Search for duplicate logic
- Check current types
- Check migrations
- Check tests
- Check environment handling

Do not assume a blank repository after the project has begun.

### 7.3 Step 3 — Make a small plan

Define:

- Files to change
- Database changes
- API changes
- UI changes
- Tests required
- Risks
- Acceptance condition

### 7.4 Step 4 — Implement the smallest complete slice

Prefer:

```text
Database
→ Edge Function
→ Frontend
→ Tests
→ Acceptance
```

Do not leave critical logic split between unfinished layers.

### 7.5 Step 5 — Validate

Run:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run targeted database, function, and E2E tests where relevant.

### 7.6 Step 6 — Report

The final report must include:

- What changed
- Files changed
- Migrations added
- Tests run
- Test result
- Remaining limitation
- Manual configuration required

Do not claim success without verification.

---

## 8. Scope Control

### 8.1 P0 before P1

Do not work on P1 features while a required P0 flow is broken.

### 8.2 Do not expand the product silently

Do not add:

- Full CRM features
- Marketing automation
- Real payments
- Refund execution
- Inventory
- Real phone numbers
- Multi-tenant billing
- Native mobile apps
- Advanced analytics
- Large model orchestration
- Dark mode

### 8.3 Use the cut list

When time is limited, cut in this order:

1. Live Messenger
2. Live WhatsApp
3. Multiple staff accounts
4. Advanced charts
5. Identity-linking UI
6. Image/document previews
7. Audio replies outside website/call simulator
8. Browser notifications
9. Transcript correction UI
10. Custom domain
11. Marketing-page polish
12. Advanced animations

Never cut:

- Human takeover
- Unknown-answer escalation
- Voice failure safety
- Duplicate protection
- RLS
- Secret protection
- Public hosting
- Simulators

---

## 9. Repository Rules

Expected structure:

```text
/
├── AGENTS.md
├── PRD.md
├── TECH_STACK.md
├── APP_FLOW.md
├── DESIGN.md
├── DATABASE_SCHEMA.md
├── IMPLEMENTATION_PLAN.md
├── README.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── apps/
│   └── web/
├── packages/
│   ├── shared/
│   └── database-types/
├── supabase/
│   ├── migrations/
│   ├── functions/
│   └── seed.sql
├── fixtures/
└── scripts/
```

### 9.1 Folder discipline

- UI features belong in `apps/web/src/features`.
- Shared schemas belong in `packages/shared`.
- Generated database types belong in `packages/database-types`.
- Edge Function shared code belongs in `supabase/functions/_shared`.
- Database migrations belong in `supabase/migrations`.
- Sanitized fixtures belong in `fixtures`.

### 9.2 Avoid generic dumping grounds

Do not create:

- Huge `utils.ts`
- Huge `helpers.ts`
- Huge `types.ts`
- Huge `api.ts`

Use focused modules.

### 9.3 Generated files

Do not manually edit generated database types.

Regenerate after schema changes.

---

## 10. TypeScript Rules

### 10.1 Strictness

Use:

- Strict TypeScript
- Explicit public function types where helpful
- Zod validation at trust boundaries
- Generated database types
- Exhaustive enum handling

Avoid:

- `any`
- Unchecked casts
- Non-null assertions without proof
- Silent `catch`
- Generic `Record<string, unknown>` when a real schema exists

### 10.2 Error handling

Use typed application errors.

Each error should carry:

- Stable code
- Safe message
- Optional internal cause
- Request or job context

Do not send raw provider errors to customers.

### 10.3 Async behavior

Always:

- Set timeouts for provider calls
- Handle aborted requests
- Avoid unhandled promise rejections
- Make retries idempotent
- Persist long-running state before external calls

---

## 11. Frontend Rules

### 11.1 Data ownership

Use:

- TanStack Query for server state
- Supabase Realtime for invalidation/update signals
- React state for temporary UI state
- URL parameters for inbox search and filters

Do not use Redux.

### 11.2 Direct database access

The frontend may directly read RLS-protected data where allowed.

Use Edge Functions for:

- Public chat writes
- Webhooks
- AI
- Speech
- Channel sends
- Simulator actions
- High-risk mutations
- Secret-dependent actions

### 11.3 Accessibility

Every interactive element must have:

- Keyboard support
- Visible focus
- Accessible name
- Minimum touch target
- Clear disabled state
- Non-color status cue

### 11.4 Mobile

Every page must be usable on common Android phones.

Do not complete a desktop-only feature and call it done.

### 11.5 Loading and errors

Never leave a blank panel.

Use:

- Skeleton
- Explicit loading label
- Retry
- Empty state
- Preserved composer content
- Specific voice-processing state

---

## 12. Design-System Rules

The visual identity is functional neumorphism.

### 12.1 Strong neumorphism

Use for:

- Dashboard cards
- Voice orb
- Main microphone
- Primary action buttons
- Login card
- Channel cards
- Simulator controls
- Main empty states

### 12.2 Restrained neumorphism

Use for:

- Inbox
- Conversation rows
- Message history
- Notifications
- Knowledge list
- Filters
- Search
- Tables

### 12.3 Never do

- White cards
- Hard black shadows
- Heavy shadows on every row
- Flat primary buttons
- Sharp main-container corners
- Color-only states
- Missing focus states
- Generic robot illustrations
- Default shadcn styling
- Continuous animation in the inbox
- Dark mode before the light system is complete

### 12.4 Use semantic components

Prefer:

- `RaisedButton`
- `InsetField`
- `StatusPill`
- `ChannelBadge`
- `ConversationListItem`
- `MessageBubble`
- `VoiceMessage`
- `AiModeControl`
- `HumanTakeoverButton`
- `VoiceOrb`

Avoid decoration-based names.

---

## 13. Database Rules

### 13.1 Business scope

Every private product record must be scoped to `business_id` where specified.

### 13.2 RLS

RLS must be enabled on every private application table.

Never rely on frontend hiding for authorization.

### 13.3 Service role

The service role:

- Exists only in Edge Functions
- Never reaches the frontend
- Does not replace authorization checks
- Must still use explicit `business_id` scope

### 13.4 Migrations

For every schema change:

1. Add a migration.
2. Do not edit deployed migration history.
3. Update seed data if required.
4. Regenerate database types.
5. Add or update tests.
6. Update `DATABASE_SCHEMA.md` if the schema decision changed.

### 13.5 Database invariants

Preserve:

- Webhook deduplication
- Message deduplication
- Outbound idempotency
- One active voice transcription attempt
- One pending draft per trigger where defined
- Atomic takeover
- Atomic draft approval
- Safe job locking
- Demo/live separation

### 13.6 JSONB

Use JSONB only for flexible metadata.

Do not place core searchable fields only inside JSONB.

---

## 14. RLS Rules

Every RLS policy must answer:

- Who is the user?
- Which business do they belong to?
- Is the action read or mutation?
- Does the action require owner permission?
- Can anonymous users access it?
- Does Realtime enforce the same restriction?

### 14.1 Anonymous users

Anonymous users must not directly read:

- Conversations
- Messages
- Customers
- Knowledge
- Orders
- Notifications
- Audit events
- Channel settings
- Storage listings

Public chat uses Edge Functions.

### 14.2 Tests

Every new private table needs tests for:

- Anonymous denial
- Own-business access
- Cross-business denial
- Role-specific mutation

---

## 15. Storage Rules

### 15.1 Buckets

Customer media is private.

Use:

- `message-audio`
- `message-attachments`
- `generated-audio`

### 15.2 Paths

Use generated paths:

```text
<business_id>/<conversation_id>/<message_id>/<attachment_id>.<ext>
```

Never use customer names or raw filenames in storage paths.

### 15.3 Upload validation

Validate:

- Session
- Business
- MIME type
- Extension
- Size
- Destination
- Ownership

### 15.4 Playback

Use short-lived signed URLs.

Do not persist signed URLs.

---

## 16. Webhook Rules

### 16.1 General sequence

Every webhook must:

1. Validate request.
2. Verify signature or secret.
3. Create or locate business/channel.
4. Deduplicate external event ID.
5. Normalize payload.
6. Persist message.
7. Create durable job.
8. Return quickly.
9. Process asynchronously.

### 16.2 Do not wait for

A webhook response must not wait for:

- AI
- STT
- TTS
- Outbound delivery

### 16.3 Sanitized payload

Never store:

- Authorization header
- Access token
- App secret
- Full unnecessary customer payload

### 16.4 Duplicate event

Return platform-appropriate success without creating duplicate work.

---

## 17. Durable Job Rules

Long-running or retryable work must use `processing_jobs`.

### 17.1 Required jobs

Examples:

- Process message
- Transcribe audio
- Generate reply
- Synthesize speech
- Send message
- Retry delivery
- Update summary
- Simulator event

### 17.2 Claiming

Use:

- Row locking
- `FOR UPDATE SKIP LOCKED`
- Lock expiry
- Attempt count
- Maximum attempts
- Idempotency

### 17.3 Job failure

After retry exhaustion:

- Mark job dead
- Preserve related message
- Create notification
- Move conversation to attention when relevant
- Allow human action

### 17.4 Cancellation

Human takeover must cancel or suppress pending auto-send jobs.

---

## 18. AI Rules

### 18.1 Provider boundary

All Groq calls must go through one shared provider module.

Do not scatter provider-specific code across feature modules.

### 18.2 Structured output

Use Zod schemas for:

- Language
- Intent
- Risk
- Entities
- Decision
- Escalation
- Response

Malformed output:

1. Retry once.
2. Escalate after failure.
3. Never infer high-risk missing data.

### 18.3 Knowledge grounding

AI may use only:

- Active approved knowledge
- Approved tool results
- Current conversation context
- Safe customer context

### 18.4 Tools

Initial tool:

```text
get_order_status
```

The model proposes a tool call.

Application code:

- Validates tool
- Validates arguments
- Checks business scope
- Executes safe function
- Limits result
- Records audit

### 18.5 Forbidden AI access

AI must never receive:

- Service-role key
- Raw SQL execution
- Shell access
- Arbitrary URL fetching
- Another customer’s data
- Secret environment values
- Unrestricted database schema

### 18.6 Hidden reasoning

Do not store hidden chain-of-thought.

Store only:

- Structured decision
- Safe explanation
- Response
- Tool calls
- Model metadata
- Token counts
- Error information

---

## 19. AI Mode Rules

### 19.1 Automatic

Auto-send only when:

- Conversation is not human-controlled
- Risk is low
- Answer is grounded
- No sensitive intent
- Provider output validates
- No pending human action
- Idempotency key is available

### 19.2 Draft

Draft mode:

- Saves a draft
- Does not create a delivered message
- Requires approval
- Allows edit
- Uses atomic approval
- Must not double-send

### 19.3 Human-only

Human-only mode:

- Blocks AI customer-facing replies
- May perform internal classification
- Keeps manual reply active

### 19.4 Human takeover race

Immediately before auto-send:

- Re-read conversation ownership
- Abort if human-controlled
- Mark AI output cancelled or suppressed

Do not rely only on the ownership value loaded at the beginning of processing.

---

## 20. Voice Rules

### 20.1 Upload

Validate:

- Browser session
- File type
- Size
- Storage path
- Duplicate request

### 20.2 Speech-to-text

Use Groq Whisper through a shared provider.

On success:

- Save transcript
- Save detected language
- Continue AI flow

On failure:

- Keep audio
- Mark failed
- Notify admin
- Do not invent transcript
- Do not generate AI response from missing transcript

### 20.3 Text-to-speech

Use Gemini through a provider interface.

On failure:

- Preserve text reply
- Record failure
- Continue conversation
- Do not block delivery of text

### 20.4 Call simulator

The call simulator is:

- Browser-based
- Half-duplex
- Push-to-talk
- Saved as a normal conversation

Do not implement PSTN or SIP.

---

## 21. Channel Rules

### 21.1 Telegram

Use:

- Official Bot API
- Webhook
- Secret verification
- Direct `fetch`
- Text and voice

### 21.2 WhatsApp

Use:

- Official Cloud API
- Official webhooks
- Signature verification

Never use:

- Baileys
- `whatsapp-web.js`
- Browser automation
- Personal account automation

### 21.3 Messenger

Use:

- Official Messenger Platform
- Official Page token
- Signature verification

### 21.4 Simulators

Simulators must:

- Use normal channel normalization
- Create normal conversations
- Create normal jobs
- Create normal replies
- Preserve failure states
- Mark demo records
- Never bypass safety logic

---

## 22. Search Rules

Search must be business-scoped.

Support:

- Customer name
- Phone
- Username
- Message text
- Order number

Bangla search must not depend only on English stemming.

Use:

- Unicode-safe matching
- Trigram similarity
- Keywords
- Category
- Filters

---

## 23. Realtime Rules

Use Supabase Realtime for update signals.

Do not use it as source of truth.

On reconnect:

- Refresh conversation list
- Refresh open conversation
- Reconcile status from database

Do not broadcast secrets or raw webhook payloads.

---

## 24. Error Rules

### 24.1 Customer errors

Use plain language.

Do not expose:

- Stack traces
- Provider response body
- SQL error
- Secret names
- Internal IDs unless needed

### 24.2 Admin errors

Show:

- What failed
- Current state
- What was preserved
- What action is available
- Whether retry is possible

### 24.3 Logs

Logs should include:

- Request ID
- Job ID
- Conversation ID
- Message ID
- Channel
- Provider
- Error code

Logs must not include secrets.

---

## 25. Testing Rules

No feature is complete without tests appropriate to its risk.

### 25.1 Frontend

Use:

- Vitest
- React Testing Library
- User-event
- MSW where helpful

### 25.2 Edge Functions

Use Deno tests.

### 25.3 Database

Test:

- Constraints
- RLS
- Functions
- Job claiming
- Idempotency
- Takeover
- Draft approval
- Demo reset

### 25.4 E2E

Use Playwright for critical flows.

### 25.5 External APIs

Normal CI must not depend on live rate-limited APIs.

Use sanitized fixtures.

Run live smoke tests manually.

### 25.6 Mandatory verification commands

Before reporting completion:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run E2E when the feature affects a critical user flow.

---

## 26. Security Review Checklist

Before completing a feature, check:

- Is any secret in frontend code?
- Is service role exposed?
- Is RLS enabled?
- Can another business read this row?
- Can anonymous users access private data?
- Is webhook verified?
- Is input validated?
- Is file size limited?
- Is MIME type checked?
- Is external call timed out?
- Is retry idempotent?
- Can AI access unauthorized data?
- Can human takeover be bypassed?
- Can demo reset delete live data?
- Are logs safe?

---

## 27. Performance Rules

### 27.1 Frontend

- Avoid loading full conversation history when unnecessary.
- Paginate or incrementally load long timelines.
- Do not refetch entire inbox for every message.
- Keep Realtime subscriptions focused.
- Lazy-load large admin routes where useful.

### 27.2 Edge Functions

- Acknowledge webhooks quickly.
- Avoid unnecessary provider calls.
- Limit conversation context.
- Limit knowledge results.
- Use indexes.
- Keep JSON payloads small.

### 27.3 Database

Every query used in:

- Inbox list
- Message timeline
- Attention queue
- Search
- Job claiming

must be reviewed against indexes.

---

## 28. Provider Failure Rules

### 28.1 Groq

Handle:

- 429
- Timeout
- Invalid output
- Model unavailable
- Authentication failure

### 28.2 Whisper

Handle:

- Unsupported file
- Too-large file
- Empty audio
- Timeout
- Quota

### 28.3 Gemini

Handle:

- Preview model unavailable
- Invalid audio response
- Quota
- Timeout

### 28.4 External channels

Handle:

- Invalid token
- Permission error
- Rate limit
- Delivery rejection
- Network failure

Every provider failure must map to a stable application error code.

---

## 29. Demo Rules

### 29.1 Demo data

Demo data must be clearly marked.

### 29.2 Reset

Reset must:

- Require owner permission
- Delete demo records only
- Preserve live records
- Restore deterministic fixtures
- Report success or failure

### 29.3 Demo reliability

Before important demos:

- Test public URL
- Test login
- Test Groq
- Test Whisper
- Test Gemini
- Test Telegram
- Reset demo
- Test microphone
- Prepare simulator fallback
- Prepare text fallback

---

## 30. Documentation Rules

Update documentation when a decision changes.

### 30.1 Update `PRD.md` when

- Scope changes
- Acceptance criteria change
- Product behavior changes
- A P0 requirement changes

### 30.2 Update `TECH_STACK.md` when

- Framework changes
- Provider changes
- Hosting changes
- Major version changes
- New infrastructure is introduced

### 30.3 Update `APP_FLOW.md` when

- Navigation changes
- State flow changes
- Human or AI handoff changes
- Error recovery changes

### 30.4 Update `DESIGN.md` when

- Design tokens change
- Component visual rules change
- Responsive behavior changes
- Accessibility standards change

### 30.5 Update `DATABASE_SCHEMA.md` when

- Tables change
- Enums change
- Columns change
- RLS changes
- Storage policy changes
- Job model changes

### 30.6 Update `IMPLEMENTATION_PLAN.md` when

- Milestones change
- Phase order changes
- P0/P1 cut strategy changes
- Release blockers change

Do not update documents merely to describe incidental code details.

---

## 31. Change Discipline

### 31.1 Small changes

Prefer focused changes that:

- Solve one work package
- Add tests
- Preserve architecture
- Avoid unrelated refactors

### 31.2 Refactoring

Refactor only when:

- The current structure blocks required work
- The change is tested
- Scope is controlled
- The refactor does not alter product behavior unintentionally

### 31.3 Dependencies

Before adding a dependency, ask:

- Is it already solved by the platform?
- Is the package actively maintained?
- Does it increase bundle size?
- Does it duplicate an existing library?
- Does it create vendor lock-in?
- Is the license acceptable?
- Is it required for P0?

Do not add a dependency for trivial helpers.

---

## 32. Commit Guidance

Use focused commits.

Examples:

```text
feat(chat): persist website visitor messages
feat(ai): add structured intent classification
feat(voice): add Groq transcription workflow
feat(inbox): add human takeover control
fix(delivery): prevent duplicate outbound retries
test(rls): cover cross-business message access
```

Do not mix:

- Schema overhaul
- Design overhaul
- Provider migration
- Unrelated formatting

in one commit.

---

## 33. Task Completion Report Template

Use this structure when reporting completed implementation work:

```text
Implemented:
- ...

Files changed:
- ...

Database:
- Migration added:
- Types regenerated:
- RLS updated:

Tests:
- pnpm lint:
- pnpm typecheck:
- pnpm test:
- pnpm build:
- E2E:

Manual setup:
- ...

Known limitations:
- ...
```

Do not report a command as passing unless it was actually run.

---

## 34. Stop Conditions

Stop and fix the issue before continuing when:

- Migration fails
- RLS test fails
- Secret appears in frontend
- Human takeover race is unresolved
- Duplicate send occurs
- Unknown answer is fabricated
- Voice failure produces an AI reply
- Demo reset touches live data
- Public deployment depends on local machine
- Build fails
- Typecheck fails
- Critical E2E path fails

Do not hide a critical failure under a TODO.

---

## 35. Definition of Agent Success

A coding agent has completed a task successfully only when:

1. The change follows the correct source-of-truth documents.
2. The implementation fits the hosted-first architecture.
3. Product safety rules remain intact.
4. Database and RLS rules remain intact.
5. UI follows the functional neumorphism system.
6. Mobile and accessibility are considered.
7. Error and loading states exist.
8. Idempotency and retries are safe.
9. Tests are added or updated.
10. Required commands pass.
11. Documentation is updated only when necessary.
12. The final report is honest and specific.

---

## 36. Final Instruction

Build the smallest reliable hosted slice that fully works.

Do not optimize for the number of screens.

Optimize for this complete loop:

```text
Customer sends text or voice
→ Hosted backend validates and stores it
→ Unified inbox updates
→ AI safely replies, drafts, or escalates
→ Human can take over
→ Reply returns through the original channel
→ Every action and failure remains traceable
```

Preserve clarity, safety, accessibility, and hosted operation at every step.
