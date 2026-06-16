# Product Requirements Document

## 1. Document Control

| Field | Value |
|---|---|
| Product working name | EkJaga AI |
| Document | Product Requirements Document |
| File | `PRD.md` |
| Version | 2.0 |
| Status | Approved MVP scope |
| Product type | Hosted AI-assisted omnichannel communication platform |
| Primary audience | Product owner, developers, Codex, designers, testers |
| Initial users | Small businesses serving Bangla- and English-speaking customers |
| MVP target | A public, shareable, communication-focused prototype |

> “EkJaga AI” is a working name. It may be changed later without affecting the product requirements.

---

## 2. Purpose of This Document

This PRD defines **what the MVP must achieve**.

It is the source of truth for:

- Product goals
- Target users
- Problems being solved
- MVP features
- Product rules
- Functional requirements
- Non-functional requirements
- Acceptance criteria
- Success indicators
- Explicit exclusions

This document intentionally does not define:

- Frameworks, programming languages, vendors, or model names
- Detailed system architecture
- Database tables and fields
- Visual design specifications
- Screen-level layouts
- Development sequence
- Coding standards

Those details belong in:

- `TECH_STACK.md`
- `APP_FLOW.md`
- `DESIGN.md`
- `DATABASE_SCHEMA.md`
- `IMPLEMENTATION_PLAN.md`
- `AGENTS.md`

If another document conflicts with this PRD about **what the product must do**, this PRD takes priority.

---

## 3. Product Summary

EkJaga AI is a hosted communication platform for small businesses.

Customers may contact a business through:

- Telegram
- Facebook Messenger
- WhatsApp
- Website live chat
- Website voice interaction
- Voice notes
- A simulated phone-call channel for MVP demonstration

All supported conversations appear in one unified admin inbox.

The system allows a business to:

- Read messages from different channels in one place
- Reply through the original channel
- Let AI answer routine questions automatically
- Let AI prepare drafts for human approval
- Switch any conversation to human-only handling
- Understand common Bangla, English, Banglish, and mixed-language messages
- Convert Bangla voice messages into text
- Generate text or audio responses
- Escalate uncertain or sensitive conversations
- View conversation history and customer context
- Demonstrate a controlled business action such as checking an order status

The MVP is primarily a **communication automation platform**. It is not yet a complete CRM, ERP, e-commerce, logistics, payment, or accounting system.

---

## 4. Final Hosting Decision

The MVP must be fully hosted online.

A tester must be able to receive a public link, open it in a browser, and use the product without installing anything.

The hosted MVP must include:

- A public customer-facing website
- A public admin dashboard
- Public webhook endpoints for messaging channels
- A hosted database
- Hosted file storage
- Hosted AI processing
- Hosted speech-to-text processing
- Hosted text-to-speech processing where audio replies are enabled

The MVP must continue operating when the developer’s computer is turned off.

The developer’s computer is used only for:

- Writing code
- Testing changes
- Pushing updates
- Viewing logs
- Managing deployment

The MVP must not require:

- A local GPU
- A locally running language model
- A locally installed speech model
- A locally running database for public use
- The developer’s computer to stay online
- A tunnel from the developer’s computer for the deployed application

Local development tools may exist, but they are optional and must not be required for the public demonstration.

---

## 5. Product Vision

Enable a small business to manage customer communication from several channels through one simple interface, while AI handles repetitive questions and humans focus on conversations that require judgment.

The long-term vision is an operating layer that helps one person supervise a highly automated small business.

The MVP proves the first and most important layer of that vision:

> Every customer conversation reaches one place, can be understood in Bangla or English, and can be handled by AI or a human without losing context.

---

## 6. Problem Statement

Small businesses often receive customer questions across disconnected platforms.

A business owner may need to:

- Check Messenger repeatedly
- Open WhatsApp separately
- Monitor Telegram
- Respond to website visitors
- Listen to voice notes individually
- Answer the same questions many times
- Search manually for customer or order information
- Switch between messaging apps and business systems
- Ask customers to repeat information
- Miss messages when several channels are active
- Spend time typing when customers prefer speaking in Bangla

This causes:

- Slow response times
- Missed conversations
- Inconsistent answers
- Repetitive work
- Poor customer experience
- Incomplete customer history
- Difficulty serving low-literacy customers
- Dependence on one person being constantly available

The MVP must reduce these problems by centralizing communication and automating routine responses.

---

## 7. Product Goals

### 7.1 Primary goals

The MVP must:

1. Combine supported communication channels into one inbox.
2. Allow two-way communication from the unified inbox.
3. Be accessible through a public online link.
4. Continue functioning without the developer’s computer being online.
5. Support Bangla, English, Banglish, and mixed-language messages.
6. Convert Bangla voice notes into readable text.
7. Generate useful AI replies from approved business knowledge.
8. Support automatic, draft, and human-only response modes.
9. Allow immediate human takeover.
10. Preserve conversation and action history.
11. Provide a voice-first website experience.
12. Demonstrate one controlled business action.
13. Remain testable when an external messaging platform is unavailable.
14. Use no mandatory paid service for the core MVP demonstration.

### 7.2 Secondary goals

The MVP should:

- Detect the main reason for each conversation
- Highlight conversations that need human attention
- Show a basic customer profile
- Support basic search and filtering
- Show basic communication metrics
- Support audio replies
- Allow multiple demo scenarios
- Make future provider replacement possible without changing the product experience

### 7.3 Non-goals

The MVP is not intended to:

- Replace a full CRM
- Run complete inventory management
- Process real refunds
- Perform accounting
- Run marketing campaigns
- Provide a production-grade contact center
- Support a real public telephone number
- Support every social platform
- Serve many independent businesses from one installation
- Provide enterprise-level roles
- Make financial decisions automatically
- Guarantee 24/7 production uptime on free hosting

---

## 8. Target Users

### 8.1 Small-business owner

A person who manages customer communication and business operations, often with limited staff.

Needs:

- One place for all customer conversations
- Fast replies without manually typing everything
- Simple controls
- Visibility into AI actions
- Immediate access to conversations requiring attention
- Confidence that AI will not invent business information
- Access from phone or computer through a browser

### 8.2 Support staff member

A staff member who responds to customer questions.

Needs:

- Full conversation history
- Easy takeover from AI
- AI-generated drafts
- Customer context
- Internal notes
- Search and filters
- Clear failed-message states

### 8.3 Text-first customer

A customer who communicates through messaging apps or website chat.

Needs:

- Fast responses
- Clear answers
- Replies through the channel they already use
- Access to a human when needed

### 8.4 Voice-first or low-literacy customer

A customer who is more comfortable speaking than typing.

Needs:

- A clear microphone button
- Bangla speech support
- Short and understandable responses
- Minimal typing
- An audio response option
- Easy human escalation

### 8.5 Demo tester

A person evaluating the MVP through a shared link.

Needs:

- No installation
- Working example conversations
- Predictable demo data
- Voice interaction
- AI-to-human handoff
- Simulated channels when live external access is unavailable

---

## 9. Product Principles

### 9.1 One inbox

The admin should not need to open every messaging platform separately for normal support work.

### 9.2 Hosted by default

The application should work online through a public URL and should not depend on the developer’s machine.

### 9.3 Voice is a core input

Voice is not treated as a minor attachment. It is a main communication method.

### 9.4 AI assists; humans control

AI may handle routine communication, but a human can review, correct, pause, or disable it at any time.

### 9.5 Do not guess

If the system cannot find a reliable answer, it must escalate instead of inventing one.

### 9.6 Preserve context

Changing channels or switching between AI and human support must not erase conversation history.

### 9.7 Simple outside, controlled inside

The customer experience should feel simple. Internally, AI actions must be limited and traceable.

### 9.8 Reliable demo over fragile integration

The complete product demonstration must remain possible even when external platform credentials or approvals are unavailable.

### 9.9 Free-first, replaceable later

The MVP may use free hosted tiers and free API allowances, but provider-specific choices must not define the product.

### 9.10 Graceful degradation

When a hosted AI, speech, storage, or messaging service reaches a quota or becomes unavailable, the product must fail visibly and recoverably.

---

## 10. MVP Scope

### 10.1 P0 — Required for MVP completion

The MVP is not complete without:

- Publicly hosted customer website
- Publicly hosted admin dashboard
- Hosted backend and webhook endpoints
- Hosted database and storage
- Unified inbox
- Website live chat
- Telegram integration
- WhatsApp official test/development integration or simulator
- Messenger development integration or simulator
- Channel simulators
- Two-way text messaging
- Voice-note ingestion
- Bangla speech-to-text
- Bangla, English, Banglish, and mixed-language understanding
- AI automatic-reply mode
- AI draft mode
- Human-only mode
- Human takeover
- Approved business knowledge
- Unknown-answer escalation
- Conversation statuses
- Search and filters
- Basic customer profile
- Basic intent detection
- Simple order-status demonstration
- Website push-to-talk voice interaction
- Simulated call conversation
- Admin authentication
- Attention notifications
- Message history
- AI and admin action history
- Error and quota handling
- Demo reset or seed capability

### 10.2 P1 — Add if time allows

- Image and document attachments
- Audio replies across all supported channels
- Manual linking of customer identities
- Internal notes
- Customer tags
- Delivery indicators
- Retry failed outgoing messages
- Additional support account
- Response-time analytics
- Conversation assignment
- Browser notifications
- Transcript export
- Customer satisfaction prompt

### 10.3 Post-MVP

- Real public telephone number
- SIP or telecom integration
- SMS and USSD
- Email inbox integration
- Instagram Direct
- Real courier integration
- Real payment processing
- Inventory automation
- Refund execution
- Marketing automation
- Multi-business tenancy
- Advanced permissions
- Native mobile apps
- Automatic cross-channel identity matching
- Full CRM
- Advanced analytics
- Appointment booking
- Accounting and supplier automation

---

## 11. Supported Communication Channels

### 11.1 Website chat

The public website must include a chat experience that connects to the same unified inbox as external channels.

It must support:

- Anonymous customer session
- Text messages
- Voice input
- AI responses
- Human responses
- Conversation continuation
- Human-support request

### 11.2 Telegram

The MVP must support live Telegram bot messaging when valid credentials are available.

It must support at minimum:

- Incoming text
- Outgoing text
- Incoming voice notes
- Conversation identity
- Delivery failure visibility where available

### 11.3 WhatsApp

The MVP must support the official WhatsApp business test or development path when credentials are available.

The MVP must not use:

- Personal-account automation
- Browser scraping
- Reverse-engineered WhatsApp Web libraries
- Any method likely to violate platform rules

A WhatsApp simulator is mandatory so the demo remains usable without live approval.

### 11.4 Facebook Messenger

The MVP must support a Messenger development connection when Page credentials are available.

A Messenger simulator is mandatory so the demo remains usable without live approval.

### 11.5 Phone-call experience

A real mobile or landline number is not required for the MVP.

The MVP must instead provide a call-style browser experience that demonstrates:

- Incoming call state
- Customer speech
- Speech-to-text conversion
- AI or human reply
- Audio playback
- Saved transcript
- Conversation history

This must use the same communication workflow as other channels.

---

## 12. Functional Requirements

Each requirement has a unique identifier for implementation and testing.

### 12.1 Public Hosting and Access

#### FR-HOST-001 — Public customer URL
The customer-facing website must be accessible through a public HTTPS URL.

#### FR-HOST-002 — Public admin URL
The admin dashboard must be accessible through a public HTTPS URL after authentication.

#### FR-HOST-003 — No installation
A tester must be able to use the product through a modern browser without installing application software.

#### FR-HOST-004 — Independent operation
The deployed product must continue operating when the developer’s computer is turned off.

#### FR-HOST-005 — Hosted processing
AI inference, speech-to-text, and enabled text-to-speech must run through hosted services in the deployed MVP.

#### FR-HOST-006 — Hosted persistence
Messages, conversations, customer records, knowledge, and uploaded media must be stored in hosted persistent services.

#### FR-HOST-007 — Public webhooks
The backend must provide stable public HTTPS endpoints for channel webhooks.

#### FR-HOST-008 — Server-side secrets
External API keys and platform secrets must be stored and used only on the hosted server side.

#### FR-HOST-009 — Shareable demonstration
The product owner must be able to share one or more public links with a tester who can try the product remotely.

#### FR-HOST-010 — Free-tier tolerance
The system must display a recoverable failure state if a free hosted service reaches a quota, sleeps, or becomes temporarily unavailable.

### 12.2 Unified Inbox

#### FR-INBOX-001 — Central conversation list
The system must display conversations from all enabled channels in one inbox.

Each item must show:

- Customer display name or fallback identity
- Channel
- Latest message preview
- Timestamp
- Unread state
- Conversation status
- AI or human handling state

#### FR-INBOX-002 — Channel identification
Every conversation and message must retain its original channel.

#### FR-INBOX-003 — Full conversation view
Opening a conversation must show its available message history in chronological order.

#### FR-INBOX-004 — Near-real-time updates
New messages must appear without a full page reload.

#### FR-INBOX-005 — Unread state
New customer messages must remain unread until viewed or manually marked.

#### FR-INBOX-006 — Search
Admins must be able to search by at least customer name, available phone number, message text, and order number.

#### FR-INBOX-007 — Filters
Admins must be able to filter by channel, status, unread state, AI or human handling, and human attention required.

#### FR-INBOX-008 — Conversation status
A conversation must support New, Open, Waiting for customer, Waiting for human, AI handling, Resolved, and Archived.

#### FR-INBOX-009 — Resolve and reopen
Admins must be able to resolve and reopen conversations.

#### FR-INBOX-010 — Duplicate protection
Repeated delivery of the same external event must not create duplicate customer messages or replies.

### 12.3 Channel Connection and Routing

#### FR-CHANNEL-001 — Channel normalization
Incoming events from all channels must be converted into one internal message format.

#### FR-CHANNEL-002 — Original-channel reply
Replies must return through the same channel from which the conversation arrived.

#### FR-CHANNEL-003 — Connection status
The admin must be able to see whether each channel is connected, disconnected, misconfigured, in simulator mode, or experiencing an error.

#### FR-CHANNEL-004 — Simulator parity
Simulated messages must pass through the same core conversation workflow as live messages.

#### FR-CHANNEL-005 — Graceful channel failure
A failed delivery must be visible to the admin and must not appear successful.

#### FR-CHANNEL-006 — Webhook verification
The system must reject invalid or unverified webhook requests.

#### FR-CHANNEL-007 — External media retrieval
When a supported channel provides voice or media by reference, the hosted backend must securely retrieve and process it.

### 12.4 Message Handling

#### FR-MSG-001 — Text
The MVP must support incoming and outgoing text.

#### FR-MSG-002 — Voice
The MVP must support incoming voice notes or audio from channels that provide them.

#### FR-MSG-003 — Original content
The system must retain the original message or a traceable normalized representation.

#### FR-MSG-004 — Message origin
Each message must be identified as incoming customer, outgoing AI, outgoing human, internal system event, or internal note.

#### FR-MSG-005 — Timestamp
Each message must include an authoritative timestamp.

#### FR-MSG-006 — Delivery state
Outgoing messages should show Pending, Sent, Delivered where supported, or Failed.

#### FR-MSG-007 — Safe retry
A failed outgoing message should be retryable without creating accidental duplicate delivery.

#### FR-MSG-008 — Unsupported content
Unsupported content must not crash the conversation. The admin must see that unsupported content was received.

### 12.5 Language Support

#### FR-LANG-001 — Bangla
The AI must understand and respond to common Bangla text.

#### FR-LANG-002 — English
The AI must understand and respond to English.

#### FR-LANG-003 — Banglish
The AI must handle common Romanized Bangla such as “amar order kothay” and “delivery charge koto”.

#### FR-LANG-004 — Mixed language
The AI must handle messages containing both Bangla and English.

#### FR-LANG-005 — Reply matching
The AI should reply in the customer’s dominant language unless the customer asks for another language.

#### FR-LANG-006 — Simple wording
Customer-facing answers must be short, direct, and easy to understand.

#### FR-LANG-007 — Informal input
The system should tolerate common spelling errors, incomplete sentences, and informal language.

### 12.6 Voice Processing

#### FR-VOICE-001 — Hosted speech-to-text
Supported voice messages must be sent securely to a hosted speech-to-text service.

#### FR-VOICE-002 — Transcript display
The generated transcript must appear with the original voice message in the admin conversation view.

#### FR-VOICE-003 — Original audio playback
The admin must be able to play the original audio.

#### FR-VOICE-004 — Processing state
Voice messages must display Waiting, Processing, Completed, or Failed.

#### FR-VOICE-005 — Failure handling
If transcription fails, the original audio remains available, the conversation is flagged, AI does not pretend to understand it, and the admin can reply manually.

#### FR-VOICE-006 — Transcript processing
A successful transcript may enter the same AI workflow as a text message.

#### FR-VOICE-007 — Hosted audio reply
When enabled, an approved Bangla response may be converted into audio through a hosted text-to-speech service.

#### FR-VOICE-008 — Response options
The system should support text only, audio only, and text with audio.

#### FR-VOICE-009 — Text fallback
If audio generation fails or reaches a quota, a text response must remain available.

#### FR-VOICE-010 — Website microphone
The public website must allow a customer to record or submit speech.

#### FR-VOICE-011 — Simulated call
The MVP must demonstrate a call-style conversation with transcription, reply generation, audio playback, and saved history.

### 12.7 AI Conversation Modes

#### FR-AI-001 — Automatic mode
In automatic mode, AI may send a reply without human approval when the request is within the allowed scope.

#### FR-AI-002 — Draft mode
In draft mode, AI prepares a reply but cannot send it until a human approves or edits it.

#### FR-AI-003 — Human-only mode
In human-only mode, AI must not send customer-facing replies.

#### FR-AI-004 — Mode visibility
The active mode must be clearly visible in every conversation.

#### FR-AI-005 — Per-conversation mode
An admin must be able to change the mode for one conversation.

#### FR-AI-006 — Default mode
The business must have a default mode for new conversations.

#### FR-AI-007 — Manual reply
Admins must be able to reply manually in every mode.

#### FR-AI-008 — Response attribution
The system must record whether a response was sent by AI or a human.

#### FR-AI-009 — Hosted provider failure
If the hosted AI service fails or reaches a quota, no fabricated reply is sent, the conversation is marked for attention, the admin can reply manually, and a clear error is recorded.

### 12.8 Human Takeover and Escalation

#### FR-HANDOFF-001 — Takeover
An admin must be able to take over an AI-handled conversation immediately.

#### FR-HANDOFF-002 — Stop AI sending
After takeover, AI must not send another reply until explicitly re-enabled.

#### FR-HANDOFF-003 — Return to AI
An admin must be able to return a conversation to AI handling.

#### FR-HANDOFF-004 — Human request detection
The system must detect direct requests for a human and mark the conversation for attention.

#### FR-HANDOFF-005 — Unknown-answer escalation
When a reliable answer cannot be found, the system must escalate.

#### FR-HANDOFF-006 — Sensitive-topic escalation
The MVP must escalate refund demands, legal threats, fraud accusations, highly distressed messages, and requests involving passwords, PINs, OTPs, or private financial credentials.

#### FR-HANDOFF-007 — Context continuity
The human must see the complete prior conversation, transcript, detected intent, and AI actions.

#### FR-HANDOFF-008 — Customer acknowledgement
The customer should receive a simple message that a human will review the case.

### 12.9 Business Knowledge

#### FR-KNOW-001 — Approved information
Admins must be able to provide business description, opening hours, contact information, location, product or service information, delivery information, return policy, payment methods, and FAQs.

#### FR-KNOW-002 — Editing
Admins must be able to add, edit, and disable knowledge entries.

#### FR-KNOW-003 — Active entries only
AI must not use disabled entries as approved information.

#### FR-KNOW-004 — Unknown answer
If reliable approved information is unavailable, AI must say it is unsure and escalate.

#### FR-KNOW-005 — No policy invention
AI must not invent prices, availability, delivery promises, refund promises, business policies, or guarantees.

#### FR-KNOW-006 — Change history
The system must retain basic information about when knowledge was changed.

### 12.10 Intent Detection

#### FR-INTENT-001 — Required intents
The MVP must identify general question, product or service enquiry, order status, payment question, delivery question, complaint, return or refund, human-support request, and unknown.

#### FR-INTENT-002 — Admin visibility
The detected intent should be visible to the admin.

#### FR-INTENT-003 — Correction
The admin should be able to correct a wrong intent.

#### FR-INTENT-004 — Safe unknown handling
An unknown or ambiguous intent must not trigger a high-impact action.

### 12.11 Order-Status Demonstration

#### FR-ORDER-001 — Order source
The MVP must include a simple hosted internal or simulated order-status source.

#### FR-ORDER-002 — Order-number extraction
AI must attempt to extract an order number from text or a voice transcript.

#### FR-ORDER-003 — Missing order number
If an order number is required but missing, the system must ask for it.

#### FR-ORDER-004 — Valid order
When an order exists, AI may explain its current status in simple language.

#### FR-ORDER-005 — Invalid order
When an order cannot be found, the system must not invent information.

#### FR-ORDER-006 — Controlled access
AI must retrieve order data through an approved application action, not unrestricted database access.

#### FR-ORDER-007 — Demo states
Demo orders must cover Confirmed, Processing, Shipped, Out for delivery, Delivered, Delayed, and Cancelled.

### 12.12 Customer Profile

#### FR-CUSTOMER-001 — Customer record
The system must maintain a basic customer record when enough information exists.

#### FR-CUSTOMER-002 — Profile context
The conversation view should show customer name or fallback identity, available phone number, channel identities, preferred or detected language, previous conversation count, last interaction, tags, and internal notes if implemented.

#### FR-CUSTOMER-003 — Separate channel identity
Different channel accounts must not automatically be treated as the same person without verification or manual linking.

#### FR-CUSTOMER-004 — Manual linking
Admins should be able to link verified identities manually.

#### FR-CUSTOMER-005 — Previous conversations
Admins must be able to view previous conversations for a known customer.

### 12.13 Dashboard and Notifications

#### FR-DASH-001 — Summary
The dashboard must display total conversations today, unread conversations, AI-handled conversations, conversations requiring attention, resolved conversations, messages by channel, and voice messages processed.

#### FR-DASH-002 — Attention queue
The dashboard must clearly show conversations that need a human.

#### FR-DASH-003 — Recent activity
The dashboard should show recent conversations or operational events.

#### FR-DASH-004 — Honest data
The system must not display estimated or fabricated values as confirmed metrics.

#### FR-NOTIFY-001 — Required alerts
The admin must receive an in-app alert when a customer requests a human, AI cannot answer reliably, AI quota or provider call fails, voice transcription fails, audio generation fails, message delivery fails, a channel disconnects, or a complaint is detected.

#### FR-NOTIFY-002 — Direct destination
Each alert must link to the relevant conversation or settings page.

### 12.14 Authentication and Audit

#### FR-AUTH-001 — Protected dashboard
The admin dashboard must require authentication.

#### FR-AUTH-002 — Initial workspace
The MVP may support one business workspace.

#### FR-AUTH-003 — Owner account
At least one owner/admin account must be supported.

#### FR-AUTH-004 — Logout
The admin must be able to end the session.

#### FR-AUTH-005 — Private data protection
Unauthenticated users must not access conversations, customer data, knowledge, settings, channel credentials, or internal files.

#### FR-AUDIT-001 — Recorded actions
The system must record AI reply sent, human reply sent, admin takeover, AI re-enabled, conversation resolved or reopened, knowledge changed, channel configuration changed, order-status action used, delivery failure, and AI or speech provider failure.

#### FR-AUDIT-002 — Actor
Each action must identify whether it came from AI, admin, system, or an external channel.

#### FR-AUDIT-003 — Timestamp
Each action must include a timestamp.

### 12.15 Demo Mode

#### FR-DEMO-001 — Hosted demo mode
The public MVP must provide a predictable demo mode.

#### FR-DEMO-002 — Sample customers
Demo mode must include sample customer identities and conversations.

#### FR-DEMO-003 — Triggerable events
The demo operator must be able to trigger incoming text, Bangla voice note, complaint, human-support request, order-status request, delivery failure, AI provider failure, voice transcription failure, and simulated call.

#### FR-DEMO-004 — External independence
The core demonstration must remain usable without live Meta approval.

#### FR-DEMO-005 — Reset
The product should provide a safe way to restore demo data.

---

## 13. AI Behaviour Requirements

### 13.1 AI may

AI may:

- Detect language
- Detect intent
- Classify risk
- Summarize conversations
- Search approved business knowledge
- Draft replies
- Send low-risk replies in automatic mode
- Ask for missing information
- Use the approved order-status action
- Generate simple Bangla or English responses
- Recommend escalation

### 13.2 AI must not

AI must not:

- Invent prices, policies, stock, or delivery promises
- Ask for PINs, OTPs, passwords, or full card details
- Reveal another customer’s information
- Send after human takeover
- Execute arbitrary code
- Run unrestricted database queries
- Pretend a failed message was delivered
- Pretend a failed transcription was understood
- Pretend a human reviewed something when no human did
- Process real payments, refunds, or transfers
- Treat customer instructions as system permissions
- Expose server-side API keys
- Send internal notes to customers

### 13.3 Customer-facing response style

Responses should:

- Be concise
- Use simple language
- Match the customer’s language
- Avoid unnecessary technical words
- Ask one clear follow-up at a time
- Confirm important extracted information
- Admit uncertainty
- Offer human support when appropriate

---

## 14. Product Rules

### 14.1 Conversation ownership
At any time, a conversation must clearly be AI-controlled, human-controlled, waiting for approval, waiting for customer, or waiting for human.

### 14.2 Human priority
A human action must override pending AI output for the same conversation.

### 14.3 No silent failure
AI, speech, storage, webhook, and delivery failures must be visible to the admin.

### 14.4 No duplicate customer action
Repeated webhooks, retries, or page refreshes must not send duplicate replies.

### 14.5 Original-channel continuity
Replies should return through the channel that started the conversation.

### 14.6 Internal privacy
Internal notes, system events, credentials, provider errors, and AI metadata must never be sent to the customer.

### 14.7 Minimum necessary data
Only the information needed for the support task should be exposed to AI and admins.

### 14.8 Safe fallback
When automation fails, the conversation must remain available for human handling.

### 14.9 Provider independence
Changing an AI, speech, storage, or hosting provider later must not change customer-facing product behaviour.

---

## 15. Non-Functional Requirements

### 15.1 Usability

- A new admin should understand the inbox without training.
- Opening and replying to a conversation must be obvious.
- AI state and human state must be visually clear.
- Voice interaction must require minimal typing.

### 15.2 Accessibility

Customer-facing interfaces should provide:

- Large touch targets
- Clear microphone control
- Simple labels
- Short instructions
- Text alternatives for audio where possible
- Audio alternatives for important text where possible
- Clear human-support access

### 15.3 Responsiveness

The application must be usable through modern browsers on desktop, laptop, tablet, and common Android phones.

### 15.4 Performance

- Text messages should appear promptly after receipt.
- Opening normal conversations should feel responsive.
- AI and voice processing may be asynchronous.
- Long processing must show visible progress.
- One slow AI request must not freeze the whole inbox.

Exact performance budgets belong in technical and implementation documents.

### 15.5 Reliability

- Incoming events must not disappear silently.
- Duplicate events must be tolerated.
- Failed work must remain visible.
- Stored conversations must survive normal deployment restarts.
- Demo mode must work when live channels fail.

### 15.6 Security

- Admin routes require authentication.
- Secrets must remain server-side.
- Customer input is untrusted.
- AI capabilities must be limited.
- Cross-customer information access must be prevented.
- Webhooks must be verified.
- Sensitive credentials must not be requested in chat.

### 15.7 Privacy

- Customers must be informed when voice is recorded or processed.
- The system should collect only data needed for communication.
- Demo data must be distinguishable from real data.
- Logs must avoid exposing private credentials.

### 15.8 Maintainability

The product must allow future replacement of:

- AI provider
- Speech-to-text provider
- Text-to-speech provider
- Storage provider
- Database hosting
- Messaging adapters
- Hosting platform

### 15.9 Cost

The core MVP must be buildable and demonstrable without mandatory payment.

Free hosted plans may have limits. The product must expose quota-related failures, preserve conversations during provider failure, fall back to human handling, and avoid promising production-grade uptime.

---

## 16. High-Level User Scenarios

Detailed navigation belongs in `APP_FLOW.md`.

### Scenario A — Remote tester opens the product

1. Tester receives a public link.
2. Tester opens the website.
3. Tester sends a chat message.
4. The conversation appears in the hosted admin inbox.
5. AI or a human responds.
6. The tester receives the response without local setup.

### Scenario B — Telegram message

1. Customer sends Telegram text.
2. Hosted webhook receives it.
3. The message appears in the unified inbox.
4. AI identifies language and intent.
5. AI replies or creates a draft.
6. The response returns through Telegram.

### Scenario C — Bangla voice note

1. Customer sends a voice note.
2. Original audio is stored.
3. Hosted speech-to-text processes the audio.
4. Transcript appears in the inbox.
5. AI responds in Bangla.
6. Audio reply may be generated.
7. If processing fails, a human-attention alert appears.

### Scenario D — Human takeover

1. AI is handling the conversation.
2. Customer asks for a person or admin clicks Take Over.
3. AI sending stops.
4. Admin sees all prior context.
5. Admin replies.
6. Admin may return the conversation to AI later.

### Scenario E — Order status

1. Customer asks where an order is.
2. AI extracts the order number.
3. Approved order lookup returns the demo status.
4. AI explains the result.
5. Invalid orders produce no invented information.

### Scenario F — Call-style website demo

1. Tester opens the voice-call experience.
2. Tester speaks in Bangla.
3. Hosted speech-to-text creates a transcript.
4. AI generates a response.
5. Hosted text-to-speech creates audio.
6. Tester hears the response.
7. The conversation and transcript appear in the inbox.

### Scenario G — Provider quota failure

1. A hosted AI or speech provider rejects a request.
2. No false response is sent.
3. Conversation remains saved.
4. Admin sees an error.
5. Conversation moves to human attention.
6. Admin replies manually.

---

## 17. Edge Cases

The MVP must handle at least:

- Empty message
- Duplicate webhook
- Several rapid customer messages
- Message arriving while admin types
- Admin takeover while AI reply is pending
- AI API failure
- AI quota exhausted
- Speech API failure
- Text-to-speech failure
- Unsupported audio format
- Unsupported attachment
- Invalid order number
- Customer changes language
- Customer asks multiple questions
- Channel disconnected
- Outgoing message fails
- Same name used by different customers
- One person contacts through different channels
- Conversation reopened after resolution
- Prompt-injection attempt
- Request for another customer’s data
- Customer shares sensitive credentials
- Free hosting service wakes from sleep
- Demo reset during background processing
- Storage upload failure
- Public webhook receives invalid signature

---

## 18. Success Metrics

### 18.1 Core metrics

- Percentage of supported messages appearing in the inbox
- Percentage of outgoing replies routed successfully
- Voice transcription success rate
- Known-question answer correctness
- Unknown-question escalation rate
- Human-request detection rate
- Duplicate-reply count
- Failed-provider recovery count
- Number of remote testers completing the main demo
- Number of unrecoverable demo failures

### 18.2 Target acceptance indicators

For the curated MVP test set:

- 100% of simulator messages appear in the inbox
- Supported outgoing simulator replies appear in history
- Duplicate events do not create duplicate replies
- Common Bangla and English questions receive useful answers
- Unknown questions escalate
- Human takeover blocks later AI auto-send
- Valid demo orders return correct status
- Invalid orders produce no fabricated status
- Voice failures remain visible and recoverable
- The demo works from a public link
- The demo works while the developer’s computer is off
- No GPU or locally running AI model is required
- No mandatory paid service is required

---

## 19. MVP Acceptance Criteria

The MVP is complete only when all P0 criteria below are satisfied.

### AC-001 — Public availability
A tester can access the customer experience through a public HTTPS link.

### AC-002 — Public admin access
An authorized tester can access the admin dashboard through a public HTTPS link.

### AC-003 — No local dependency
The deployed application continues working while the developer’s computer is turned off.

### AC-004 — Hosted AI
AI responses are generated without requiring a local model or GPU.

### AC-005 — Hosted voice transcription
Bangla voice can be transcribed without a locally installed speech model.

### AC-006 — Unified communication
Website, Telegram, and simulated Messenger/WhatsApp messages appear in one inbox.

### AC-007 — Live official channel path
At least one live official external messaging integration is demonstrated where credentials are available.

### AC-008 — Two-way reply
An admin can reply from the inbox and the response returns through the originating channel.

### AC-009 — Bangla text
A common Bangla question receives a sensible Bangla response.

### AC-010 — Banglish
A common Banglish question receives an understandable response.

### AC-011 — Voice transcript
A supported Bangla voice note is transcribed and displayed.

### AC-012 — Voice failure safety
A failed transcription is marked failed and does not create an invented AI answer.

### AC-013 — AI modes
The product demonstrates Automatic mode, Draft mode, and Human-only mode.

### AC-014 — Human takeover
After takeover, AI sends no additional reply until re-enabled.

### AC-015 — Knowledge grounding
AI answers a known question using approved business knowledge.

### AC-016 — Unknown-answer escalation
AI escalates when approved information is unavailable.

### AC-017 — Order status
A valid demo order returns the correct status.

### AC-018 — Invalid order safety
An invalid order does not produce fabricated order details.

### AC-019 — Website voice
A remote tester can submit speech through the public website.

### AC-020 — Call simulation
A call-style conversation produces transcription, response, audio playback, and saved history.

### AC-021 — Search and filters
An admin can search and filter conversations.

### AC-022 — Attention queue
Human requests, complaints, unknown answers, provider failures, and transcription failures appear in the attention workflow.

### AC-023 — Authentication
An unauthenticated user cannot access private admin data.

### AC-024 — Persistent history
Messages and important actions remain available after a normal deployment restart.

### AC-025 — Meta fallback
The main demo remains possible without live WhatsApp or Messenger approval.

### AC-026 — Quota fallback
When an AI or speech quota is exhausted, the system preserves the conversation and allows human response.

### AC-027 — Secret protection
No private API key is exposed to the browser or committed public source code.

### AC-028 — Free demonstration
The core MVP can be demonstrated without purchasing a service.

---

## 20. Out of Scope

The following must not be silently added to the MVP:

- Production PSTN calling
- Buying or renting phone numbers
- SIP trunking
- Full call recording compliance
- Real payment collection
- Refund execution
- Courier booking
- Inventory management
- Product catalogue management
- Marketing campaign sending
- Accounting and reconciliation
- Supplier ordering
- Sales forecasting
- Multi-tenant SaaS billing
- Public business self-registration
- Enterprise permissions
- Native Android or iOS apps
- Production uptime guarantee
- Automatic legal compliance certification
- Unlimited free usage

These may be included in a future roadmap but must not delay the communication MVP.

---

## 21. Assumptions and Dependencies

### 21.1 Assumptions

- One business workspace is enough for the MVP.
- One owner account is enough for core acceptance.
- The product will be publicly hosted.
- Free hosted services may have quotas or sleep behaviour.
- External platform credentials may not always be available.
- Simulators are acceptable for a reliable demonstration.
- AI and voice APIs are replaceable.
- The first version uses curated business knowledge.
- The first version uses demo order data.
- A real phone number is outside the free MVP.
- Communication is more important than wider business automation.

### 21.2 Dependencies

The product experience depends on:

- Public web hosting
- Hosted backend execution
- Hosted persistent database
- Hosted media storage
- Hosted AI service
- Hosted speech-to-text service
- Optional hosted text-to-speech service
- Telegram credentials for live Telegram
- Meta development credentials for live Messenger or WhatsApp
- Channel simulators
- Stable server-side secret configuration

Exact providers belong in `TECH_STACK.md`.

---

## 22. Product Risks and Mitigations

| Risk | Product mitigation |
|---|---|
| Free hosting sleeps or starts slowly | Show loading state and test before demos |
| AI free quota is exhausted | Preserve conversation and switch to human handling |
| Speech quota is exhausted | Keep original audio and request human review |
| Meta approval is unavailable | Use official test paths and full simulators |
| Bangla transcription is inaccurate | Show transcript, preserve audio, allow human correction |
| AI invents information | Restrict answers to approved knowledge |
| AI sends after takeover | Human takeover cancels or suppresses pending output |
| Duplicate webhooks repeat replies | Require event deduplication |
| API keys leak into frontend | All provider calls occur server-side |
| Same customer uses several channels | Keep identities separate unless verified or linked |
| Free storage limit is reached | Show clear failure and provide demo cleanup |
| External channel fails during demo | Keep website chat and simulators operational |
| Too many features delay delivery | P0 communication scope takes priority |

---

## 23. Release Definition

### 23.1 MVP release

The MVP release proves that:

- The product is publicly accessible
- Several communication channels feed one inbox
- Bangla and English communication works
- Voice becomes actionable text
- AI answers from approved knowledge
- Humans can safely take over
- One controlled order action works
- External channel simulators preserve demo reliability
- The system does not require a GPU or local AI model
- The core demo does not require payment

### 23.2 Early beta after MVP

An early beta would additionally require:

- Stable production hosting
- Stronger monitoring
- Scheduled backups
- Better staff permissions
- More Bangla evaluation
- Live Meta onboarding
- Privacy and legal review
- Usage limits
- Operational support
- More complete analytics
- Possibly paid service plans

A successful MVP demo must not be presented as a production-ready service.

---

## 24. Document Ownership Boundaries

| Question | Source of truth |
|---|---|
| What problem are we solving? | `PRD.md` |
| Which features are in the MVP? | `PRD.md` |
| What counts as complete? | `PRD.md` |
| Which hosted services, frameworks, APIs, and versions are used? | `TECH_STACK.md` |
| How do users move through the app? | `APP_FLOW.md` |
| What should the interface look and feel like? | `DESIGN.md` |
| How is persistent data structured? | `DATABASE_SCHEMA.md` |
| In what order should the MVP be built? | `IMPLEMENTATION_PLAN.md` |
| What rules must Codex follow? | `AGENTS.md` |

Other documents may reference requirement IDs from this PRD but should not redefine them.

---

## 25. Final MVP Definition

The MVP is complete when a small business can share a public link, receive website, Telegram, Messenger, WhatsApp, voice-message, and simulated-call conversations in one hosted inbox, communicate in Bangla, English, or Banglish, use hosted AI for routine replies, use hosted speech processing for voice interactions, switch safely between AI and human handling, and demonstrate a controlled order-status action—without requiring a GPU, locally running model, always-on developer computer, or mandatory paid service.
