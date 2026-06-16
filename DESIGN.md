# Design System and Interface Specification

## 1. Document Control

| Field | Value |
|---|---|
| Product | EkJaga AI |
| Document | Design System and Interface Specification |
| File | `DESIGN.md` |
| Version | 1.0 |
| Status | Approved MVP design direction |
| Primary audience | Product owner, designers, Codex, frontend developers, testers |
| Product requirements source | `PRD.md` |
| Flow source | `APP_FLOW.md` |
| Technical source | `TECH_STACK.md` |

---

## 2. Purpose

This document defines **how EkJaga AI should look, feel, and behave visually**.

It is the source of truth for:

- Visual identity
- Neumorphic depth system
- Color system
- Typography
- Spacing
- Layout
- Component appearance
- Interaction states
- Motion
- Responsive behavior
- Accessibility
- Screen-level design direction
- Voice experience
- Inbox readability
- Channel and AI state visualization
- Empty, loading, success, warning, and error states

This document does not define:

- Product scope — see `PRD.md`
- Application routes and user journeys — see `APP_FLOW.md`
- Technologies and providers — see `TECH_STACK.md`
- Database structure — see `DATABASE_SCHEMA.md`
- Build order — see `IMPLEMENTATION_PLAN.md`
- Coding-agent rules — see `AGENTS.md`

---

## 3. Design Direction

### 3.1 Core idea

EkJaga AI uses a **functional neumorphism** design system.

The interface should feel:

- Soft
- Calm
- Tactile
- Modern
- Friendly
- Physically grounded
- Distinctive
- Easy to understand

The visual language is based on one cool-grey material surface. Components appear to be:

- Raised from the surface
- Pressed into the surface
- Carved into the surface
- Molded from the same material

The app must not look like a generic AI dashboard.

### 3.2 Functional neumorphism

The product must not use heavy neumorphism everywhere.

Use full neumorphic depth for:

- Dashboard cards
- Voice interface
- Primary action buttons
- Channel connection cards
- AI mode controls
- Empty states
- Main simulator controls
- Login panel
- Landing page feature blocks

Use restrained neumorphism for:

- Unified inbox
- Conversation list
- Message history
- Filters
- Search
- Notifications
- Knowledge entries
- Data-heavy panels

The rule is:

> The app should feel neumorphic at first glance, but remain easy to scan after hours of use.

### 3.3 Design personality

EkJaga AI should feel like:

- A calm communication control room
- A polished business tool
- A tactile voice-first assistant
- A helpful system for ordinary people
- A modern product built for Bangla communication

It should not feel like:

- A gaming interface
- A cryptocurrency dashboard
- A dark cyberpunk control panel
- A toy chatbot
- A standard shadcn template
- A flat enterprise CRM
- A design made only for decoration

---

## 4. Visual Principles

### 4.1 One material, several depths

Most surfaces use the same base color.

Visual hierarchy comes from:

- Light
- Shadow
- Scale
- Spacing
- Typography
- Controlled accent color
- Inset and raised states

### 4.2 Depth communicates function

Use depth intentionally:

- Raised = available action or container
- Inset = input, selected state, active well, or embedded content
- Flat = reading-heavy content
- Deep inset = voice, search, active control, or focused tool
- Strong raised = major call to action

### 4.3 Color communicates meaning

The main surface remains monochromatic, but operational states use controlled semantic color.

Color should help answer:

- Which channel is this?
- Is AI or a human handling this?
- Is this a warning?
- Is delivery successful?
- Does this conversation need attention?

### 4.4 Reading comes before decoration

The inbox and message history must remain readable.

Do not place heavy shadows around:

- Every message bubble
- Every conversation row
- Every text block
- Every notification
- Every table cell

### 4.5 Voice is the signature experience

The most expressive design should appear in:

- Microphone control
- Listening state
- Processing state
- Speaking state
- Voice transcript
- Call simulator

---

## 5. Design Tokens

All tokens must be centralized in CSS variables and mapped into Tailwind utilities.

### 5.1 Base colors

```css
:root {
  --surface: #E0E5EC;
  --surface-soft: #E6EAF0;
  --surface-deep: #D8DEE7;
  --surface-raised: #E4E9F0;

  --text-primary: #3D4852;
  --text-secondary: #5F6B78;
  --text-muted: #6B7280;
  --text-disabled: #8B95A5;
  --text-on-accent: #FFFFFF;

  --accent: #6C63FF;
  --accent-hover: #7B73FF;
  --accent-soft: #D9D7FF;
  --accent-deep: #554CD8;

  --success: #2F9E91;
  --success-soft: #CFE9E5;

  --warning: #C9891A;
  --warning-soft: #F3E2B8;

  --danger: #C85555;
  --danger-soft: #F2D4D4;

  --info: #3E86C8;
  --info-soft: #D5E7F6;
}
```

### 5.2 Channel colors

These colors are accents only. They must not dominate large surfaces.

```css
:root {
  --channel-website: #6C63FF;
  --channel-telegram: #2AABEE;
  --channel-whatsapp: #25A366;
  --channel-messenger: #168AFF;
  --channel-call: #D97706;
  --channel-simulator: #7C6F9F;
}
```

Use channel colors for:

- Small icon wells
- Status dots
- Tiny badges
- Active filter markers
- Channel legend
- Selected conversation side marker

Do not use large full-color cards for each channel.

### 5.3 Role colors

```css
:root {
  --role-ai: #6C63FF;
  --role-human: #3D4852;
  --role-customer: #5F6B78;
  --role-system: #8B95A5;
}
```

### 5.4 Shadows

#### Raised large

```css
--shadow-raised-lg:
  12px 12px 24px rgba(163, 177, 198, 0.68),
  -12px -12px 24px rgba(255, 255, 255, 0.62);
```

Use for:

- Main panels
- Login card
- Voice card
- Dashboard hero card

#### Raised standard

```css
--shadow-raised:
  9px 9px 16px rgba(163, 177, 198, 0.60),
  -9px -9px 16px rgba(255, 255, 255, 0.55);
```

Use for:

- Dashboard cards
- Sidebar
- Channel cards
- Primary controls

#### Raised small

```css
--shadow-raised-sm:
  5px 5px 10px rgba(163, 177, 198, 0.55),
  -5px -5px 10px rgba(255, 255, 255, 0.52);
```

Use for:

- Small buttons
- Pills
- Conversation list cards
- Icon buttons

#### Raised hover

```css
--shadow-raised-hover:
  12px 12px 20px rgba(163, 177, 198, 0.72),
  -12px -12px 20px rgba(255, 255, 255, 0.65);
```

#### Inset standard

```css
--shadow-inset:
  inset 6px 6px 10px rgba(163, 177, 198, 0.60),
  inset -6px -6px 10px rgba(255, 255, 255, 0.55);
```

Use for:

- Inputs
- Search
- Selected tabs
- Active filter wells

#### Inset deep

```css
--shadow-inset-deep:
  inset 10px 10px 20px rgba(163, 177, 198, 0.70),
  inset -10px -10px 20px rgba(255, 255, 255, 0.62);
```

Use for:

- Microphone well
- Voice visualizer
- Active AI mode
- Large recording area

#### Inset small

```css
--shadow-inset-sm:
  inset 3px 3px 6px rgba(163, 177, 198, 0.55),
  inset -3px -3px 6px rgba(255, 255, 255, 0.52);
```

Use for:

- Progress tracks
- Small selected pills
- Toggle tracks
- Tiny status wells

#### Focus ring

```css
--focus-ring:
  0 0 0 2px var(--surface),
  0 0 0 4px var(--accent);
```

### 5.5 Radius

```css
:root {
  --radius-xs: 8px;
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-2xl: 40px;
  --radius-pill: 9999px;
}
```

Usage:

- Main containers: 32px
- Dashboard feature cards: 28–32px
- Inbox panels: 24px
- Inputs and buttons: 16px
- Message bubbles: 16–20px
- Badges: pill
- Mobile cards: 20–24px

### 5.6 Spacing

Use a 4px scale.

```text
4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128
```

Guidelines:

- Main desktop page padding: 32px
- Main mobile page padding: 16px
- Card padding: 20–32px
- Hero padding: 64–96px
- Inbox column gaps: 16px
- Dashboard grid gap: 24px
- Message gap: 8–12px
- Form field gap: 16px

### 5.7 Typography

#### Font families

```css
--font-display: "Plus Jakarta Sans", system-ui, sans-serif;
--font-body: "DM Sans", system-ui, sans-serif;
--font-bangla: "Noto Sans Bengali", "Hind Siliguri", sans-serif;
```

Use `font-display` for:

- Hero headings
- Dashboard titles
- Major metric values
- Section titles

Use `font-body` for:

- UI
- Buttons
- Labels
- Inputs
- English content

Use Bangla fallback automatically for Bangla script.

#### Font loading

Use `display=swap`.

Do not block page rendering for fonts.

#### Type scale

```text
Display XL: 64px / 1.05 / 800
Display L: 48px / 1.1 / 800
H1: 36px / 1.15 / 700
H2: 28px / 1.2 / 700
H3: 22px / 1.25 / 700
Body L: 18px / 1.6 / 400
Body: 16px / 1.55 / 400
Body S: 14px / 1.5 / 400
Label: 13px / 1.3 / 600
Caption: 12px / 1.4 / 500
```

Mobile:

- Display XL becomes 44px
- Display L becomes 36px
- H1 becomes 30px
- H2 becomes 24px

---

## 6. Depth Hierarchy

The interface uses five depth levels.

### Depth 0 — Base surface

Use for:

- Page background
- Message history area
- Reading-heavy sections
- Long text content

No shadow.

### Depth 1 — Soft separation

Use for:

- Conversation rows
- Notification rows
- Knowledge list rows
- Secondary content blocks

Very subtle raised or tone separation.

### Depth 2 — Standard raised

Use for:

- Sidebar
- Dashboard cards
- Channel cards
- Action bars
- Settings sections

### Depth 3 — Strong raised

Use for:

- Hero voice control
- Main CTA
- Modal
- Login card
- Critical attention panel

### Depth -1 — Inset

Use for:

- Inputs
- Search
- Active tab
- Selected filter
- Composer
- Audio timeline

### Depth -2 — Deep inset

Use for:

- Microphone well
- Active voice state
- Central voice orb
- Large selected AI mode
- High-focus recording state

---

## 7. Layout System

### 7.1 Global page shell

Desktop:

```text
┌──────────────────────────────────────────────────────────────┐
│ Top utility bar / page title                                │
├───────────────┬──────────────────────────────────────────────┤
│ Sidebar       │ Main content                                 │
│ 248px         │ Fluid                                        │
└───────────────┴──────────────────────────────────────────────┘
```

The sidebar should appear raised from the base surface.

The main content should feel open and less boxed.

### 7.2 Admin maximum width

Use:

```text
max-width: 1600px
```

The inbox may use the full width.

Marketing and setup pages may use:

```text
max-width: 1280px
```

### 7.3 Sidebar

Desktop width:

```text
240–264px
```

Contains:

- Logo
- Dashboard
- Inbox
- Knowledge
- Channels
- Simulator
- Notifications
- Settings
- User profile
- Sign out

Active item:

- Inset or pressed
- Violet left marker
- Stronger text
- Icon accent
- Visible keyboard focus

Do not rely on shadow alone.

### 7.4 Mobile navigation

Below 768px:

- Sidebar becomes a slide-in drawer
- Top bar contains logo, page title, and menu button
- Conversation list and conversation view are separate screens
- Customer details use a bottom sheet
- Main actions remain reachable by thumb

---

## 8. Landing Page

The landing page should communicate:

1. All conversations in one place
2. Bangla voice support
3. AI and human collaboration
4. Public demo access

### 8.1 Hero layout

Desktop:

```text
Text content                      Voice/inbox visual
------------------------------    ------------------------------
Headline                          Nested neumorphic voice orb
Supporting text                   Channel bubbles
Primary CTA                       Live transcript preview
Secondary CTA                     AI/human handoff indicator
```

### 8.2 Hero style

Use:

- Large display heading
- One violet accent phrase
- Soft raised CTA
- Secondary inset link/button
- Abstract concentric depth circles
- No stock photos
- No generic robot illustration

### 8.3 Landing page sections

- Problem
- Unified inbox
- Bangla voice
- AI modes
- Human takeover
- Channel support
- Demo CTA

Each section should alternate between:

- Raised feature panel
- Open content layout
- Inset visual demonstration

---

## 9. Login Screen

The login screen should feel welcoming and calm.

### 9.1 Layout

Desktop:

```text
Brand statement / product visual | Login card
```

Mobile:

```text
Logo
Short statement
Login card
```

### 9.2 Login card

Use:

- Raised large panel
- 32px radius
- Inset fields
- Strong violet primary button
- Clear error messaging
- No decorative motion behind form fields
- No excessive text

---

## 10. Dashboard Design

### 10.1 Dashboard purpose

The dashboard answers:

- What happened?
- What needs attention?
- What is AI handling?
- What failed?
- Which channel is active?

### 10.2 Top summary

Use a raised hero panel:

```text
Good morning
Here is what needs your attention today
[Needs attention count] [Open inbox]
```

### 10.3 Metric cards

Cards:

- Conversations today
- Unread
- AI handled
- Needs attention
- Resolved
- Voice processed

Each metric card includes:

- Inset icon well
- Large value
- Short label
- Optional tiny trend
- Semantic accent dot

Do not use colorful full-card backgrounds.

### 10.4 Attention card

The attention card may use:

- Slight warning tint
- Stronger shadow
- Warning icon well
- Direct CTA to inbox

### 10.5 Recent activity

Use a calmer, flatter list inside a raised container.

Rows should not each have large shadows.

---

## 11. Unified Inbox Design

The inbox is the most information-dense screen and must use restrained neumorphism.

### 11.1 Desktop structure

```text
┌────────────┬──────────────────────┬──────────────────────────┐
│ Navigation │ Conversation list    │ Conversation             │
│ 248px      │ 340–400px            │ Flexible                 │
└────────────┴──────────────────────┴──────────────────────────┘
```

Optional customer details panel:

```text
┌────────────┬──────────────────┬────────────────────┬──────────┐
│ Navigation │ Conversation list│ Conversation       │ Customer │
└────────────┴──────────────────┴────────────────────┴──────────┘
```

### 11.2 Conversation-list panel

Use:

- Raised container
- 24px radius
- Inset search field
- Compact filter row
- Shallow conversation rows
- Sticky search/filter area
- Clear selected state

### 11.3 Conversation row

Each row includes:

- Avatar or initial
- Channel indicator
- Customer name
- Message preview
- Time
- Unread dot/count
- AI/human indicator
- Attention marker when needed

Default row:

- Soft surface
- Minimal shadow
- 16px radius

Hover:

- Slight lift
- Subtle stronger shadow

Selected:

- Shallow inset
- Violet 3px side marker
- Stronger customer name
- Visible channel icon
- No dramatic animation

Unread:

- Semibold name
- Stronger preview
- Small violet dot

### 11.4 Search and filter

Search field:

- Inset standard
- Search icon
- Clear button
- Visible focus ring

Filter chips:

- Raised small when inactive
- Inset small when active
- Text plus optional icon
- Minimum 40px height

### 11.5 Conversation panel

Use mostly flat base surface for message readability.

Header:

- Raised shallow toolbar
- Customer name
- Channel badge
- Conversation status
- AI mode selector
- Take Over button
- Customer details button

Message history:

- No container shadow around every message
- Comfortable vertical rhythm
- Date separators
- System events centered and muted
- Transcript block integrated with audio message

Composer:

- Inset container
- Textarea
- Attachment button
- Microphone button
- Send button
- Draft/AI state indicator

---

## 12. Message Bubble Design

### 12.1 Customer message

Use:

- Surface-deep or slightly darker cool grey
- Subtle inset edge or tone separation
- Left alignment
- 16–20px radius
- Readable contrast
- No large drop shadow

### 12.2 AI message

Use:

- Very light violet tint
- Small AI icon
- Thin violet accent marker
- Right or assistant-side alignment based on final layout
- “AI” label visible internally to admin
- No glowing gradient

### 12.3 Human-admin message

Use:

- Soft raised surface
- Small human indicator
- Clear “You” or staff name
- Slightly stronger contrast than AI message

### 12.4 Internal note

Use:

- Muted inset panel
- Note icon
- “Internal note” label
- Never visually confused with customer-facing content

### 12.5 System event

Examples:

- AI mode changed
- Human took over
- Delivery failed
- Conversation resolved

Style:

- Centered
- Small muted text
- Icon
- No bubble
- Optional thin divider

### 12.6 Failed message

Use:

- Danger icon
- Small danger-tinted inset block
- Retry action
- Clear “Not delivered”
- Do not use red for the entire bubble

---

## 13. Voice Message Design

### 13.1 Voice message component

Includes:

- Play/pause
- Duration
- Waveform or progress track
- Transcript toggle
- Processing state
- Error state
- Download only if permitted

Surface:

- Inset audio track
- Raised play button
- Transcript on base surface below

### 13.2 Transcript

Use:

- “Transcript” label
- Language indicator
- Clear text
- Edit correction action for admin if implemented
- Failure state with human fallback

### 13.3 Processing states

Waiting:

- Soft pulse
- “Waiting to process”

Processing:

- Animated three-dot or waveform
- “Transcribing Bangla voice”

Completed:

- Success icon
- Transcript visible

Failed:

- Warning icon
- “Could not transcribe”
- Listen manually button

---

## 14. Voice Experience Design

The voice screen is the signature visual experience.

### 14.1 Main structure

```text
Status label
Large microphone system
Live/finished transcript
AI response
Repeat / type instead / ask for human
```

### 14.2 Microphone system

Use nested depth:

```text
Raised outer disc
    ↓
Deep inset ring
    ↓
Raised microphone button
```

States:

- Idle
- Listening
- Uploading
- Transcribing
- Thinking
- Speaking
- Error

### 14.3 State visuals

Idle:

- Violet microphone
- Stable raised button
- “Tap to speak”

Listening:

- Violet ring expands softly
- Microphone button presses inward
- Timer visible
- “Listening…”

Transcribing:

- Rotating or breathing inset ring
- No microphone bounce
- “Converting voice to text…”

Thinking:

- Slow three-part pulse
- “Preparing answer…”

Speaking:

- Teal accent
- Small waveform
- “Speaking…”

Error:

- Warning accent
- Retry
- Type instead
- Ask for human

### 14.4 Motion limit

Voice animation may be expressive but must:

- Respect reduced-motion preferences
- Avoid fast flashing
- Avoid infinite large movement
- Stop when tab is inactive where practical

---

## 15. AI Mode Selector

Modes:

- Automatic
- Draft
- Human-only

### 15.1 Desktop control

Use a segmented inset track.

Inactive modes:

- Raised small segments

Active mode:

- Deep or standard inset
- Accent icon
- Strong label

### 15.2 Mode colors

Automatic:

- Violet

Draft:

- Blue or neutral violet

Human-only:

- Dark blue-grey

Do not use red for human-only.

### 15.3 Mode confirmation

When changing mode:

- Show immediate visual state
- Brief confirmation toast
- Update header badge
- Record system event in conversation

---

## 16. Human Takeover Design

### 16.1 Take Over button

Use:

- Raised button
- Human icon
- Clear label
- Strong but not dangerous styling

After takeover:

- Button becomes “Return to AI”
- Conversation header shows Human controlled
- AI controls become disabled or secondary

### 16.2 Waiting for human

Show:

- Amber attention marker
- Clear status text
- Customer acknowledgement in history
- High position in attention queue

### 16.3 Pending AI suppression

If AI output was pending when takeover occurred:

- Show system event
- Do not show hidden AI text as sent
- Optional internal “AI response cancelled” status

---

## 17. Channel Cards and Status

### 17.1 Channel settings card

Each card contains:

- Channel icon
- Channel name
- Connection status
- Last activity
- Test button
- Simulator label when active
- Configuration action

Card surface:

- Raised standard
- Inset icon well
- Small semantic status dot

### 17.2 Status states

Connected:

- Teal dot
- “Connected”

Disconnected:

- Muted grey
- “Not connected”

Misconfigured:

- Amber
- “Needs setup”

Error:

- Red
- “Connection failed”

Simulator:

- Violet
- “Simulator active”

### 17.3 Secret handling

Never display:

- Access token
- Full webhook secret
- Full API key

Show only:

- Configured
- Not configured
- Last test result

---

## 18. Simulator Design

The simulator should feel like a testing console, not a hidden developer page.

### 18.1 Layout

Desktop:

```text
Event builder            Preview / result
```

Mobile:

```text
Event builder
Preview
Result
```

### 18.2 Event builder

Use:

- Raised panel
- Inset selects
- Channel icon
- Customer selector
- Event type selector
- Message/audio input
- Failure simulation options
- Send event button

### 18.3 Result panel

Show:

- Normalized event
- Conversation created
- Message ID
- AI outcome
- Delivery outcome
- Link to conversation

Technical details should remain readable but not overwhelm the main interface.

---

## 19. Knowledge Screen

### 19.1 List view

Use:

- Raised main container
- Inset search
- Category filter chips
- Calm list rows
- Active/disabled badges
- Last updated
- Edit action

### 19.2 Editor

Use:

- Raised form card
- Inset fields
- Clear labels
- Large approved-answer textarea
- Keyword chips
- Active toggle
- Save button
- Disable button separated from save

Do not make every field a separate raised card.

---

## 20. Notifications

### 20.1 Notification item

Includes:

- Type icon
- Title
- Short description
- Time
- Related channel
- Unread marker
- Open action

Use:

- Shallow raised row
- Small semantic accent
- No giant card shadow

### 20.2 Notification priority

High:

- Human request
- AI failed
- STT failed
- Delivery failed
- Complaint

Medium:

- Channel disconnected
- TTS failed
- Knowledge missing

Low:

- General activity

---

## 21. Status Badges

Badges must not rely on color alone.

Each badge includes:

- Text
- Optional icon
- Controlled color
- Shape
- Tooltip where meaning is not obvious

Examples:

- AI handling
- Human controlled
- Waiting for human
- Draft ready
- Delivered
- Failed
- Simulator
- Voice processing

Use pill shape with:

- Inset small or subtle raised
- 12–13px text
- Minimum 28px height

---

## 22. Buttons

### 22.1 Primary button

Use:

- Violet background
- White text
- 16px radius
- Raised colored shadow
- Hover lift
- Pressed inset state
- Visible focus ring

### 22.2 Secondary button

Use:

- Surface background
- Raised small shadow
- Primary text
- Inset active state

### 22.3 Tertiary button

Use:

- No large shadow
- Text plus icon
- Subtle hover well
- Visible focus

### 22.4 Danger button

Use danger color only for destructive actions such as:

- Delete demo data
- Disable channel
- Remove knowledge entry

Use confirmation where irreversible.

### 22.5 Icon buttons

Minimum:

```text
44 × 44px
```

Use:

- Circular or 14–16px radius
- Tooltip on desktop
- Accessible label
- Raised small state
- Inset pressed state

---

## 23. Inputs

### 23.1 General input style

Use:

- Surface background
- Inset shadow
- 16px radius
- Clear label above
- Placeholder with sufficient contrast
- Visible focus ring
- Error message below

### 23.2 Search input

Use:

- Inset
- Search icon
- Clear control
- Compact height
- No heavy border

### 23.3 Textarea

Use:

- Inset standard
- Comfortable line height
- Character limit indicator where relevant
- Resize only when useful
- Larger radius

### 23.4 Validation

Error state:

- Danger ring
- Error icon
- Clear text
- Preserve entered value

Success state:

- Do not add unnecessary green rings
- Use only when confirmation is useful

---

## 24. Modal, Drawer, and Sheet

### 24.1 Modal

Use:

- Raised large panel
- 28–32px radius
- Soft overlay
- Strong focus trap
- Close button
- Clear primary/secondary actions

### 24.2 Mobile bottom sheet

Use for:

- Customer details
- Filters
- AI mode
- Conversation actions

Surface:

- Raised from bottom
- 24px top radius
- Drag handle
- Safe-area padding

### 24.3 Sidebar drawer

Use on mobile.

Must include:

- Overlay
- Focus management
- Close control
- Current page state
- Reduced motion support

---

## 25. Responsive Design

### 25.1 Breakpoints

```text
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### 25.2 Mobile principles

- One primary task per screen
- 16px page padding
- 44px minimum controls
- Reduced shadow spread
- Smaller radii
- No fixed three-column inbox
- Sticky composer
- Bottom-sheet customer details
- Thumb-reachable actions
- Text never smaller than 14px for core content

### 25.3 Tablet

- Sidebar may collapse to icons
- Conversation list and message panel can share screen
- Customer panel becomes drawer
- Dashboard cards use two columns

### 25.4 Desktop

- Full sidebar
- Conversation list and message panel side by side
- Optional customer context panel
- Dashboard uses three or four columns
- Voice visual can become larger

---

## 26. Accessibility

### 26.1 Contrast

Required:

- Primary text on base surface: AAA where practical
- Muted text: AA minimum
- Violet CTA text: AA minimum
- Semantic colors must be tested on both base and tinted surfaces

### 26.2 Focus

Every interactive element must have visible focus.

Use:

- 2px surface separation
- 2px accent ring
- No focus removal

### 26.3 Keyboard

Support:

- Tab navigation
- Enter/Space activation
- Escape to close modal or drawer
- Arrow keys in segmented controls where practical
- Focus return after modal close

### 26.4 Screen readers

Provide labels for:

- Channel icon
- AI/human state
- Delivery status
- Microphone state
- Voice playback
- Unread count
- Simulator-only content
- Error state

### 26.5 Reduced motion

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

When enabled:

- Remove floating animation
- Remove rotation
- Reduce scale transitions
- Keep functional state changes

### 26.6 Touch

Minimum target:

```text
44 × 44px
```

Preferred for voice:

```text
64px+
```

---

## 27. Motion System

### 27.1 Timing

```text
Fast feedback: 120–160ms
Standard UI: 220–300ms
Large depth transition: 350–500ms
Ambient voice motion: 2.5–3.5s
```

### 27.2 Easing

Use:

```text
ease-out
cubic-bezier(0.2, 0.8, 0.2, 1)
```

### 27.3 Allowed motion

- 1–2px button lift
- Pressed depth change
- Small panel fade/slide
- Voice pulse
- Gentle waveform
- Soft toast entrance
- Mobile sheet slide

### 27.4 Avoid

- Large bouncing cards
- Continuous motion in inbox
- Rotating dashboard icons
- Excessive parallax
- Flashing status
- Long blocking transitions

---

## 28. Loading States

### 28.1 Skeletons

Use surface-shaped skeletons matching real layouts.

Avoid bright shimmer.

Use:

- Soft inset pulse
- Low-contrast moving highlight
- Reduced motion fallback

### 28.2 Button loading

Keep button width stable.

Show:

- Spinner
- Clear loading label
- Disabled repeated click

### 28.3 Conversation loading

Show:

- Header skeleton
- Message skeletons
- Composer disabled until ready

### 28.4 Voice processing

Use specific state labels instead of generic spinner only.

---

## 29. Empty States

Empty states should be helpful and visually memorable.

### 29.1 Inbox empty

Show:

- Inset channel well
- Simple illustration made from depth circles
- “No conversations yet”
- “Send a simulator message”
- “Open website chat”

### 29.2 Search empty

Show:

- Search icon well
- “No matching conversation”
- Clear filters action

### 29.3 Knowledge empty

Show:

- Book/lightbulb icon
- “Add the information your AI can use”
- Add first entry CTA

### 29.4 Notification empty

Show:

- Calm success state
- “Nothing needs attention”

---

## 30. Error States

### 30.1 Page error

Use:

- Raised error panel
- Small danger icon well
- Plain-language explanation
- Retry
- Back action

### 30.2 Inline error

Use:

- Danger text
- Icon
- Suggested next step
- Preserve user input

### 30.3 Provider error

Admin-facing message:

```text
AI reply could not be generated.
The conversation was moved to human attention.
```

Do not expose raw provider stack traces.

### 30.4 Channel error

Show:

- Channel icon
- Failure reason category
- Last successful event
- Test again
- Open simulator

---

## 31. Toasts

Use toasts for:

- Mode changed
- Reply sent
- Draft approved
- Knowledge saved
- Channel test completed
- Simulator event created

Do not use toasts for critical errors that require action.

Critical errors belong in:

- Conversation
- Notification queue
- Settings status

Toast style:

- Raised small
- 16px radius
- Icon
- Concise message
- Optional action
- Maximum 4 seconds unless actionable

---

## 32. Dark Mode

Dark mode is not required for the MVP.

Reason:

- Neumorphic shadow tuning is significantly different
- The product’s visual identity depends on the cool-grey surface
- Building a weak dark version would reduce quality

The architecture may use tokens so dark mode can be added later.

Do not create an automatic dark mode before the light mode is complete and tested.

---

## 33. Localization and Bangla Layout

### 33.1 Bangla typography

Bangla text must:

- Use a proper Bengali font fallback
- Have slightly more line height than English
- Avoid overly tight tracking
- Remain readable at 14–16px

### 33.2 Mixed-language content

The UI must handle:

- Bangla
- English
- Banglish
- Numbers
- Order IDs
- English product names within Bangla sentences

### 33.3 Labels

Core admin navigation may begin in English for MVP.

Customer-facing flows should support simple Bangla labels where useful, for example:

- কথা বলুন
- মেসেজ লিখুন
- মানুষের সাহায্য নিন
- আবার চেষ্টা করুন

---

## 34. Design Anti-Patterns

Do not:

- Put full neumorphic shadows on every row
- Use `bg-white` cards
- Use hard black shadows
- Use opaque shadow hex colors
- Remove focus outlines
- Use color alone for state
- Use tiny low-contrast labels
- Add gradients to the global background
- Add glowing neon effects
- Use sharp 4–8px corners for main controls
- Add floating animation to operational lists
- Make message bubbles look like dashboard cards
- Use a separate card around every form field
- Use generic robot imagery
- Use a random rainbow channel palette
- Use dark mode before the light system is stable
- Ship unmodified default shadcn visuals
- Use excessive blur that reduces text clarity
- Hide errors inside toasts only
- Make selected states depend only on inset shadow

---

## 35. Component Naming Guidance

Recommended component names:

```text
AppShell
PrimarySidebar
MobileNavDrawer
PageHeader
MetricCard
AttentionCard
ChannelBadge
ChannelStatusCard
ConversationList
ConversationListItem
ConversationHeader
ConversationTimeline
MessageBubble
VoiceMessage
TranscriptPanel
MessageComposer
AiModeControl
HumanTakeoverButton
CustomerContextPanel
KnowledgeCard
NotificationItem
SimulatorPanel
VoiceOrb
MicrophoneControl
InsetField
RaisedButton
StatusPill
EmptyState
ErrorPanel
```

Avoid names such as:

```text
CoolCard
PrettyButton
SoftThing
NeumorphicBox2
RandomPanel
```

Component names should describe purpose, not decoration.

---

## 36. Tailwind Implementation Guidance

The design system should expose semantic utilities or component variants.

Prefer:

```text
surface-raised
surface-raised-sm
surface-inset
surface-inset-deep
focus-neu
text-primary
text-muted
status-success
status-warning
status-danger
```

Avoid repeating long arbitrary shadow values in every component.

Use centralized CSS classes or Tailwind theme tokens.

Example:

```css
.surface-raised {
  background: var(--surface);
  box-shadow: var(--shadow-raised);
}

.surface-inset {
  background: var(--surface);
  box-shadow: var(--shadow-inset);
}
```

---

## 37. Screen Acceptance Checklist

### Landing page

- Distinctive neumorphic identity
- Clear main value proposition
- Voice visual present
- Public CTA visible
- Mobile layout works

### Login

- Clear fields
- Strong focus
- Error visible
- No excessive decoration

### Dashboard

- Metrics readable
- Attention is obvious
- Cards feel tactile
- Color remains restrained

### Inbox

- Conversations easy to scan
- Selected row obvious
- Messages readable
- Composer easy to use
- AI/human state visible
- No excessive shadow noise

### Voice

- Microphone state obvious
- Transcript readable
- Audio fallback visible
- Reduced motion supported

### Channels

- Status obvious
- Simulator state obvious
- No secret exposure

### Mobile

- One-panel flow
- Large touch targets
- Sticky composer
- No clipped shadows
- No horizontal scroll

---

## 38. Final Design Definition

EkJaga AI should look like a calm, tactile communication control room molded from a single cool-grey surface.

The product uses strong neumorphism where touch, voice, and action matter most, and restrained neumorphism where information density matters most.

The dashboard, voice system, login, channel controls, and primary actions should feel raised and physical. The inbox, conversation list, messages, notifications, and knowledge screens should remain calm, readable, and operational.

The final result must feel distinctive without becoming decorative, accessible without becoming generic, and soft without losing clarity.
