# Application Flow Specification

## 1. Document Control

| Field | Value |
|---|---|
| Product | EkJaga AI |
| Document | Application Flow Specification |
| File | `APP_FLOW.md` |
| Version | 1.0 |
| Status | Approved MVP flow |
| Primary audience | Product owner, Codex, developers, designers, testers |
| Product requirements source | `PRD.md` |
| Technical source | `TECH_STACK.md` |

---

## 2. Purpose

This document defines **how users and system events move through the application**.

It is the source of truth for:

- Customer journeys
- Admin journeys
- Page and route flow
- Conversation-state flow
- AI mode flow
- Human takeover flow
- Voice-message flow
- Website voice flow
- Messaging-channel flow
- Simulator flow
- Error and recovery flow
- Demo flow
- Handoff between customer, AI, and human

This document does not define:

- Product scope — see `PRD.md`
- Frameworks or hosted services — see `TECH_STACK.md`
- Visual styling, spacing, or colors — see `DESIGN.md`
- Tables and relationships — see `DATABASE_SCHEMA.md`
- Build sequence — see `IMPLEMENTATION_PLAN.md`
- Coding-agent rules — see `AGENTS.md`

---

## 3. Core Experience Summary

The product has two main sides:

1. **Customer side**
   - Website chat
   - Website voice
   - Telegram
   - WhatsApp
   - Messenger
   - Simulated call

2. **Admin side**
   - Login
   - Dashboard
   - Unified inbox
   - Conversation view
   - Customer context
   - Knowledge management
   - Channel settings
   - Simulator
   - Notifications
   - AI settings

The complete communication path is:

```text
Customer sends message
        ↓
Channel receives event
        ↓
Event is validated and normalized
        ↓
Conversation is created or found
        ↓
Message is saved
        ↓
Admin inbox updates
        ↓
AI mode and risk are checked
        ↓
AI replies, drafts, or escalates
        ↓
Human may take over
        ↓
Reply is delivered through original channel
        ↓
Status and history are updated
```

---

## 4. Route Map

### 4.1 Public routes

```text
/
├── /
│   └── Landing page
├── /chat
│   └── Website chat experience
├── /voice
│   └── Website push-to-talk voice experience
├── /login
│   └── Admin sign-in
└── /demo
    └── Optional public demo entry
```

### 4.2 Admin routes

```text
/admin
├── /dashboard
├── /inbox
├── /inbox/:conversationId
├── /knowledge
├── /channels
├── /simulator
├── /notifications
└── /settings
```

### 4.3 Route behavior rules

- Unauthenticated users who open `/admin/*` are sent to `/login`.
- Authenticated users who open `/login` are sent to `/admin/dashboard`.
- Opening `/admin/inbox/:conversationId` must preserve current inbox filters.
- Invalid conversation IDs show a recoverable not-found state.
- Public chat routes never expose admin data.
- Public voice and chat routes may share the same customer session.

---

## 5. User Roles

### 5.1 Public customer

Can:

- Start or resume a website conversation
- Send text
- Send voice
- Receive replies
- Ask for a human
- View only their own website conversation

Cannot:

- Access admin routes
- View other customer data
- Change AI modes
- Trigger admin-only simulator actions

### 5.2 Owner/admin

Can:

- Sign in
- View dashboard
- View all conversations
- Reply manually
- Change conversation mode
- Take over from AI
- Return a conversation to AI
- View customer context
- Manage knowledge
- View channel status
- Trigger simulator events
- View notifications
- Resolve or reopen conversations

### 5.3 Support user

Optional for MVP.

Can perform most inbox actions but may have fewer settings permissions.

### 5.4 AI system

Can:

- Classify language and intent
- Search approved knowledge
- Draft replies
- Send low-risk replies when allowed
- Request an approved order-status lookup
- Escalate

Cannot:

- Change its own permissions
- Ignore human takeover
- Reveal secrets
- Execute unrestricted actions

---

## 6. Customer Website Flow

### 6.1 Entry flow

```text
Open public link
    ↓
Landing page
    ↓
Choose:
    ├── Start chat
    └── Talk by voice
```

The customer may also open `/chat` or `/voice` directly.

### 6.2 First website chat session

1. Customer opens `/chat`.
2. System checks for an existing visitor session.
3. If no session exists:
   - Create an anonymous visitor identity.
   - Create a website channel identity.
   - Create or prepare a conversation.
4. Show welcome state.
5. Customer enters text.
6. Validate message length and abuse limits.
7. Send message to hosted backend.
8. Show optimistic pending message.
9. Backend saves message.
10. Message status becomes accepted.
11. AI or human response arrives.
12. Conversation continues.

### 6.3 Returning website customer

1. Customer opens `/chat`.
2. Existing visitor token is found.
3. Recent conversation is loaded.
4. Customer sees previous messages.
5. Customer continues the same conversation unless it is archived or reset.
6. If the previous conversation is resolved:
   - Customer may start a new message.
   - System may reopen the conversation or create a new one according to configured policy.

### 6.4 Website chat composer states

The composer may be:

- Ready
- Recording
- Uploading
- Sending
- Temporarily disabled
- Waiting for human
- Rate-limited
- Offline/error

### 6.5 Customer asks for human

1. Customer writes or says a human-request phrase.
2. AI classification detects `human_support`.
3. Conversation mode changes to waiting for human.
4. Customer receives acknowledgement.
5. Admin receives notification.
6. AI auto-send is stopped.
7. Human reply continues through the same chat.

---

## 7. Website Voice Flow

### 7.1 Voice entry

```text
Open /voice
    ↓
Allow microphone
    ↓
Press and hold / tap to record
    ↓
Speak
    ↓
Stop recording
    ↓
Upload audio
    ↓
Transcribe
    ↓
Process with AI
    ↓
Receive text and/or audio reply
```

### 7.2 Microphone permission flow

1. Customer opens voice page.
2. App requests microphone access only after a user action.
3. If allowed:
   - Show ready-to-record state.
4. If denied:
   - Show a clear explanation.
   - Offer text chat.
   - Offer retry.
5. If unsupported:
   - Offer file upload or text chat.

### 7.3 Recording flow

1. Customer starts recording.
2. Show recording timer.
3. Show stop control.
4. Enforce maximum duration.
5. Customer stops recording.
6. Show playback preview when practical.
7. Customer submits or records again.
8. Audio uploads.
9. Message appears as pending voice message.

### 7.4 Transcription flow

1. Audio is stored.
2. Message status becomes `processing`.
3. Hosted speech-to-text is called.
4. On success:
   - Save transcript.
   - Show transcript.
   - Send transcript into AI flow.
5. On failure:
   - Preserve audio.
   - Show failed state.
   - Move conversation to human attention.
   - Offer text input.

### 7.5 Voice reply flow

1. AI or human text response is approved.
2. If audio reply is enabled:
   - Hosted text-to-speech is called.
3. On success:
   - Save generated audio.
   - Show text and audio.
4. On TTS failure:
   - Show text response.
   - Record audio-generation failure.
   - Do not block conversation.

### 7.6 Call-style loop

```text
Customer speaks
    ↓
Transcript appears
    ↓
AI responds
    ↓
Audio plays
    ↓
Customer speaks again
```

The MVP is half-duplex. The customer and AI do not speak simultaneously.

---

## 8. Telegram Flow

### 8.1 Incoming text

1. Customer sends text to the Telegram bot.
2. Telegram sends webhook update.
3. Webhook secret is verified.
4. Event ID is checked for duplication.
5. Telegram identity is created or found.
6. Conversation is created or found.
7. Message is normalized and saved.
8. Inbox updates.
9. AI mode is evaluated.
10. AI replies, drafts, or escalates.
11. Outgoing text is sent through Telegram.
12. Delivery result is stored.

### 8.2 Incoming voice note

1. Telegram sends voice metadata.
2. Backend retrieves voice file.
3. File is stored privately.
4. Message appears in inbox with processing state.
5. Speech-to-text runs.
6. Transcript is saved.
7. AI flow continues.
8. Reply is sent as text or supported audio.
9. Admin can play original audio and view transcript.

### 8.3 Telegram delivery failure

1. Send attempt fails.
2. Message status becomes failed.
3. Retry policy is evaluated.
4. If retryable:
   - Job is scheduled again.
5. If exhausted:
   - Admin is notified.
   - Conversation stays open.
6. Customer-facing history does not show false delivery.

---

## 9. WhatsApp Flow

### 9.1 Live development flow

1. Customer sends message to official WhatsApp development/test number.
2. Meta sends webhook event.
3. Webhook verification and signature checks run.
4. Event is identified as WhatsApp.
5. Event is deduplicated.
6. Customer identity and conversation are created or found.
7. Message is normalized and saved.
8. AI or human workflow runs.
9. Reply is sent through official WhatsApp Cloud API.
10. Delivery updates are recorded when available.

### 9.2 WhatsApp unavailable flow

If live WhatsApp access is unavailable:

1. Admin opens simulator.
2. Selects WhatsApp channel.
3. Creates text or voice event.
4. Simulator sends event through the same internal normalization path.
5. Inbox behaves exactly like live channel flow.
6. Outgoing replies appear in simulator history.

### 9.3 Unsupported or restricted reply

If platform policy prevents a reply:

1. Delivery attempt is rejected.
2. Admin sees policy-related failure.
3. Message is not marked delivered.
4. Admin may use simulator or another approved path for demonstration.

---

## 10. Messenger Flow

### 10.1 Incoming message

1. Customer messages the connected Facebook Page.
2. Meta sends webhook event.
3. Verification and signature checks run.
4. Event is identified as Messenger.
5. Event is deduplicated.
6. Channel identity and conversation are created or found.
7. Message is saved.
8. Inbox updates.
9. AI or human workflow runs.
10. Reply is sent through Messenger Platform.
11. Delivery result is recorded.

### 10.2 Messenger unavailable flow

If Page access or app review is unavailable:

1. Use Messenger simulator.
2. Simulated event follows same normalization path.
3. Conversation appears with Messenger identity.
4. Reply is shown in simulator output.

---

## 11. Unified Inbox Flow

### 11.1 Inbox entry

1. Admin opens `/admin/inbox`.
2. System loads:
   - Current filters
   - Conversation list
   - Unread counts
   - Attention count
3. Realtime subscription starts.
4. New messages update the list.
5. Most recent active conversation appears first unless filtered otherwise.

### 11.2 Conversation list item

Each item shows:

- Customer identity
- Channel
- Latest message preview
- Time
- Unread state
- Conversation status
- AI/human mode
- Attention indicator

### 11.3 Open conversation

1. Admin selects conversation.
2. Route updates to `/admin/inbox/:conversationId`.
3. Message history loads.
4. Customer context loads.
5. Conversation mode loads.
6. Pending drafts and failures load.
7. Conversation is marked read according to policy.
8. Realtime subscription focuses on this conversation.

### 11.4 New message while conversation is open

1. New event arrives.
2. Message appears in chronological order.
3. If admin is at the bottom:
   - Auto-scroll may occur.
4. If admin is reading older messages:
   - Show new-message indicator.
5. Do not unexpectedly move the admin’s reading position.

### 11.5 New message while another conversation is open

1. Update conversation list preview.
2. Increase unread count.
3. Show notification if attention is required.
4. Do not replace the current conversation automatically.

### 11.6 Search flow

1. Admin enters search text.
2. Search is debounced.
3. Results match:
   - Customer
   - Message text
   - Order number
   - Available phone
4. Search combines with active filters.
5. Clearing search restores filtered list.

### 11.7 Filter flow

Available filters:

- Channel
- Status
- Unread
- AI handled
- Human handled
- Attention required

Filter state should remain while opening and closing conversations.

---

## 12. Conversation Flow

### 12.1 Conversation lifecycle

```text
New
  ↓
Open
  ├── AI handling
  ├── Waiting for approval
  ├── Waiting for customer
  └── Waiting for human
  ↓
Resolved
  ↓
Archived
```

A resolved conversation may be reopened.

### 12.2 Incoming message state

```text
Received
  ↓
Persisted
  ↓
Processing
  ├── AI reply path
  ├── Draft path
  ├── Human path
  └── Failure path
```

### 12.3 Outgoing message state

```text
Draft
  ↓
Approved
  ↓
Queued
  ↓
Sending
  ├── Sent
  ├── Delivered
  └── Failed
```

### 12.4 Conversation ownership state

```text
AI controlled
Human controlled
Waiting for approval
Waiting for human
Waiting for customer
```

Human-controlled state always blocks AI auto-send.

---

## 13. AI Mode Flow

### 13.1 Automatic mode

```text
Incoming message
    ↓
Validate and save
    ↓
Classify language, intent, risk
    ↓
Retrieve approved knowledge / tool result
    ↓
Is request low-risk and answer reliable?
    ├── Yes → Generate reply → Send automatically
    └── No  → Escalate or create draft
```

### 13.2 Draft mode

```text
Incoming message
    ↓
AI prepares response
    ↓
Draft appears in admin composer
    ↓
Admin chooses:
    ├── Send unchanged
    ├── Edit and send
    ├── Discard
    └── Take over
```

### 13.3 Human-only mode

```text
Incoming message
    ↓
Message saved
    ↓
No AI customer reply
    ↓
Optional internal classification
    ↓
Admin notified when needed
    ↓
Human replies manually
```

### 13.4 Mode change flow

1. Admin opens mode control.
2. Selects Automatic, Draft, or Human-only.
3. System confirms the change.
4. Pending AI work is reviewed:
   - If switching to Human-only, pending auto-send must be cancelled or suppressed.
   - If switching to Automatic, only future messages are automatically handled unless admin explicitly retries.
5. Audit event is recorded.

---

## 14. AI Processing Flow

### 14.1 Standard message processing

1. Load conversation state.
2. Check human takeover.
3. Detect message language.
4. Detect intent.
5. Detect sensitive or human-request content.
6. Retrieve relevant approved knowledge.
7. Check if approved tool is needed.
8. Validate tool request.
9. Execute tool if allowed.
10. Decide:
    - Auto reply
    - Draft
    - Escalate
11. Generate concise response.
12. Validate structured output.
13. Save result.
14. Send or wait for approval.
15. Record audit event.

### 14.2 Unknown-answer flow

1. AI finds no reliable approved answer.
2. AI does not invent information.
3. Conversation moves to waiting for human.
4. Customer receives acknowledgement.
5. Admin receives notification.
6. Suggested internal summary may be generated.
7. Human replies.

### 14.3 Sensitive-content flow

Sensitive cases include:

- Refund demand
- Legal threat
- Fraud allegation
- Distress
- Password/PIN/OTP
- Private financial credentials

Flow:

1. Detect sensitive content.
2. Stop automatic answer.
3. Hide or redact sensitive values where appropriate.
4. Mark conversation high priority.
5. Notify admin.
6. Send safe acknowledgement.
7. Wait for human.

### 14.4 Provider failure flow

1. AI provider returns error or quota response.
2. Save provider error.
3. Retry only if permitted.
4. If retry succeeds:
   - Continue normal flow.
5. If retry fails:
   - Mark conversation for human.
   - Do not fabricate response.
   - Notify admin.

---

## 15. Human Takeover Flow

### 15.1 Manual takeover

1. Admin opens conversation.
2. Clicks Take Over.
3. Confirmation is optional for MVP but state change must be obvious.
4. Conversation becomes human-controlled.
5. Pending AI auto-send is cancelled or suppressed.
6. Admin composer becomes active.
7. Audit event is recorded.
8. Customer sees no unnecessary system message unless configured.

### 15.2 Customer-requested takeover

1. Customer asks for a person.
2. Intent classification detects request.
3. Conversation moves to waiting for human.
4. AI stops sending.
5. Customer receives acknowledgement.
6. Admin is notified.
7. Admin opens conversation and replies.

### 15.3 Return to AI

1. Admin selects Return to AI.
2. System asks for target mode:
   - Automatic
   - Draft
3. Future incoming messages use selected mode.
4. Existing human reply remains in history.
5. Conversation summary is updated.
6. Audit event is recorded.

---

## 16. Order-Status Flow

### 16.1 Order number included

1. Customer asks for status.
2. AI extracts order number.
3. Approved order lookup runs.
4. If found:
   - Return status.
   - Generate simple explanation.
5. If not found:
   - Ask customer to verify.
   - Do not invent data.
6. Save tool use in history.

### 16.2 Order number missing

1. Customer asks about an order without number.
2. AI asks for order number.
3. Conversation waits for customer.
4. Customer sends number.
5. Flow resumes.

### 16.3 Voice order request

1. Customer speaks order request.
2. Audio is transcribed.
3. Order number is extracted from transcript.
4. Normal order-status flow continues.

---

## 17. Knowledge Management Flow

### 17.1 Knowledge list

1. Admin opens `/admin/knowledge`.
2. System loads active and disabled entries.
3. Admin can search or filter by category.
4. Each entry shows status and last update.

### 17.2 Add knowledge

1. Admin selects Add Entry.
2. Enters:
   - Category
   - Question/title
   - Approved answer/content
   - Keywords
   - Active state
3. Validate required fields.
4. Save entry.
5. New entry becomes available to AI if active.
6. Audit event is recorded.

### 17.3 Edit knowledge

1. Admin opens entry.
2. Edits content.
3. Saves changes.
4. Updated version becomes active.
5. Audit event records change.

### 17.4 Disable knowledge

1. Admin disables entry.
2. Entry remains visible to admin.
3. AI stops using it.
4. Audit event is recorded.

---

## 18. Dashboard Flow

### 18.1 Dashboard entry

1. Admin signs in.
2. Open `/admin/dashboard`.
3. Load summary cards:
   - Conversations today
   - Unread
   - AI handled
   - Needs attention
   - Resolved
   - Voice processed
4. Load recent activity.
5. Load attention queue.
6. Start real-time updates.

### 18.2 Attention queue

Selecting an item opens the related conversation.

Attention reasons include:

- Human requested
- Unknown answer
- Complaint
- AI failure
- STT failure
- TTS failure
- Delivery failure
- Channel disconnected

---

## 19. Notification Flow

### 19.1 Create notification

A notification is created when:

- Human support requested
- AI cannot answer
- AI provider fails
- STT fails
- TTS fails
- Delivery fails
- Channel disconnects
- Complaint is detected

### 19.2 View notification

1. Admin opens notification panel or route.
2. Unread notifications appear first.
3. Selecting one opens related conversation or settings page.
4. Notification may be marked read.
5. Resolving the issue may mark it resolved.

---

## 20. Channel Settings Flow

### 20.1 Channel overview

Admin opens `/admin/channels`.

For each channel, show:

- Connected
- Disconnected
- Misconfigured
- Simulator mode
- Error

### 20.2 Test connection

1. Admin selects Test.
2. Backend checks configuration or sends safe test request.
3. Result is shown.
4. No secret value is displayed.

### 20.3 Live-to-simulator fallback

1. Live channel is unavailable.
2. Admin enables or uses simulator.
3. Simulator channel retains same channel identity in inbox.
4. Demo continues without changing core flow.

---

## 21. Simulator Flow

### 21.1 Open simulator

1. Admin opens `/admin/simulator`.
2. Selects channel:
   - Website
   - Telegram
   - WhatsApp
   - Messenger
   - Call
3. Selects or creates sample customer.
4. Selects event type.

### 21.2 Event types

- Text message
- Voice note
- Complaint
- Human request
- Order-status request
- Delivery failure
- Duplicate event
- AI provider failure
- STT failure
- TTS failure
- Channel delivery failure

### 21.3 Submit simulator event

1. Admin configures event.
2. Clicks Send.
3. Simulator creates normalized event.
4. Event goes through normal message pipeline.
5. Conversation appears in inbox.
6. Outgoing reply appears in simulator output.

### 21.4 Demo reset

1. Admin selects Reset Demo.
2. Confirmation is required.
3. Demo conversations and jobs are removed or restored.
4. Seed data is recreated.
5. Real connected-channel data must not be deleted.
6. Admin receives completion result.

---

## 22. Authentication Flow

### 22.1 Sign in

1. Admin opens `/login`.
2. Enters email and password.
3. Submit.
4. Authentication succeeds:
   - Session established.
   - Redirect to `/admin/dashboard`.
5. Authentication fails:
   - Show clear error.
   - Keep password hidden.
   - Allow retry.

### 22.2 Existing session

1. Admin opens app.
2. Session is checked.
3. If valid:
   - Open requested admin route.
4. If expired:
   - Redirect to login.
   - Preserve intended route when practical.

### 22.3 Sign out

1. Admin selects Sign Out.
2. Session is cleared.
3. Realtime subscriptions stop.
4. Redirect to login.
5. Back navigation must not reveal private data.

---

## 23. Error and Recovery Flows

### 23.1 Frontend network error

1. Request fails.
2. Show retryable error.
3. Keep unsent composer content.
4. Do not duplicate message on retry.
5. Restore when connection returns.

### 23.2 Hosted service wakes slowly

1. Initial request takes longer than normal.
2. Show loading state.
3. Avoid repeated duplicate submissions.
4. Retry safely.
5. Show failure if timeout is reached.

### 23.3 Storage upload failure

1. Audio or attachment upload fails.
2. Keep local preview where possible.
3. Show retry.
4. Do not create false completed message.
5. Allow text fallback.

### 23.4 AI quota exhausted

1. AI call returns quota error.
2. Message remains saved.
3. Conversation moves to human attention.
4. Admin sees error.
5. Manual reply remains available.

### 23.5 STT quota exhausted

1. Audio remains saved.
2. Transcript state becomes failed.
3. Conversation moves to human attention.
4. Admin can listen manually.
5. Customer may be asked to type.

### 23.6 TTS failure

1. Text response remains valid.
2. Audio generation fails.
3. Text is sent if allowed.
4. Admin sees non-blocking warning.
5. Customer conversation continues.

### 23.7 Invalid webhook

1. Request fails verification.
2. Event is rejected.
3. No conversation is created.
4. Security event count may be recorded.
5. No secret details are returned.

### 23.8 Duplicate webhook

1. Event ID already exists.
2. System returns success where platform expects acknowledgement.
3. No duplicate message or reply is created.

---

## 24. Realtime Behavior

### 24.1 Admin list updates

Realtime updates may:

- Add a new conversation
- Move a conversation to top
- Update unread count
- Update latest preview
- Add attention indicator
- Update delivery status

### 24.2 Open conversation updates

Realtime updates may:

- Append message
- Show transcript completion
- Show AI draft
- Show send failure
- Show takeover state
- Show status change

### 24.3 Reconnection

1. Realtime connection drops.
2. Show non-blocking connection state.
3. Attempt reconnect.
4. On reconnect:
   - Refresh current conversation.
   - Refresh conversation list.
5. Database remains source of truth.

---

## 25. Main Demo Flow

The recommended demonstration is:

### Step 1 — Open public app

- Show public customer link.
- Show admin dashboard in another window.

### Step 2 — Website chat

- Send Bangla text.
- Show message appear in inbox.
- Show AI response return.

### Step 3 — Telegram

- Send Telegram message.
- Show same inbox handling.

### Step 4 — Bangla voice

- Record Bangla voice.
- Show upload.
- Show transcript.
- Show AI reply.
- Play audio reply if available.

### Step 5 — Draft mode

- Change conversation to Draft.
- Send customer question.
- Show AI suggestion.
- Edit and approve.

### Step 6 — Human takeover

- Customer asks for human.
- Show attention alert.
- Take over.
- Reply manually.
- Confirm AI does not send.

### Step 7 — Order status

- Ask for demo order.
- Show tool lookup.
- Show correct status.

### Step 8 — Meta simulator

- Trigger WhatsApp or Messenger message.
- Show it enter same inbox.
- Show reply in simulator.

### Step 9 — Call simulator

- Start call-style voice interaction.
- Speak in Bangla.
- Show transcript and audio reply.

### Step 10 — Failure handling

- Trigger AI or STT failure.
- Show preserved conversation.
- Show human fallback.

---

## 26. Flow Acceptance Checklist

The application flow is correct when:

1. A public customer can start chat without admin access.
2. A website message appears in the admin inbox.
3. Telegram uses the same conversation pipeline.
4. WhatsApp and Messenger simulators use the same pipeline.
5. Voice messages visibly move from upload to transcript.
6. Failed transcription never produces an invented reply.
7. Automatic mode may send.
8. Draft mode waits for approval.
9. Human-only mode blocks AI sends.
10. Human takeover suppresses pending AI output.
11. Unknown answers move to human attention.
12. Order lookup uses an approved tool.
13. Outgoing replies return to the original channel.
14. Failed delivery is visible.
15. Duplicate webhook events do not duplicate messages.
16. Admin search and filters survive conversation navigation.
17. Realtime updates do not unexpectedly replace current work.
18. Simulator events are clearly labeled but behave like live events.
19. Demo reset does not remove real live-channel data.
20. The complete flow works through hosted links.

---

## 27. Final Flow Definition

The product flow begins when a customer sends text or voice through a supported channel. The hosted backend validates and normalizes the event, stores it, updates the unified inbox, and applies the current AI mode. The system either replies automatically, creates a human-approved draft, or escalates. A human can take over at any time. Every reply returns through the original channel, while messages, transcripts, delivery states, and actions remain visible in one continuous conversation history.
