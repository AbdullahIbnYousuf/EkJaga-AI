# Database Schema Specification

## 1. Document Control

| Field | Value |
|---|---|
| Product | EkJaga AI |
| Document | Database Schema Specification |
| File | `DATABASE_SCHEMA.md` |
| Version | 1.0 |
| Status | Approved MVP schema |
| Database | Supabase PostgreSQL |
| Primary audience | Codex, backend developers, database reviewers, testers |
| Product source | `PRD.md` |
| Flow source | `APP_FLOW.md` |
| Technical source | `TECH_STACK.md` |

---

## 2. Purpose

This document defines the persistent data model for the hosted MVP.

It is the source of truth for:

- PostgreSQL schemas, tables, and columns
- Enums and state values
- Primary and foreign keys
- Uniqueness rules
- Check constraints
- Indexes
- Row Level Security
- Realtime publication
- Storage buckets and file paths
- Webhook deduplication
- Durable background jobs
- AI runs, drafts, and tool calls
- Voice transcription and generated audio
- Audit history
- Demo data boundaries
- Data lifecycle rules

This document does not define:

- Product scope — `PRD.md`
- User journeys — `APP_FLOW.md`
- Visual design — `DESIGN.md`
- Technology selection — `TECH_STACK.md`
- Development order — `IMPLEMENTATION_PLAN.md`
- Agent instructions — `AGENTS.md`

The SQL migrations under `supabase/migrations/` become the executable implementation of this document. They must not contradict it.

---

## 3. Schema Principles

### 3.1 PostgreSQL is the source of truth

Redis, browser state, Realtime events, and external platforms are not authoritative.

The database is authoritative for:

- Conversations
- Messages
- Delivery state
- AI state
- Human takeover
- Knowledge
- Customer identity
- Orders used by the demo
- Job state
- Notifications
- Audit events

### 3.2 Every private record belongs to a business

Almost every product table contains:

```sql
business_id uuid not null
```

Even though the MVP initially supports one business, workspace ownership is included from the beginning so that:

- RLS is safe
- Test data is isolated
- Future multi-business migration is possible
- Cross-customer and cross-business leakage is prevented

### 3.3 External identities remain strings

Telegram, Meta, and other provider IDs are stored as `text`.

Do not assume:

- Numeric size
- UUID format
- Stable username
- Shared identity across channels

### 3.4 Raw external payloads are not business data

Webhook payloads may be stored only in a sanitized form.

Never persist:

- Authorization headers
- API keys
- Access tokens
- Full secrets
- Unnecessary personal data
- Audio bytes in JSON

### 3.5 State changes must be explicit

Important workflows use enums and timestamps rather than vague booleans.

Examples:

- Message status
- Conversation status
- Handling mode
- Processing-job status
- Transcription status
- Draft status

### 3.6 Human control has database representation

Human takeover cannot exist only in frontend state.

The conversation record must persist:

- Current handling mode
- Current owner
- Assigned user
- Attention state
- Relevant timestamps

### 3.7 External events and outgoing actions are idempotent

A repeated webhook or retry must not create:

- Duplicate messages
- Duplicate AI responses
- Duplicate channel sends
- Duplicate orders
- Duplicate notifications

### 3.8 Realtime is notification, not storage

Supabase Realtime informs clients that rows changed.

Clients must re-read authoritative rows when needed.

---

## 4. PostgreSQL Conventions

### 4.1 Schema

Application tables live in:

```sql
public
```

Supabase-managed authentication remains in:

```sql
auth
```

Supabase-managed storage remains in:

```sql
storage
```

### 4.2 Naming

Use:

- `snake_case`
- Plural table names
- Singular enum values
- `_id` suffix for foreign keys
- `_at` suffix for timestamps
- `_count` suffix for counters
- `_status` or `status` for workflow state

### 4.3 Primary keys

Use:

```sql
uuid primary key default gen_random_uuid()
```

Exceptions:

- Composite association tables
- Supabase `auth.users.id`
- Counters or sequence values where naturally required

### 4.4 Timestamps

Use:

```sql
timestamptz
```

Store timestamps in UTC.

Display them in the business timezone, initially `Asia/Dhaka`.

### 4.5 Money

Use:

```sql
numeric(12, 2)
```

Never use floating-point types for money.

### 4.6 JSON

Use `jsonb` only for:

- Provider metadata
- Sanitized webhook metadata
- Flexible tool arguments and results
- Small future-compatible configuration

Do not use JSONB as a replacement for core relational fields.

### 4.7 Text normalization

Searchable names and message content should remain in original Unicode.

Where needed, store a derived normalized value or use a database function for:

- Lowercasing Latin text
- Trimming whitespace
- Normalizing repeated spaces
- Preserving Bangla characters
- Avoiding destructive transliteration

---

## 5. Required Extensions

Enable:

```sql
create extension if not exists pgcrypto;
create extension if not exists pg_trgm;
create extension if not exists pg_cron;
create extension if not exists pg_net;
```

Optional later:

```sql
-- create extension if not exists vector;
```

`vector` is not required for the first MVP.

---

## 6. Enum Types

Create enums before dependent tables.

### 6.1 Member role

```sql
create type member_role as enum (
  'owner',
  'support'
);
```

### 6.2 Member status

```sql
create type member_status as enum (
  'active',
  'invited',
  'disabled'
);
```

### 6.3 Channel type

```sql
create type channel_type as enum (
  'website',
  'telegram',
  'whatsapp',
  'messenger',
  'call',
  'simulator'
);
```

`simulator` may represent a generic simulator. The simulated source channel should also be stored separately when needed.

### 6.4 Channel connection status

```sql
create type channel_connection_status as enum (
  'connected',
  'disconnected',
  'misconfigured',
  'error',
  'simulator'
);
```

### 6.5 Conversation status

```sql
create type conversation_status as enum (
  'new',
  'open',
  'waiting_for_customer',
  'waiting_for_human',
  'ai_handling',
  'resolved',
  'archived'
);
```

### 6.6 Handling mode

```sql
create type handling_mode as enum (
  'automatic',
  'draft',
  'human_only'
);
```

### 6.7 Conversation owner

```sql
create type conversation_owner as enum (
  'ai',
  'human',
  'waiting_for_approval',
  'waiting_for_human',
  'waiting_for_customer'
);
```

### 6.8 Conversation priority

```sql
create type conversation_priority as enum (
  'low',
  'normal',
  'high',
  'urgent'
);
```

### 6.9 Attention reason

```sql
create type attention_reason as enum (
  'human_requested',
  'unknown_answer',
  'complaint',
  'sensitive_content',
  'ai_failure',
  'stt_failure',
  'tts_failure',
  'delivery_failure',
  'channel_failure',
  'invalid_order',
  'manual_flag',
  'other'
);
```

### 6.10 Message direction

```sql
create type message_direction as enum (
  'inbound',
  'outbound',
  'internal'
);
```

### 6.11 Message sender type

```sql
create type message_sender_type as enum (
  'customer',
  'ai',
  'admin',
  'system'
);
```

### 6.12 Message type

```sql
create type message_type as enum (
  'text',
  'voice',
  'audio',
  'image',
  'document',
  'system_event',
  'internal_note'
);
```

### 6.13 Message status

```sql
create type message_status as enum (
  'received',
  'processing',
  'draft',
  'queued',
  'sending',
  'sent',
  'delivered',
  'failed',
  'cancelled'
);
```

### 6.14 Attachment kind

```sql
create type attachment_kind as enum (
  'voice',
  'audio',
  'image',
  'document',
  'generated_audio'
);
```

### 6.15 Media status

```sql
create type media_status as enum (
  'pending',
  'available',
  'failed',
  'deleted'
);
```

### 6.16 Processing status

```sql
create type processing_status as enum (
  'pending',
  'running',
  'succeeded',
  'failed',
  'cancelled'
);
```

### 6.17 AI decision

```sql
create type ai_decision as enum (
  'auto_send',
  'create_draft',
  'escalate',
  'no_action'
);
```

### 6.18 AI risk level

```sql
create type ai_risk_level as enum (
  'low',
  'medium',
  'high'
);
```

### 6.19 Draft status

```sql
create type draft_status as enum (
  'pending',
  'approved',
  'edited',
  'discarded',
  'sent',
  'cancelled'
);
```

### 6.20 Tool call status

```sql
create type tool_call_status as enum (
  'proposed',
  'validated',
  'running',
  'succeeded',
  'failed',
  'rejected'
);
```

### 6.21 Job type

```sql
create type processing_job_type as enum (
  'process_message',
  'transcribe_audio',
  'generate_reply',
  'synthesize_speech',
  'send_message',
  'retry_delivery',
  'update_summary',
  'simulator_event',
  'maintenance'
);
```

### 6.22 Job status

```sql
create type processing_job_status as enum (
  'pending',
  'running',
  'retry_scheduled',
  'succeeded',
  'failed',
  'cancelled',
  'dead'
);
```

### 6.23 Notification severity

```sql
create type notification_severity as enum (
  'info',
  'warning',
  'critical'
);
```

### 6.24 Audit actor type

```sql
create type audit_actor_type as enum (
  'admin',
  'ai',
  'system',
  'customer',
  'external_channel'
);
```

### 6.25 Order status

```sql
create type order_status as enum (
  'confirmed',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
  'delayed',
  'cancelled'
);
```

### 6.26 Simulator scenario

```sql
create type simulator_scenario as enum (
  'text_message',
  'voice_message',
  'complaint',
  'human_request',
  'order_status',
  'duplicate_event',
  'ai_failure',
  'stt_failure',
  'tts_failure',
  'delivery_failure',
  'channel_failure',
  'call'
);
```

---

## 7. Entity Relationship Overview

```text
auth.users
    │
    ├── profiles
    │
    └── business_members ─────────────── businesses
                                              │
          ┌───────────────────────────────────┼─────────────────────────────┐
          │                                   │                             │
 channel_connections                       customers                 knowledge_entries
          │                                   │
          │                           customer_identities
          │                                   │
          └────────────── conversations ──────┘
                                  │
                   ┌──────────────┼──────────────────┐
                   │              │                  │
               messages     conversation_reads  conversation_tags
                   │
          ┌────────┼───────────────┬──────────────────────┐
          │        │               │                      │
 attachments   ai_runs         ai_drafts          delivery_attempts
     │             │
 transcriptions  ai_tool_calls
     │             │
  tts_runs   ai_run_knowledge_entries

businesses
    ├── orders ─── order_events
    ├── notifications
    ├── processing_jobs
    ├── webhook_events
    ├── audit_events
    ├── simulator_events
    ├── tags
    └── website_sessions
```

---

# 8. Core Workspace Tables

## 8.1 `businesses`

Represents one business workspace.

```sql
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  timezone text not null default 'Asia/Dhaka',
  default_language text not null default 'bn',
  default_handling_mode handling_mode not null default 'draft',
  audio_reply_enabled boolean not null default true,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint businesses_name_not_blank
    check (char_length(trim(name)) > 0),

  constraint businesses_slug_format
    check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);
```

Indexes:

```sql
create unique index businesses_slug_unique_ci
  on public.businesses (lower(slug));
```

Notes:

- `default_handling_mode` applies to newly created conversations.
- `audio_reply_enabled` controls TTS at business level.
- API secrets do not belong in this table.

---

## 8.2 `profiles`

Application profile for a Supabase Auth user.

```sql
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint profiles_display_name_not_blank
    check (char_length(trim(display_name)) > 0)
);
```

---

## 8.3 `business_members`

Joins authenticated users to business workspaces.

```sql
create table public.business_members (
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role member_role not null default 'support',
  status member_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  primary key (business_id, user_id)
);
```

Indexes:

```sql
create index business_members_user_idx
  on public.business_members (user_id, status);
```

---

# 9. Channel Tables

## 9.1 `channel_connections`

Represents one configured channel connection for a business.

```sql
create table public.channel_connections (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  channel channel_type not null,
  display_name text not null,
  status channel_connection_status not null default 'disconnected',

  external_account_id text,
  external_page_id text,
  external_phone_number_id text,

  simulator_enabled boolean not null default false,

  safe_config jsonb not null default '{}'::jsonb,
  last_event_at timestamptz,
  last_tested_at timestamptz,
  last_success_at timestamptz,
  last_error_at timestamptz,
  last_error_code text,
  last_error_message text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint channel_connections_display_name_not_blank
    check (char_length(trim(display_name)) > 0),

  constraint channel_connections_safe_config_object
    check (jsonb_typeof(safe_config) = 'object')
);
```

Unique rule:

```sql
create unique index channel_connections_one_per_type
  on public.channel_connections (business_id, channel)
  where channel <> 'simulator';
```

Important:

- `safe_config` may contain non-secret values only.
- Tokens and secrets live in hosted environment secrets.
- Simulator connection may represent a generic simulator or separate seeded simulator entries.

Indexes:

```sql
create index channel_connections_business_status_idx
  on public.channel_connections (business_id, status);
```

---

## 9.2 `webhook_events`

Records external webhook receipt and deduplication.

```sql
create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,
  channel channel_type not null,

  external_event_id text not null,
  event_type text,
  signature_valid boolean not null default false,

  payload_hash text,
  sanitized_payload jsonb not null default '{}'::jsonb,

  status processing_status not null default 'pending',
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  error_code text,
  error_message text,

  constraint webhook_events_external_id_not_blank
    check (char_length(trim(external_event_id)) > 0),

  constraint webhook_events_payload_object
    check (jsonb_typeof(sanitized_payload) = 'object')
);
```

Deduplication:

```sql
create unique index webhook_events_dedupe_idx
  on public.webhook_events (
    channel,
    coalesce(channel_connection_id, '00000000-0000-0000-0000-000000000000'::uuid),
    external_event_id
  );
```

Indexes:

```sql
create index webhook_events_pending_idx
  on public.webhook_events (status, received_at)
  where status in ('pending', 'running', 'failed');

create index webhook_events_business_time_idx
  on public.webhook_events (business_id, received_at desc);
```

Retention:

- Sanitized webhook payloads may be deleted after a configurable period.
- Deduplication identifiers should remain long enough to cover provider retry windows.

---

# 10. Customer Identity Tables

## 10.1 `customers`

Represents a person known to one business.

```sql
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,

  display_name text not null,
  primary_phone text,
  primary_email text,
  preferred_language text,
  internal_summary text,

  is_demo boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,

  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint customers_display_name_not_blank
    check (char_length(trim(display_name)) > 0),

  constraint customers_metadata_object
    check (jsonb_typeof(metadata) = 'object')
);
```

Indexes:

```sql
create index customers_business_name_trgm_idx
  on public.customers using gin (display_name gin_trgm_ops);

create index customers_business_phone_idx
  on public.customers (business_id, primary_phone)
  where primary_phone is not null;

create index customers_business_recent_idx
  on public.customers (business_id, last_seen_at desc);
```

Do not make phone globally unique. Families, shared phones, formatting differences, and provider data can create collisions.

---

## 10.2 `customer_identities`

Maps a customer to one external channel identity.

```sql
create table public.customer_identities (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,

  channel channel_type not null,
  external_user_id text not null,
  external_username text,
  external_display_name text,
  phone_number text,
  avatar_url text,

  verified_at timestamptz,
  linked_by_user_id uuid references auth.users(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint customer_identities_external_user_id_not_blank
    check (char_length(trim(external_user_id)) > 0),

  constraint customer_identities_metadata_object
    check (jsonb_typeof(metadata) = 'object')
);
```

Uniqueness:

```sql
create unique index customer_identities_external_unique
  on public.customer_identities (
    business_id,
    channel,
    external_user_id
  );
```

Indexes:

```sql
create index customer_identities_customer_idx
  on public.customer_identities (customer_id);

create index customer_identities_phone_idx
  on public.customer_identities (business_id, phone_number)
  where phone_number is not null;
```

Rules:

- Two channel identities are not linked automatically merely because names match.
- Manual linking should set `linked_by_user_id` and optionally `verified_at`.
- Website visitor identity also uses this table.

---

## 10.3 `website_sessions`

Stores hashed public website visitor sessions.

```sql
create table public.website_sessions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_identity_id uuid not null references public.customer_identities(id) on delete cascade,

  token_hash text not null,
  expires_at timestamptz not null,
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz,

  created_at timestamptz not null default now()
);
```

Indexes:

```sql
create unique index website_sessions_token_hash_unique
  on public.website_sessions (token_hash);

create index website_sessions_active_idx
  on public.website_sessions (business_id, expires_at)
  where revoked_at is null;
```

Rules:

- Store only a strong hash of the browser token.
- The plaintext token exists only in the customer browser and request.
- Expired or revoked sessions cannot access conversation history.

---

# 11. Conversation Tables

## 11.1 `conversations`

Represents one support thread on one channel.

```sql
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete restrict,
  customer_identity_id uuid references public.customer_identities(id) on delete set null,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,

  channel channel_type not null,
  external_thread_id text,

  status conversation_status not null default 'new',
  handling_mode handling_mode not null default 'draft',
  owner_state conversation_owner not null default 'ai',
  priority conversation_priority not null default 'normal',

  assigned_user_id uuid references auth.users(id) on delete set null,

  detected_language text,
  latest_intent text,

  attention_required boolean not null default false,
  attention_reason attention_reason,
  attention_note text,

  last_message_preview text,
  last_message_at timestamptz,
  last_customer_message_at timestamptz,
  last_reply_at timestamptz,

  human_takeover_at timestamptz,
  resolved_at timestamptz,
  archived_at timestamptz,

  is_demo boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint conversations_attention_consistency
    check (
      (attention_required = false and attention_reason is null)
      or attention_required = true
    ),

  constraint conversations_resolved_timestamp
    check (
      status <> 'resolved'
      or resolved_at is not null
    ),

  constraint conversations_archived_timestamp
    check (
      status <> 'archived'
      or archived_at is not null
    )
);
```

Uniqueness:

```sql
create unique index conversations_external_thread_unique
  on public.conversations (
    business_id,
    channel,
    external_thread_id
  )
  where external_thread_id is not null;
```

Indexes:

```sql
create index conversations_inbox_idx
  on public.conversations (
    business_id,
    status,
    last_message_at desc nulls last
  );

create index conversations_attention_idx
  on public.conversations (
    business_id,
    priority desc,
    last_message_at desc
  )
  where attention_required = true;

create index conversations_customer_idx
  on public.conversations (customer_id, last_message_at desc);

create index conversations_channel_idx
  on public.conversations (business_id, channel, last_message_at desc);

create index conversations_assigned_user_idx
  on public.conversations (business_id, assigned_user_id, last_message_at desc)
  where assigned_user_id is not null;
```

Rules:

- One conversation belongs to one primary channel.
- Cross-channel customer history is shown through `customer_id`.
- `human_takeover_at` is set when AI auto-send is stopped by a human.
- `owner_state='human'` must block automatic message delivery.

---

## 11.2 `conversation_reads`

Tracks per-admin reading state.

```sql
create table public.conversation_reads (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  last_read_message_id uuid,
  last_read_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  primary key (conversation_id, user_id)
);
```

The foreign key from `last_read_message_id` to `messages` is added after `messages` exists:

```sql
alter table public.conversation_reads
  add constraint conversation_reads_last_message_fk
  foreign key (last_read_message_id)
  references public.messages(id)
  on delete set null;
```

Unread count is derived from messages newer than `last_read_at` or from a database function.

Do not store one global unread boolean on a conversation.

---

## 11.3 `conversation_summaries`

Stores a compact internal summary for long conversations.

```sql
create table public.conversation_summaries (
  conversation_id uuid primary key references public.conversations(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,

  summary text not null,
  last_included_message_id uuid references public.messages(id) on delete set null,
  generated_by text not null default 'ai',
  model text,
  generated_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint conversation_summaries_not_blank
    check (char_length(trim(summary)) > 0)
);
```

---

# 12. Message Tables

## 12.1 `messages`

Stores every customer-visible message, internal note, and system event.

```sql
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,

  channel channel_type not null,
  direction message_direction not null,
  sender_type message_sender_type not null,
  message_type message_type not null,

  sender_user_id uuid references auth.users(id) on delete set null,
  reply_to_message_id uuid references public.messages(id) on delete set null,

  external_message_id text,
  idempotency_key text,

  body text,
  language_code text,

  status message_status not null,
  customer_visible boolean not null default true,
  ai_generated boolean not null default false,

  provider_created_at timestamptz,
  queued_at timestamptz,
  sent_at timestamptz,
  delivered_at timestamptz,
  failed_at timestamptz,

  failure_code text,
  failure_message text,

  provider_metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint messages_provider_metadata_object
    check (jsonb_typeof(provider_metadata) = 'object'),

  constraint messages_internal_visibility
    check (
      message_type not in ('internal_note', 'system_event')
      or direction = 'internal'
    ),

  constraint messages_body_or_non_text
    check (
      body is not null
      or message_type in ('voice', 'audio', 'image', 'document')
    ),

  constraint messages_admin_sender
    check (
      sender_type <> 'admin'
      or sender_user_id is not null
    )
);
```

External inbound deduplication:

```sql
create unique index messages_external_unique
  on public.messages (
    business_id,
    channel,
    external_message_id
  )
  where external_message_id is not null;
```

Outbound idempotency:

```sql
create unique index messages_idempotency_unique
  on public.messages (business_id, idempotency_key)
  where idempotency_key is not null;
```

Indexes:

```sql
create index messages_conversation_timeline_idx
  on public.messages (conversation_id, created_at, id);

create index messages_business_recent_idx
  on public.messages (business_id, created_at desc);

create index messages_customer_idx
  on public.messages (customer_id, created_at desc)
  where customer_id is not null;

create index messages_status_idx
  on public.messages (business_id, status, created_at)
  where status in ('processing', 'queued', 'sending', 'failed');

create index messages_body_trgm_idx
  on public.messages using gin (body gin_trgm_ops)
  where body is not null;
```

Rules:

- An AI draft is not a sent message until approved and inserted as an outbound message.
- Internal notes have `customer_visible=false`.
- System events have `customer_visible=false`.
- A failed outbound message remains in history with `status='failed'`.
- Raw provider payloads do not belong in `body`.

---

## 12.2 `message_attachments`

Stores metadata for files in Supabase Storage.

```sql
create table public.message_attachments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,

  kind attachment_kind not null,
  status media_status not null default 'pending',

  storage_bucket text not null,
  storage_path text not null,

  original_filename text,
  mime_type text not null,
  size_bytes bigint not null,
  duration_ms integer,

  provider_media_id text,
  checksum_sha256 text,

  width_px integer,
  height_px integer,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint message_attachments_size_nonnegative
    check (size_bytes >= 0),

  constraint message_attachments_duration_nonnegative
    check (duration_ms is null or duration_ms >= 0),

  constraint message_attachments_storage_not_blank
    check (
      char_length(trim(storage_bucket)) > 0
      and char_length(trim(storage_path)) > 0
    )
);
```

Indexes:

```sql
create unique index message_attachments_storage_unique
  on public.message_attachments (storage_bucket, storage_path);

create index message_attachments_message_idx
  on public.message_attachments (message_id, created_at);
```

---

## 12.3 `voice_transcriptions`

Stores one or more transcription attempts for a voice/audio attachment.

```sql
create table public.voice_transcriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,
  attachment_id uuid not null references public.message_attachments(id) on delete cascade,

  provider text not null,
  model text not null,
  status processing_status not null default 'pending',

  transcript text,
  detected_language text,
  confidence numeric(5, 4),
  duration_ms integer,
  segments jsonb,

  corrected_transcript text,
  corrected_by_user_id uuid references auth.users(id) on delete set null,
  corrected_at timestamptz,

  error_code text,
  error_message text,

  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint voice_transcriptions_confidence_range
    check (confidence is null or (confidence >= 0 and confidence <= 1)),

  constraint voice_transcriptions_segments_array
    check (segments is null or jsonb_typeof(segments) = 'array'),

  constraint voice_transcriptions_correction_consistency
    check (
      corrected_transcript is null
      or corrected_by_user_id is not null
    )
);
```

Indexes:

```sql
create index voice_transcriptions_message_idx
  on public.voice_transcriptions (message_id, created_at desc);

create index voice_transcriptions_pending_idx
  on public.voice_transcriptions (status, created_at)
  where status in ('pending', 'running', 'failed');
```

Active-attempt rule:

```sql
create unique index voice_transcriptions_one_active_attempt
  on public.voice_transcriptions (attachment_id)
  where status in ('pending', 'running');
```

The effective transcript is:

```text
corrected_transcript if present
otherwise transcript
```

---

## 12.4 `tts_runs`

Tracks hosted text-to-speech generation.

```sql
create table public.tts_runs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,

  provider text not null,
  model text not null,
  voice_name text,
  language_code text not null,

  input_text text not null,
  status processing_status not null default 'pending',

  generated_attachment_id uuid references public.message_attachments(id) on delete set null,

  error_code text,
  error_message text,

  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint tts_runs_input_not_blank
    check (char_length(trim(input_text)) > 0)
);
```

Indexes:

```sql
create index tts_runs_message_idx
  on public.tts_runs (message_id, created_at desc);

create index tts_runs_active_idx
  on public.tts_runs (status, created_at)
  where status in ('pending', 'running');
```

---

# 13. AI Tables

## 13.1 `ai_runs`

Tracks each AI classification or reply operation.

```sql
create table public.ai_runs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  trigger_message_id uuid references public.messages(id) on delete set null,

  run_type text not null default 'conversation_reply',
  handling_mode handling_mode not null,

  provider text not null,
  model text not null,
  status processing_status not null default 'pending',

  detected_language text,
  detected_intent text,
  risk_level ai_risk_level,
  confidence numeric(5, 4),

  decision ai_decision,
  response_text text,
  requires_human boolean not null default false,
  escalation_reason attention_reason,

  structured_output jsonb,
  prompt_version text,

  input_token_count integer,
  output_token_count integer,
  latency_ms integer,

  error_code text,
  error_message text,

  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint ai_runs_confidence_range
    check (confidence is null or (confidence >= 0 and confidence <= 1)),

  constraint ai_runs_structured_output_object
    check (
      structured_output is null
      or jsonb_typeof(structured_output) = 'object'
    ),

  constraint ai_runs_token_counts_nonnegative
    check (
      (input_token_count is null or input_token_count >= 0)
      and (output_token_count is null or output_token_count >= 0)
    )
);
```

Indexes:

```sql
create index ai_runs_conversation_idx
  on public.ai_runs (conversation_id, created_at desc);

create index ai_runs_trigger_message_idx
  on public.ai_runs (trigger_message_id)
  where trigger_message_id is not null;

create index ai_runs_failed_idx
  on public.ai_runs (business_id, created_at desc)
  where status = 'failed';
```

Rules:

- Store structured final output, not hidden chain-of-thought.
- Do not store provider secrets.
- `response_text` is not customer-visible until sent or approved.
- A cancelled run must never auto-send later.

---

## 13.2 `ai_tool_calls`

Tracks proposed and executed tools.

```sql
create table public.ai_tool_calls (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  ai_run_id uuid not null references public.ai_runs(id) on delete cascade,

  tool_name text not null,
  status tool_call_status not null default 'proposed',

  arguments jsonb not null default '{}'::jsonb,
  validated_arguments jsonb,
  result jsonb,

  error_code text,
  error_message text,

  proposed_at timestamptz not null default now(),
  validated_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,

  constraint ai_tool_calls_name_not_blank
    check (char_length(trim(tool_name)) > 0),

  constraint ai_tool_calls_arguments_object
    check (jsonb_typeof(arguments) = 'object'),

  constraint ai_tool_calls_validated_arguments_object
    check (
      validated_arguments is null
      or jsonb_typeof(validated_arguments) = 'object'
    )
);
```

Indexes:

```sql
create index ai_tool_calls_run_idx
  on public.ai_tool_calls (ai_run_id, proposed_at);
```

For MVP, the only approved customer-data tool is:

```text
get_order_status
```

---

## 13.3 `ai_drafts`

Stores replies waiting for human approval.

```sql
create table public.ai_drafts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  ai_run_id uuid not null references public.ai_runs(id) on delete cascade,
  trigger_message_id uuid references public.messages(id) on delete set null,

  body text not null,
  language_code text,
  status draft_status not null default 'pending',

  original_body text,
  edited_by_user_id uuid references auth.users(id) on delete set null,
  approved_by_user_id uuid references auth.users(id) on delete set null,

  edited_at timestamptz,
  approved_at timestamptz,

  sent_message_id uuid references public.messages(id) on delete set null,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint ai_drafts_body_not_blank
    check (char_length(trim(body)) > 0)
);
```

Prevent more than one pending draft for one trigger:

```sql
create unique index ai_drafts_one_pending_per_trigger
  on public.ai_drafts (conversation_id, trigger_message_id)
  where status = 'pending' and trigger_message_id is not null;
```

Indexes:

```sql
create index ai_drafts_pending_idx
  on public.ai_drafts (business_id, created_at desc)
  where status = 'pending';
```

Rules:

- Approval changes draft state and creates an outbound message transactionally.
- Editing preserves `original_body`.
- Human takeover cancels pending drafts unless explicitly retained for internal reference.
- A draft must never be treated as sent merely because it exists.

---

## 13.4 `ai_run_knowledge_entries`

Records which approved knowledge entries were used.

```sql
create table public.ai_run_knowledge_entries (
  ai_run_id uuid not null references public.ai_runs(id) on delete cascade,
  knowledge_entry_id uuid not null references public.knowledge_entries(id) on delete restrict,

  rank integer not null,
  relevance_score numeric(7, 6),

  primary key (ai_run_id, knowledge_entry_id),

  constraint ai_run_knowledge_rank_positive
    check (rank > 0),

  constraint ai_run_knowledge_score_range
    check (
      relevance_score is null
      or (relevance_score >= 0 and relevance_score <= 1)
    )
);
```

The foreign key is added after `knowledge_entries` exists if migration ordering requires it.

---

# 14. Knowledge Tables

## 14.1 `knowledge_entries`

Stores business-approved facts and answers.

```sql
create table public.knowledge_entries (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,

  category text not null,
  title text not null,
  question text,
  content text not null,
  keywords text[] not null default '{}',

  language_code text not null default 'bn',
  priority integer not null default 100,
  is_active boolean not null default true,

  source_type text not null default 'manual',
  source_reference text,

  version integer not null default 1,

  created_by_user_id uuid references auth.users(id) on delete set null,
  updated_by_user_id uuid references auth.users(id) on delete set null,

  disabled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint knowledge_entries_category_not_blank
    check (char_length(trim(category)) > 0),

  constraint knowledge_entries_title_not_blank
    check (char_length(trim(title)) > 0),

  constraint knowledge_entries_content_not_blank
    check (char_length(trim(content)) > 0),

  constraint knowledge_entries_priority_range
    check (priority between 1 and 1000),

  constraint knowledge_entries_version_positive
    check (version > 0),

  constraint knowledge_entries_active_consistency
    check (
      is_active = true
      or disabled_at is not null
    )
);
```

Indexes:

```sql
create index knowledge_entries_active_category_idx
  on public.knowledge_entries (
    business_id,
    category,
    priority,
    updated_at desc
  )
  where is_active = true;

create index knowledge_entries_title_trgm_idx
  on public.knowledge_entries using gin (title gin_trgm_ops);

create index knowledge_entries_content_trgm_idx
  on public.knowledge_entries using gin (content gin_trgm_ops);

create index knowledge_entries_keywords_gin_idx
  on public.knowledge_entries using gin (keywords);
```

Rules:

- Disabled entries remain visible to admins but are excluded from AI retrieval.
- Changes increment `version`.
- The answer used by AI must be traceable through `ai_run_knowledge_entries`.
- Prices, policies, and promises must come from active approved entries or tools.

---

# 15. Order Demo Tables

## 15.1 `orders`

Stores hosted demo orders used by the approved tool.

```sql
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,

  order_number text not null,
  status order_status not null,

  total_amount numeric(12, 2),
  currency char(3) not null default 'BDT',

  courier_name text,
  tracking_code text,
  status_message text,

  placed_at timestamptz,
  expected_delivery_at timestamptz,
  delivered_at timestamptz,

  is_demo boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint orders_order_number_not_blank
    check (char_length(trim(order_number)) > 0),

  constraint orders_total_nonnegative
    check (total_amount is null or total_amount >= 0),

  constraint orders_metadata_object
    check (jsonb_typeof(metadata) = 'object')
);
```

Uniqueness:

```sql
create unique index orders_number_unique
  on public.orders (business_id, lower(order_number));
```

Indexes:

```sql
create index orders_customer_idx
  on public.orders (customer_id, created_at desc);

create index orders_status_idx
  on public.orders (business_id, status, updated_at desc);
```

---

## 15.2 `order_events`

Stores order status history.

```sql
create table public.order_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,

  status order_status not null,
  message text,
  source text not null default 'demo',
  occurred_at timestamptz not null,

  created_at timestamptz not null default now()
);
```

Indexes:

```sql
create index order_events_order_timeline_idx
  on public.order_events (order_id, occurred_at desc);
```

---

# 16. Delivery Tables

## 16.1 `delivery_attempts`

Tracks each outgoing channel request.

```sql
create table public.delivery_attempts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,

  attempt_number integer not null,
  status processing_status not null default 'pending',

  provider text not null,
  provider_message_id text,
  http_status integer,

  request_id text,
  response_metadata jsonb not null default '{}'::jsonb,

  error_code text,
  error_message text,

  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),

  constraint delivery_attempts_attempt_positive
    check (attempt_number > 0),

  constraint delivery_attempts_http_status_range
    check (http_status is null or http_status between 100 and 599),

  constraint delivery_attempts_response_object
    check (jsonb_typeof(response_metadata) = 'object')
);
```

Uniqueness:

```sql
create unique index delivery_attempts_message_attempt_unique
  on public.delivery_attempts (message_id, attempt_number);
```

Indexes:

```sql
create index delivery_attempts_failed_idx
  on public.delivery_attempts (business_id, created_at desc)
  where status = 'failed';
```

---

# 17. Durable Processing Tables

## 17.1 `processing_jobs`

Provides durable background processing without Redis or Celery.

```sql
create table public.processing_jobs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,

  job_type processing_job_type not null,
  status processing_job_status not null default 'pending',
  priority integer not null default 100,

  conversation_id uuid references public.conversations(id) on delete cascade,
  message_id uuid references public.messages(id) on delete cascade,

  dedupe_key text,
  payload jsonb not null default '{}'::jsonb,

  attempt_count integer not null default 0,
  max_attempts integer not null default 3,

  available_at timestamptz not null default now(),
  locked_at timestamptz,
  locked_by text,
  lock_expires_at timestamptz,

  started_at timestamptz,
  completed_at timestamptz,

  last_error_code text,
  last_error_message text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint processing_jobs_priority_range
    check (priority between 1 and 1000),

  constraint processing_jobs_attempts_valid
    check (
      attempt_count >= 0
      and max_attempts > 0
      and attempt_count <= max_attempts
    ),

  constraint processing_jobs_payload_object
    check (jsonb_typeof(payload) = 'object'),

  constraint processing_jobs_lock_consistency
    check (
      status <> 'running'
      or (
        locked_at is not null
        and locked_by is not null
        and lock_expires_at is not null
      )
    )
);
```

Deduplication:

```sql
create unique index processing_jobs_dedupe_unique
  on public.processing_jobs (business_id, dedupe_key)
  where dedupe_key is not null;
```

Claiming index:

```sql
create index processing_jobs_claim_idx
  on public.processing_jobs (
    priority,
    available_at,
    created_at
  )
  where status in ('pending', 'retry_scheduled');
```

Stalled jobs:

```sql
create index processing_jobs_stalled_idx
  on public.processing_jobs (lock_expires_at)
  where status = 'running';
```

Rules:

- Claim jobs with `FOR UPDATE SKIP LOCKED`.
- Increment `attempt_count` when an attempt starts.
- A dead job creates a notification and attention state where relevant.
- A cancelled job must not later run.
- Job payload must not contain provider secrets.

---

## 17.2 Recommended job-claim function

Conceptual SQL:

```sql
create or replace function public.claim_processing_jobs(
  p_worker_id text,
  p_limit integer default 10
)
returns setof public.processing_jobs
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  with candidates as (
    select id
    from public.processing_jobs
    where status in ('pending', 'retry_scheduled')
      and available_at <= now()
      and attempt_count < max_attempts
    order by priority asc, available_at asc, created_at asc
    for update skip locked
    limit greatest(1, least(p_limit, 50))
  )
  update public.processing_jobs j
  set
    status = 'running',
    locked_at = now(),
    locked_by = p_worker_id,
    lock_expires_at = now() + interval '2 minutes',
    started_at = coalesce(started_at, now()),
    attempt_count = attempt_count + 1,
    updated_at = now()
  from candidates
  where j.id = candidates.id
  returning j.*;
end;
$$;
```

This function must not be callable by anonymous users.

---

# 18. Notification and Audit Tables

## 18.1 `notifications`

Stores actionable admin alerts.

```sql
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,

  severity notification_severity not null default 'info',
  notification_type text not null,

  title text not null,
  body text,

  conversation_id uuid references public.conversations(id) on delete cascade,
  message_id uuid references public.messages(id) on delete set null,
  channel_connection_id uuid references public.channel_connections(id) on delete set null,
  processing_job_id uuid references public.processing_jobs(id) on delete set null,

  dedupe_key text,

  read_at timestamptz,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),

  constraint notifications_type_not_blank
    check (char_length(trim(notification_type)) > 0),

  constraint notifications_title_not_blank
    check (char_length(trim(title)) > 0)
);
```

Deduplication:

```sql
create unique index notifications_dedupe_unique
  on public.notifications (business_id, dedupe_key)
  where dedupe_key is not null and resolved_at is null;
```

Indexes:

```sql
create index notifications_unread_idx
  on public.notifications (business_id, severity desc, created_at desc)
  where read_at is null;

create index notifications_conversation_idx
  on public.notifications (conversation_id, created_at desc)
  where conversation_id is not null;
```

---

## 18.2 `audit_events`

Append-only activity history.

```sql
create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,

  actor_type audit_actor_type not null,
  actor_user_id uuid references auth.users(id) on delete set null,

  action text not null,
  entity_type text not null,
  entity_id uuid,

  conversation_id uuid references public.conversations(id) on delete set null,
  message_id uuid references public.messages(id) on delete set null,

  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),

  constraint audit_events_action_not_blank
    check (char_length(trim(action)) > 0),

  constraint audit_events_entity_type_not_blank
    check (char_length(trim(entity_type)) > 0),

  constraint audit_events_metadata_object
    check (jsonb_typeof(metadata) = 'object')
);
```

Indexes:

```sql
create index audit_events_business_time_idx
  on public.audit_events (business_id, created_at desc);

create index audit_events_conversation_idx
  on public.audit_events (conversation_id, created_at desc)
  where conversation_id is not null;

create index audit_events_entity_idx
  on public.audit_events (entity_type, entity_id, created_at desc);
```

Rules:

- Application users may read permitted events.
- Normal users may not update or delete audit rows.
- Service functions append events.
- Do not store secrets or hidden model reasoning.

---

# 19. Tags and Internal Organization

## 19.1 `tags`

```sql
create table public.tags (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,

  name text not null,
  color_token text,

  created_at timestamptz not null default now(),

  constraint tags_name_not_blank
    check (char_length(trim(name)) > 0)
);
```

Uniqueness:

```sql
create unique index tags_name_unique_ci
  on public.tags (business_id, lower(name));
```

---

## 19.2 `conversation_tags`

```sql
create table public.conversation_tags (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  added_by_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),

  primary key (conversation_id, tag_id)
);
```

---

# 20. Simulator Tables

## 20.1 `simulator_events`

Tracks admin-created simulated channel events.

```sql
create table public.simulator_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  created_by_user_id uuid not null references auth.users(id) on delete restrict,

  simulated_channel channel_type not null,
  scenario simulator_scenario not null,

  external_event_id text not null,
  input_payload jsonb not null default '{}'::jsonb,

  status processing_status not null default 'pending',

  resulting_conversation_id uuid references public.conversations(id) on delete set null,
  resulting_message_id uuid references public.messages(id) on delete set null,

  error_code text,
  error_message text,

  created_at timestamptz not null default now(),
  completed_at timestamptz,

  constraint simulator_events_payload_object
    check (jsonb_typeof(input_payload) = 'object')
);
```

Uniqueness:

```sql
create unique index simulator_events_external_unique
  on public.simulator_events (business_id, external_event_id);
```

Rules:

- Simulator-generated customers, conversations, and orders must have `is_demo=true`.
- Reset operations may delete demo rows only.
- Live records must never be removed by demo reset.

---

# 21. Rate Limiting

## 21.1 `rate_limit_buckets`

Provides simple database-backed limits for public chat and simulator endpoints.

```sql
create table public.rate_limit_buckets (
  id uuid primary key default gen_random_uuid(),

  bucket_key_hash text not null,
  action text not null,
  window_started_at timestamptz not null,
  request_count integer not null default 1,
  expires_at timestamptz not null,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint rate_limit_count_positive
    check (request_count >= 0)
);
```

Uniqueness:

```sql
create unique index rate_limit_bucket_unique
  on public.rate_limit_buckets (
    bucket_key_hash,
    action,
    window_started_at
  );
```

Cleanup index:

```sql
create index rate_limit_buckets_expiry_idx
  on public.rate_limit_buckets (expires_at);
```

Do not store raw IP addresses when a salted hash is sufficient.

---

# 22. Updated Timestamp Trigger

Use one trigger function:

```sql
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
```

Apply to tables with `updated_at`, including:

- businesses
- profiles
- business_members
- channel_connections
- customers
- customer_identities
- conversations
- conversation_reads
- conversation_summaries
- messages
- message_attachments
- voice_transcriptions
- tts_runs
- ai_runs
- ai_drafts
- knowledge_entries
- orders
- processing_jobs
- rate_limit_buckets

---

# 23. Message Timeline Trigger

After a message is inserted, update conversation and customer timestamps.

Conceptual behavior:

```text
Inbound customer message:
- conversation.last_message_at = message.created_at
- conversation.last_customer_message_at = message.created_at
- conversation.last_message_preview = safe preview
- customer.last_seen_at = message.created_at
- resolved conversation may reopen according to policy

Outbound customer-visible message:
- conversation.last_message_at = message.created_at
- conversation.last_reply_at = message.created_at
- conversation.last_message_preview = safe preview

Internal note/system event:
- does not replace customer-facing preview unless explicitly chosen
```

The trigger must not expose full sensitive message content in previews.

Preview should be truncated to a safe length, such as 160 characters.

---

# 24. Conversation Mode Safety

A database function should atomically perform human takeover.

Conceptual function:

```text
take_over_conversation(conversation_id, user_id)
```

It must:

1. Verify membership.
2. Set:
   - `handling_mode='human_only'`
   - `owner_state='human'`
   - `assigned_user_id=user_id`
   - `human_takeover_at=now()`
3. Cancel pending auto-send jobs for that conversation.
4. Cancel pending AI drafts if product policy requires.
5. Insert a system event message.
6. Insert an audit event.
7. Return updated conversation.

A matching function may return a conversation to AI:

```text
return_conversation_to_ai(conversation_id, target_mode)
```

It must never retroactively send an old suppressed AI response.

---

# 25. Draft Approval Transaction

Approving a draft must happen atomically.

The approval function must:

1. Lock the draft row.
2. Confirm `status='pending'`.
3. Confirm conversation is not in a conflicting state.
4. Create outbound message with:
   - final body
   - `status='queued'`
   - AI attribution
   - unique idempotency key
5. Update draft:
   - status
   - approver
   - approval time
   - sent message ID
6. Create delivery job.
7. Insert audit event.
8. Return message and draft.

If any step fails, none of the steps should commit.

---

# 26. Order Lookup Function

Expose a limited database function to Edge Functions, not directly to the AI model.

Conceptual signature:

```sql
get_order_status(
  p_business_id uuid,
  p_order_number text,
  p_customer_id uuid default null
)
```

Return only:

- Order number
- Status
- Safe status message
- Courier name
- Tracking code if allowed
- Expected delivery time if known

Do not return:

- Internal notes
- Other customers
- Payment credentials
- Full address
- Unrelated order metadata

---

# 27. Row Level Security

Enable RLS on every private application table.

```sql
alter table public.businesses enable row level security;
-- Repeat for all application tables.
```

## 27.1 Membership helper

Recommended helper:

```sql
create or replace function public.is_business_member(
  p_business_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.business_members bm
    where bm.business_id = p_business_id
      and bm.user_id = auth.uid()
      and bm.status = 'active'
  );
$$;
```

Owner helper:

```sql
create or replace function public.is_business_owner(
  p_business_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.business_members bm
    where bm.business_id = p_business_id
      and bm.user_id = auth.uid()
      and bm.status = 'active'
      and bm.role = 'owner'
  );
$$;
```

These functions must be protected from unsafe search paths.

---

## 27.2 General select policy

For business-owned tables:

```sql
create policy "<table>_member_select"
on public.<table>
for select
to authenticated
using (public.is_business_member(business_id));
```

Apply to:

- channel_connections
- customers
- customer_identities
- conversations
- messages
- message_attachments
- voice_transcriptions
- tts_runs
- ai_runs
- ai_tool_calls
- ai_drafts
- knowledge_entries
- orders
- order_events
- delivery_attempts
- notifications
- audit_events
- tags
- conversation_tags
- simulator_events
- processing_jobs where admin visibility is needed

---

## 27.3 Owner-only mutation policy

Owner-only examples:

- Channel connection configuration
- Business settings
- Knowledge deletion or disabling
- Demo reset
- Member management

Example:

```sql
create policy "channel_connections_owner_update"
on public.channel_connections
for update
to authenticated
using (public.is_business_owner(business_id))
with check (public.is_business_owner(business_id));
```

---

## 27.4 Admin conversation mutations

Authenticated active members may:

- Mark read
- Change status
- Assign conversation
- Take over
- Add internal note
- Approve draft
- Add tags

Sensitive mutations should occur through Edge Functions or security-definer functions rather than direct unrestricted updates.

---

## 27.5 Anonymous access

Anonymous users must have no direct access to private application tables.

Public website chat uses Edge Functions with:

- Visitor token validation
- Rate limiting
- Service-role database access
- Explicit response filtering

Do not create a broad anonymous `select` policy for conversations or messages.

---

## 27.6 Service role

Supabase service role may bypass RLS inside trusted Edge Functions.

Rules:

- Service role is never sent to the frontend.
- Edge Functions validate user or webhook identity before using it.
- Service role operations must still include `business_id` filters.
- RLS bypass is not authorization by itself.

---

# 28. Storage Schema and Policies

## 28.1 Buckets

Create private buckets:

```text
message-audio
message-attachments
generated-audio
demo-assets
```

`demo-assets` may be public only if it contains no user data.

All customer media buckets remain private.

---

## 28.2 Storage path format

Use:

```text
<business_id>/<conversation_id>/<message_id>/<attachment_id>.<extension>
```

Example:

```text
8c.../21.../95.../d4....webm
```

Rules:

- Never use customer name in path.
- Never use raw provider filename as path.
- Extension is derived from validated MIME type.
- Database metadata references bucket and path.

---

## 28.3 Admin read policy

Authenticated members may read storage objects whose first path segment is a business they belong to.

Use storage policies based on:

- `bucket_id`
- path segment
- `auth.uid()`
- membership helper

---

## 28.4 Upload policy

Preferred MVP flow:

- Public customer uploads through an Edge Function.
- Edge Function validates visitor session, size, MIME type, and destination.
- Edge Function stores object with service role.
- Browser receives no storage secret.

Admin-generated files may use signed upload or Edge Function upload.

---

## 28.5 Signed URLs

Audio playback uses short-lived signed URLs.

Recommended expiration:

```text
5–15 minutes
```

Do not persist signed URLs in the database because they expire.

---

# 29. Realtime Publication

Enable Realtime only for tables needed by the admin UI:

```text
conversations
messages
voice_transcriptions
ai_drafts
notifications
channel_connections
processing_jobs (optional admin status only)
```

Rules:

- RLS applies to Realtime subscriptions.
- Avoid broadcasting webhook payload tables.
- Avoid publishing audit logs unless the UI requires live activity.
- Frontend refreshes targeted queries after an event.

---

# 30. Search Strategy

## 30.1 Conversation search

Search over:

- Customer display name
- Primary phone
- External username
- Message body
- Order number

Use:

- `ILIKE`
- Trigram similarity
- Indexed filters
- Business scope

## 30.2 Knowledge search

Search active entries by:

1. Category
2. Detected intent
3. Exact keywords
4. Trigram match on title/question/content
5. Priority
6. Last update

Return a small number such as 3–5 entries.

## 30.3 Bangla considerations

Do not use English-only stemming as the sole search method.

Preserve Bangla text and use:

- Unicode-safe substring search
- Keywords
- Category
- Trigram similarity
- AI-detected intent

---

# 31. Data Lifecycle

## 31.1 Incoming text message

```text
webhook_events
    ↓
customers / customer_identities
    ↓
conversations
    ↓
messages
    ↓
processing_jobs
    ↓
ai_runs
    ↓
ai_drafts or outbound messages
    ↓
delivery_attempts
    ↓
audit_events
```

## 31.2 Incoming voice message

```text
webhook event
    ↓
message
    ↓
message_attachment
    ↓
transcription job
    ↓
voice_transcription
    ↓
AI processing
    ↓
reply
```

## 31.3 Audio response

```text
approved reply text
    ↓
tts_run
    ↓
generated audio attachment
    ↓
outbound delivery
```

## 31.4 Human takeover

```text
conversation state update
    ↓
pending job cancellation
    ↓
system event message
    ↓
audit event
    ↓
admin reply
```

---

# 32. Demo Reset Rules

Demo reset may delete or restore only rows marked as demo.

Recommended approach:

- Seed one demo business or use one business with demo rows.
- Mark demo customers, conversations, orders, and simulator-generated rows.
- Delete in dependency-safe order.
- Reinsert deterministic fixtures.

Never delete:

- Auth users
- Live channel connections
- Non-demo customers
- Live conversations
- Real knowledge entries unless specifically seeded as demo

Reset must run inside a controlled admin-only Edge Function.

---

# 33. Seed Data

The initial seed should include:

## 33.1 Business

```text
Name: EkJaga Demo Store
Timezone: Asia/Dhaka
Default language: bn
Default handling mode: draft
Demo: true
```

## 33.2 Channel connections

- Website — connected
- Telegram — disconnected or connected according to environment
- WhatsApp — simulator
- Messenger — simulator
- Call — simulator

## 33.3 Knowledge entries

At minimum:

- Opening hours
- Business address
- Delivery charge
- Delivery areas
- Payment methods
- Return policy
- Product availability policy
- Human support availability

Include Bangla and English examples.

## 33.4 Demo customers

At least:

- Bangla text-first customer
- Banglish customer
- Voice-first customer
- Complaint scenario customer
- Returning customer

## 33.5 Demo orders

Use predictable numbers:

```text
ORD-1001 — confirmed
ORD-1002 — processing
ORD-1003 — shipped
ORD-1004 — out_for_delivery
ORD-1005 — delivered
ORD-1006 — delayed
ORD-1007 — cancelled
```

## 33.6 Tags

- New customer
- Returning customer
- Complaint
- Important
- Order enquiry

---

# 34. Retention and Deletion

MVP retention is configurable but should follow these principles:

### Keep

- Conversations and messages needed for demo
- Audit events
- Active knowledge
- Order fixtures
- Recent provider failures

### Periodically remove

- Expired website sessions
- Expired rate-limit buckets
- Old sanitized webhook payloads
- Orphaned failed uploads
- Old simulator runs
- Expired generated audio where appropriate

### Customer deletion

A future privacy workflow should:

1. Verify request.
2. Remove or anonymize personal identifiers.
3. Preserve necessary audit integrity.
4. Delete private media.
5. Avoid breaking unrelated business records.

Do not implement destructive customer deletion as an unprotected direct table action.

---

# 35. Migration Order

Recommended migration sequence:

1. Extensions
2. Enums
3. Timestamp function
4. Businesses and profiles
5. Memberships
6. Channel connections
7. Customers and identities
8. Website sessions
9. Conversations
10. Messages
11. Conversation reads and summaries
12. Attachments and speech tables
13. Knowledge entries
14. AI tables
15. Orders and order events
16. Processing jobs
17. Delivery attempts
18. Notifications and audit
19. Tags
20. Simulator and rate-limit tables
21. Foreign keys requiring later tables
22. Indexes
23. Triggers
24. Security-definer functions
25. RLS policies
26. Realtime publication
27. Storage buckets and policies
28. Cron jobs
29. Seed data

Every migration should be reversible where practical.

---

# 36. Database Test Requirements

Tests must verify:

### Integrity

- Cross-business foreign keys cannot be misused through application functions.
- Duplicate external message IDs are rejected.
- Duplicate webhook IDs are rejected.
- Duplicate outbound idempotency keys are rejected.
- Invalid status combinations fail.
- Negative sizes and amounts fail.

### RLS

- Anonymous user cannot read private tables.
- Member can read only own business.
- Support user cannot change owner-only settings.
- Owner can configure own business.
- User from another business cannot subscribe to Realtime rows.

### Workflow

- Human takeover cancels pending auto-send.
- Draft approval creates exactly one outbound message.
- Duplicate approval does not send twice.
- Job claiming cannot give one job to two workers.
- Expired job lock can be recovered.
- Dead job creates attention state.
- Failed transcription does not create AI reply.
- Invalid order lookup returns no fabricated result.

### Storage

- Customer media is private.
- Signed URL expires.
- Member cannot access another business path.
- Public user cannot list bucket contents.

---

# 37. Schema Anti-Patterns

Do not:

- Store channel tokens in database rows
- Store API keys in `safe_config`
- Give anonymous users direct conversation-table access
- Use one generic JSON table for all product data
- Store audio bytes in PostgreSQL
- Use customer names as unique identifiers
- Use provider usernames as permanent identity
- Treat Realtime as durable storage
- Put sent messages only in external platforms
- Delete failed messages from history
- Store hidden chain-of-thought
- Use model-generated SQL
- Give AI direct service-role access
- Use global uniqueness for external IDs without channel/business scope
- Store one shared unread boolean for all admins
- Mark a draft as sent without a delivery message
- Retry an outbound message without idempotency
- Let demo reset delete live data
- Expose storage buckets publicly for convenience

---

# 38. Schema Definition of Done

The database implementation is complete when:

1. All required enums exist.
2. Every private record is business-scoped.
3. Auth users connect through profiles and memberships.
4. Channel identities are separate from customers.
5. Conversations persist AI/human ownership.
6. Messages support text, voice, internal notes, and system events.
7. Attachments use private Storage metadata.
8. Transcription and TTS attempts are traceable.
9. AI runs, drafts, knowledge sources, and tool calls are traceable.
10. Webhook and message deduplication are enforced by indexes.
11. Outbound messages use idempotency keys.
12. Durable jobs support retry and locking.
13. Delivery attempts are preserved.
14. Notifications and audit events exist.
15. Demo records can be reset safely.
16. RLS blocks anonymous and cross-business access.
17. Storage policies protect private media.
18. Realtime publishes only required tables.
19. Order lookup returns limited safe information.
20. Database tests prove the critical constraints.

---

## 39. Final Schema Definition

The EkJaga AI database is organized around a business-scoped conversation model.

External channel events are verified and deduplicated, customer identities remain channel-specific, conversations persist AI and human ownership, messages retain complete delivery history, voice files are linked to transcription records, AI actions remain traceable through runs and tool calls, and all long-running work is represented by durable jobs.

Supabase Row Level Security protects private business data, private Storage buckets protect audio and attachments, and deterministic demo records make the hosted MVP safe to test and reset.
