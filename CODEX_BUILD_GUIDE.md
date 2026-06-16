# Codex Build Guide for EkJaga AI

## 1. What You Already Have

Keep these files in the repository root:

```text
AGENTS.md
PRD.md
TECH_STACK.md
APP_FLOW.md
DESIGN.md
DATABASE_SCHEMA.md
IMPLEMENTATION_PLAN.md
```

These documents have different jobs:

| File | Controls |
|---|---|
| `AGENTS.md` | How Codex must work |
| `PRD.md` | What must be built |
| `TECH_STACK.md` | Technologies and hosting |
| `APP_FLOW.md` | User and system flows |
| `DESIGN.md` | Visual system and UI rules |
| `DATABASE_SCHEMA.md` | Database, RLS, jobs, storage |
| `IMPLEMENTATION_PLAN.md` | Build order and acceptance gates |

Do not merge them into one giant prompt.

`AGENTS.md` is the entry point. The other documents are source-of-truth references.

---

## 2. Recommended Codex Setup

### Best working setup

Use Codex in VS Code or Codex CLI on the Linux computer for:

- Editing files
- Running the development server
- Running tests
- Checking the UI
- Connecting local development to Supabase
- Testing live Groq, Gemini, and Telegram integrations
- Deploying after review

Use Codex Cloud for:

- Isolated work packages
- Repository analysis
- Scaffolding
- Refactors
- Test generation
- Pull requests
- Independent code review

Live provider testing is usually easier locally because API credentials stay in the local `.env` or hosted provider secret settings.

### CLI start

Open a terminal inside the repository:

```bash
cd /path/to/ekjaga-ai
codex
```

Use the default permission mode initially.

Do not enable unrestricted full-machine access unless a specific trusted task requires it.

---

## 3. Put the Documents in Git First

Before asking Codex to build:

```bash
git init
git add AGENTS.md PRD.md TECH_STACK.md APP_FLOW.md DESIGN.md DATABASE_SCHEMA.md IMPLEMENTATION_PLAN.md
git commit -m "docs: add EkJaga AI product and engineering specifications"
```

Then create and connect the GitHub repository.

Why commit first:

- Codex sees a stable baseline.
- Every implementation package has a clean diff.
- Mistakes can be rolled back.
- Cloud tasks can access the documents.
- Reviews can compare against a known starting point.

---

## 4. Do Not Begin With a Giant Build Prompt

Do not start with:

```text
Build the entire application from all these documents.
```

That prompt is too broad.

It encourages:

- Too many unreviewed changes
- Missing migrations
- Incomplete features
- Broken tests
- Design inconsistency
- Architecture drift
- False completion claims

Use this sequence instead:

```text
Orientation
→ Repository bootstrap
→ Design foundation
→ Database foundation
→ Authentication
→ Website chat vertical slice
→ AI processing
→ AI modes and takeover
→ Knowledge and orders
→ Voice
→ TTS and call simulator
→ Telegram
→ WhatsApp/Messenger simulators
→ Dashboard
→ Search/mobile/accessibility
→ Security, tests, deployment
```

---

## 5. First Codex Session: Orientation Only

Open Codex in the repository and enter Plan mode.

Use this prompt before allowing it to write code:

## Master Orientation Prompt

```text
You are beginning implementation of EkJaga AI in this repository.

Before changing any code:

1. Read AGENTS.md completely.
2. Then read these source-of-truth documents completely:
   - PRD.md
   - TECH_STACK.md
   - APP_FLOW.md
   - DESIGN.md
   - DATABASE_SCHEMA.md
   - IMPLEMENTATION_PLAN.md
3. Inspect the current repository and Git status.
4. Summarize:
   - the product being built,
   - the fixed hosted architecture,
   - the P0 scope,
   - the critical safety rules,
   - the required repository structure,
   - the implementation work-package order,
   - the commands that must pass before work is considered complete.
5. Identify contradictions, missing prerequisites, or implementation blockers in the documents. Do not invent changes to resolve them.
6. Produce a concise execution plan for WP-01 only.
7. Do not create, edit, install, or delete anything in this task.

Done when:
- You have demonstrated that you understand all seven documents.
- You have reported the repository's current state.
- You have proposed a bounded WP-01 plan.
- No files have changed.
```

Review its response.

It should correctly understand that:

- The app is hosted.
- Vercel hosts the React/Vite frontend.
- Supabase provides database, Auth, Storage, Realtime, and Edge Functions.
- Groq provides AI and Whisper.
- Gemini provides TTS.
- Ollama and local Whisper are not required.
- Human takeover overrides AI.
- WhatsApp and Messenger simulators are required.
- It must build one work package at a time.

If its summary is wrong, correct it before coding.

---

## 6. Second Codex Session: Start WP-01

Use a fresh thread after orientation.

## WP-01 Prompt

```text
Implement WP-01 — Repository Bootstrap from IMPLEMENTATION_PLAN.md.

Required context:
- Read AGENTS.md first.
- Read the WP-01 section in IMPLEMENTATION_PLAN.md.
- Read the repository structure and fixed dependencies in TECH_STACK.md.
- Read only the global tokens/component technology constraints needed from DESIGN.md.
- Do not implement later work packages.

Goal:
Create the pnpm workspace and the minimum compilable repository foundation for EkJaga AI.

Required deliverables:
- Root pnpm workspace configuration
- apps/web React + TypeScript + Vite application
- packages/shared
- packages/database-types placeholder package
- supabase/migrations and supabase/functions structure
- fixtures and scripts directories
- strict TypeScript configuration
- ESLint and Prettier
- Vitest and React Testing Library setup
- Playwright setup
- .gitignore
- .env.example containing placeholders only
- root scripts required by TECH_STACK.md
- a simple accessible placeholder page, not the final UI
- README setup instructions matching the actual commands

Constraints:
- Do not add Next.js, FastAPI, Express, Redis, Celery, Ollama, local Whisper, LangChain, or Docker as a requirement.
- Do not add real secrets.
- Do not implement authentication, database tables, AI, chat, or channels yet.
- Do not alter the specification documents unless a genuine contradiction is discovered.
- Prefer exact, currently compatible dependency versions and commit the lockfile.

Verification:
- Install dependencies.
- Run lint.
- Run typecheck.
- Run tests.
- Run the production build.
- Report the exact commands and results.
- Review the final diff for scope creep.

Done when:
- WP-01 acceptance conditions pass.
- The repository is ready for WP-02.
- No later feature has been prematurely implemented.
```

After Codex finishes:

1. Read the summary.
2. Check the diff.
3. Run the app.
4. Run the verification commands yourself.
5. Commit only after it passes.

Suggested commit:

```bash
git add .
git commit -m "chore: bootstrap EkJaga AI workspace"
```

---

## 7. Standard Prompt for Every Later Work Package

Use one fresh thread and one branch for each work package.

```text
Implement [WORK PACKAGE ID AND NAME] from IMPLEMENTATION_PLAN.md.

Before coding:
1. Read AGENTS.md.
2. Read the exact work-package section in IMPLEMENTATION_PLAN.md.
3. Read the controlling sections of:
   - PRD.md
   - TECH_STACK.md
   - APP_FLOW.md
   - DESIGN.md
   - DATABASE_SCHEMA.md
4. Inspect the existing implementation, migrations, generated types, tests, and Git status.
5. State a short bounded plan before editing.

Goal:
[ONE CLEAR OUTCOME]

In scope:
- [REQUIRED ITEM]
- [REQUIRED ITEM]
- [REQUIRED ITEM]

Out of scope:
- All later work packages
- Unrelated refactors
- New architecture or provider choices
- P1 features unless explicitly listed

Constraints:
- Preserve the hosted-first architecture.
- Preserve RLS, business scoping, idempotency, human takeover, and provider-failure rules.
- Follow DESIGN.md rather than producing generic UI.
- Use migrations for schema changes.
- Regenerate database types after schema changes.
- Never expose secrets to the frontend.
- Do not claim completion without running checks.

Required tests:
- [UNIT TESTS]
- [DATABASE/RLS TESTS]
- [EDGE FUNCTION TESTS]
- [E2E TESTS]

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- [TARGETED COMMANDS]

Done when:
- [BEHAVIORAL ACCEPTANCE CONDITION]
- [SECURITY/FAILURE ACCEPTANCE CONDITION]
- All required checks pass.
- The final diff contains no unrelated changes.

At completion report:
- What changed
- Files changed
- Migrations added
- Environment/configuration needed
- Tests run and exact results
- Known limitations
```

---

## 8. Work-Package Prompt Order

Use the following order.

### WP-02 — Design Tokens and Shell

Ask Codex to implement:

- Global design tokens
- Fonts
- Neumorphic surfaces
- Core reusable components
- App shell
- Sidebar
- Mobile drawer
- Route placeholders
- Accessibility foundations

Do not ask it to build all final pages.

### WP-03 — Database Migrations and RLS

Ask Codex to implement:

- Extensions
- Enums
- Tables
- Constraints
- Indexes
- Trigger functions
- RLS
- Storage policies
- Seed data
- Generated TypeScript types
- Database tests

This is a large package. Split it into WP-03A, WP-03B, and WP-03C if Codex produces an overly large plan.

Suggested split:

```text
WP-03A: workspace, channels, customers, identities
WP-03B: conversations, messages, attachments, voice
WP-03C: AI, jobs, notifications, audit, RLS, seed
```

### WP-04 — Authentication

Ask for:

- Supabase login
- Protected routes
- Session restore
- Logout
- Owner membership checks
- Error states

### WP-05 — Website Chat Vertical Slice

This is the first real end-to-end feature.

Require:

```text
Public website text
→ Edge Function
→ Database
→ Admin inbox
→ Manual admin reply
→ Public customer receives reply
```

Do not add AI until manual communication works reliably.

### WP-06 — AI Processing

Require:

- Groq provider adapter
- Structured output
- Intent/language/risk
- Approved knowledge retrieval
- AI run records
- Unknown-answer escalation
- Failure handling

### WP-07 — AI Modes and Takeover

Require:

- Automatic
- Draft
- Human-only
- Atomic takeover
- Pending-send suppression
- Return to AI
- Race-condition tests

### WP-08 — Knowledge and Order Tool

Require:

- Knowledge CRUD
- Active/disabled behavior
- Controlled order lookup
- Missing/invalid order handling
- Tool-call audit

### WP-09 — Voice and Whisper

Require:

- Browser recording
- Private Storage upload
- Groq Whisper
- Transcript state
- Admin playback
- Failure safety

### WP-10 — TTS and Call Simulator

Require:

- Gemini TTS adapter
- Generated-audio Storage
- Text fallback
- Half-duplex voice loop
- Saved call conversation

### WP-11 — Telegram

Require:

- Official webhook
- Secret verification
- Deduplication
- Text
- Voice
- Outbound delivery
- Delivery failures

### WP-12 — WhatsApp and Messenger Simulators

Require:

- Same normalized pipeline
- Channel-specific identity
- Reply display
- Failure scenarios
- Demo reset safety

### WP-13 — Dashboard and Notifications

Require:

- Real database metrics
- Attention queue
- Channel status
- Notification navigation

### WP-14 — Search, Mobile, and Accessibility

Require:

- Search
- Filters
- URL state
- Mobile inbox flow
- Keyboard and screen-reader testing
- Reduced motion

### WP-15 — Hardening and Release

Require:

- Security review
- RLS review
- Full tests
- Deployment configuration
- Public smoke tests
- Demo reset
- Final acceptance run

---

## 9. Use Git Branches

Before each package:

```bash
git checkout main
git pull
git checkout -b feature/wp-05-website-chat
```

After Codex finishes:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
git diff
```

Then commit:

```bash
git add .
git commit -m "feat(chat): implement hosted website chat slice"
```

Merge only after review.

This makes rollback and comparison much easier.

---

## 10. Review Prompt After Every Package

Use a separate Codex thread or `/review`.

```text
Review the current uncommitted diff against:
- AGENTS.md
- the implemented work package in IMPLEMENTATION_PLAN.md
- the relevant acceptance criteria in PRD.md
- TECH_STACK.md
- APP_FLOW.md
- DESIGN.md
- DATABASE_SCHEMA.md

Do not edit files during the first pass.

Look specifically for:
- scope creep,
- missing acceptance behavior,
- architecture violations,
- exposed secrets,
- RLS or cross-business data leaks,
- duplicate-message risks,
- non-idempotent retries,
- human-takeover race conditions,
- AI hallucination paths,
- voice failure producing an invented reply,
- inaccessible or mobile-broken UI,
- tests that do not actually verify behavior,
- claims of completion not supported by executed commands.

Report findings by severity:
- P0 blocker
- P1 must fix
- P2 improvement

For every finding, include:
- file and location,
- exact risk,
- minimal correction,
- test that should prove the fix.
```

After reading the review, give Codex a second prompt:

```text
Fix only the confirmed P0 and P1 findings from the previous review.
Do not perform unrelated refactors.
Run all affected tests and report exact results.
```

---

## 11. Debugging Prompt

When something fails, do not say only “fix it.”

Use:

```text
Investigate this failure without making changes first:

[PASTE ERROR OR DESCRIBE BEHAVIOR]

Expected:
[EXPECTED RESULT]

Actual:
[ACTUAL RESULT]

Relevant area:
[FILES, ROUTE, FUNCTION, OR WORK PACKAGE]

Tasks:
1. Reproduce the failure.
2. Trace the full data flow.
3. Identify the root cause, not only the visible symptom.
4. Check whether the issue violates PRD.md, APP_FLOW.md, DATABASE_SCHEMA.md, or AGENTS.md.
5. Propose the smallest safe fix.
6. Identify regression tests.
7. Wait for the diagnosis to be reviewed before editing.

Do not weaken validation, RLS, idempotency, or error handling to make the test pass.
```

Then:

```text
Implement the approved minimal fix and the regression test.
Run the affected checks and report the exact results.
```

---

## 12. Database Prompt Rules

For every schema change, explicitly tell Codex:

```text
This task changes the database.

Requirements:
- Add a new forward migration; do not rewrite deployed migrations.
- Preserve business_id scoping.
- Add or update RLS.
- Add constraints and indexes.
- Update seed data only when required.
- Regenerate Supabase database TypeScript types.
- Add database/RLS tests.
- Update DATABASE_SCHEMA.md only if the approved schema decision changes.
- Report migration filename and rollback considerations.
```

Never let Codex modify the database manually without a migration.

---

## 13. Design Prompt Rules

For frontend work, include:

```text
Follow DESIGN.md exactly.

This is functional neumorphism:
- strong depth for voice, dashboard cards, and primary actions,
- restrained depth for inbox rows, messages, lists, and forms,
- no white cards,
- no heavy shadow on every element,
- visible focus rings,
- channel and status colors used sparingly,
- mobile-first behavior,
- Bangla typography support,
- reduced-motion support.

Do not ship generic default shadcn styling.
```

For complex pages, provide a screenshot after the first implementation and ask Codex to compare the real output against `DESIGN.md`.

---

## 14. Secrets and Environment Variables

Never paste real keys into:

- A prompt
- Source code
- `AGENTS.md`
- `.env.example`
- GitHub issues
- Test fixtures

Use local files ignored by Git:

```text
.env.local
supabase/functions/.env
```

Use hosted secret settings for deployment.

For the React/Vite frontend, use Vercel project environment variables for browser-safe values only:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_APP_ENV=
VITE_TURNSTILE_SITE_KEY=
```

Keep server secrets in Supabase Edge Function secrets. Do not put these values in Vercel frontend variables:

```text
SUPABASE_SERVICE_ROLE_KEY
GROQ_API_KEY
GEMINI_API_KEY
TELEGRAM_BOT_TOKEN
META_APP_SECRET
WHATSAPP_ACCESS_TOKEN
MESSENGER_PAGE_ACCESS_TOKEN
```

Only commit placeholders:

```dotenv
GROQ_API_KEY=
GEMINI_API_KEY=
TELEGRAM_BOT_TOKEN=
```

Ask Codex to tell you which secret names are required, but enter the actual values yourself.

### Vercel frontend deployment

Configure Vercel with:

```text
Framework preset: Vite
Root directory: apps/web
Install command: pnpm install --frozen-lockfile
Build command: pnpm build
Output directory: dist
Node.js version: 22 LTS
```

Connect Vercel to the GitHub repository. Use production deployments from the production branch and preview deployments for branches or pull requests.

Document and verify the React Router SPA rewrite:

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

Verify the public `vercel.app` URL, deep links such as `/login`, `/chat`, and `/admin/inbox`, Supabase connectivity, and operation while the developer computer is off.

---

## 15. Local Codex vs Codex Cloud

### Prefer local Codex/IDE for

- Running the browser app
- Inspecting the UI
- Microphone testing
- Local Supabase commands
- Live API tests
- Live Telegram webhook testing
- Deployment commands
- Work needing local `.env` values

### Prefer Codex Cloud for

- Repository analysis
- Self-contained code tasks
- Unit tests using fixtures
- Refactoring
- Documentation
- PR creation
- Independent review
- Multiple alternative implementations

Do not depend on cloud tasks to perform every live external-service test.

---

## 16. Permission Guidance

Start with normal/default permissions.

Allow:

- Reading repository files
- Editing within the repository
- Running project commands

Review before allowing:

- Network access
- Installing unexpected global tools
- Editing files outside the repository
- Deleting large directories
- Changing Git history
- Deploying production
- Rotating credentials
- Destructive database actions

Never use unrestricted permissions merely to avoid understanding an error.

---

## 17. Fresh Threads Are Better

Use:

- One orientation thread
- One thread per work package
- One separate review thread
- One debugging thread per difficult failure

Do not keep the entire project in one enormous conversation.

`AGENTS.md` and the repository documents provide continuity across fresh sessions.

At the start of each work package, reference the exact controlling files again.

---

## 18. What You Should Manually Review

Even when Codex reports success, personally verify:

### Database

- RLS
- Service-role usage
- Migration order
- Destructive operations
- Business scoping
- Idempotency

### AI

- Unknown answers
- Tool permissions
- Prompt injection
- Human takeover
- Sensitive information

### Voice

- Microphone permission
- Real Bangla audio
- Mobile browser behavior
- Failed transcription
- TTS text fallback

### Channels

- Real Telegram delivery
- Webhook security
- Duplicate events
- Delivery failures

### UI

- Mobile screen
- Keyboard navigation
- Contrast
- Inbox readability
- No excessive neumorphism

### Deployment

- Public link
- App works when the computer is off
- No secrets in frontend bundle
- Simulator fallback

---

## 19. Final Release Prompt

Use this only after all work packages are complete:

```text
Perform the final EkJaga AI release-readiness audit.

Read:
- AGENTS.md
- PRD.md
- TECH_STACK.md
- APP_FLOW.md
- DESIGN.md
- DATABASE_SCHEMA.md
- IMPLEMENTATION_PLAN.md

Do not edit files during the audit.

Tasks:
1. Map every P0 PRD acceptance criterion to implemented code and tests.
2. Run or identify the exact verification for every item in the Final MVP Acceptance Run.
3. Review architecture against TECH_STACK.md.
4. Review UI against DESIGN.md.
5. Review migrations, RLS, Storage, Realtime, jobs, idempotency, and demo reset against DATABASE_SCHEMA.md.
6. Review human takeover, AI unknown-answer behavior, voice failure safety, and delivery failure behavior.
7. Search for exposed secrets and forbidden technologies.
8. Run lint, typecheck, unit tests, integration tests, E2E tests, and build.
9. Report:
   - Passed
   - Failed
   - Not tested
   - Externally blocked
10. Produce a prioritized release-blocker list.

Do not state that the MVP is ready unless every P0 blocker is passed or explicitly documented as an external platform limitation with a working simulator fallback.
```

---

## 20. The Most Important Rule

Do not ask Codex to maximize the amount of code.

Ask it to complete one reliable loop:

```text
Customer sends message
→ Hosted backend stores it
→ Inbox shows it
→ AI safely replies, drafts, or escalates
→ Human can take over
→ Reply reaches the original channel
→ Failure remains visible and recoverable
```

A small working vertical slice is more valuable than twenty unfinished pages.
