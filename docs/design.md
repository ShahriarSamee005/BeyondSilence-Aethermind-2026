# Beyond Silence — Design Spec (design.md)

> **Derived from:** `context.md` (source of truth). If this file conflicts with
> `context.md`, `context.md` wins.
> **Scope:** Round 1 of Aethermind 2026. This is a **static web mockup** (Next.js), with a
> full desktop dashboard and a fully responsive mobile layout. No backend, no AI. All
> "AI" results are **simulated and labeled as simulated**.
> **Companion docs:** `techspec.md` (how we build it), `plan.md` (phases, gates, asset policy).

---

## 0. Design rules that override everything

1. **Lead with LEARNING.** Learning is the hero on every screen. Translation is the
   supporting "graduation" feature. The order is always **Learn → Practice → Translate**:
   in nav, in the hero, in feature lists, and on the dashboard.
2. **Visual-first.** Our users are deaf. Nothing depends on sound. Every audio output
   (text-to-speech) also has on-screen text. Videos of signing have no audio, so they
   need no captions, but every video has written steps next to it.
3. **Honest claims.** Never write "translate any sign" or "full sentences". Write
   "recognizes signs from our lesson vocabulary". Every mocked AI result carries a
   visible **"Demo: simulated result"** tag.
4. **The business model is part of the design, not a footnote.** It counts for about 45%
   of the Round 1 score together with the problem story. It gets its own page
   (`/institutions`), a pricing page, and visible hooks inside the app (Premium
   locks, the Teacher view, a "Sponsored by" badge).
5. **Bilingual.** Every string exists in **English and Bangla (বাংলা)**. The toggle sits in
   the top bar on every page.
6. **Motion supports meaning, never blocks it.** All animation respects
   "Reduce motion" (the OS setting + our own in-app switch).

---

## 1. Brand & tone

| | |
|---|---|
| **Feeling** | Warm, hopeful, human, trustworthy, encouraging. Not cold, not "techy". |
| **Concept** | *Light breaking the silence.* Bangladesh-flag green spreading across a calm base, with a small spark of red. |
| **Voice** | Short sentences. Friendly. Speaks to children and non-technical adults. Celebrates effort ("Nice try! Lift your thumb a little higher"). Never blames ("Wrong"). |
| **Motifs** | Hands / sign icons, soft light rays and glows, confidence meters, progress rings, gentle wave lines (sound → shape). |

> If the old Beyond Silence branding has a logo or exact hex values, swap them into the
> tokens below. Only the token values change, not the components.

### Microcopy examples
| Situation | ✅ Use | ❌ Avoid |
|---|---|---|
| Low score | "Almost there! Keep your palm facing out." | "Incorrect sign." |
| Empty progress | "Your first sign is one tap away." | "No data." |
| Translate result | "We think this means **Thank you** (92% sure)." | "Translation: Thank you" |
| Locked lesson | "Part of Premium — or free through your school." | "Upgrade required." |

---

## 2. Design tokens

Brand: the Bangladesh flag. **Green leads, red is a small accent.** Values live in
`src/styles/globals.css` (`:root` = light, `.dark` = dark) and are mapped to Tailwind with
`@theme inline`. Components never use hex, only the utilities (`bg-primary`,
`text-primary-text`, …). Theme follows the system by default (next-themes,
`attribute="class"`, `defaultTheme="system"`, `enableSystem`).

Contrast ratios were measured (WCAG 2.1). A few brand values were adjusted to pass; see §2.7.

### 2.1 Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#F4F3EC` | `#06120D` | Page |
| `--background-2` | `#ECEEE6` | `#0B2219` | Sidebar, top bar, bottom nav, sheets |
| `--background-3` | `#E3E7DE` | `#103024` | Inputs, table headers, segmented controls |
| `--surface` | `#FFFFFF` | `#0E281E` | Cards, dialogs, rows, popovers |
| `--surface-hover` | `#F1F4EE` | `#163A2C` | Hovered / pressed / selected card or row |
| `--border` | `rgba(6,18,13,.10)` | `rgba(173,224,196,.16)` | Hairlines, card borders (decorative) |
| `--border-strong` | `rgba(6,18,13,.45)` | `rgba(173,224,196,.45)` | Input borders, outlined buttons, emphasised dividers (3.08 / 3.31) |
| `--foreground` | `#0B1F17` | `#F2F0E8` | Main text |
| `--muted-foreground` | `#4A6157` | `#9DB5A8` | Secondary text, placeholders |
| `--subtle-foreground` | `#7A8E84` | `#7F978A` | Disabled / decorative only ⚠ light fails AA as text |
| `--primary` | `#1A8456` | `#2FB27A` | Primary buttons, solid hero tile, switches on |
| `--primary-hover` | `#156B46` | `#5FD39F` | Primary button hover |
| `--primary-foreground` | `#FFFFFF` | `#06120D` | Text/icons on primary |
| `--primary-text` | `#17784F` | `#5FD39F` | Green used as text or icon (links, eyebrows) |
| `--primary-soft` | `rgba(26,132,86,.12)` | `rgba(47,178,122,.18)` | Selected / success fills, ghost icon tiles |
| `--accent` | `#C8202C` | `#D62B36` | Flag red fill: live dot, alerts, destructive. **1–2 elements per screen max.** |
| `--accent-foreground` | `#FFFFFF` | `#FFFFFF` | Text on accent (5.68 / 4.93) |
| `--accent-text` | `#C8202C` | `#FF6B73` | Red used as text or icon (5.68 / 5.67 on surface) |
| `--accent-soft` | `rgba(200,32,44,.10)` | `rgba(232,52,63,.20)` | Alert backgrounds |
| `--warning` | `#8F6300` | `#E9B949` | Only "almost right" (60–84%). Passes on page bg and surface. |
| `--ring` | `#1A8456` | `#5FD39F` | Focus ring |
| `--brand-logo` | `#006B4F` | `#006B4F` | Only behind the logo |

shadcn aliases (`card`, `popover`, `secondary`, `muted`, `destructive`, `input`) point at
the tokens above. ⚠ shadcn's `accent` means "menu hover"; ours is red, so shadcn
components must use `bg-surface-hover` for hovers.

### 2.2 Shadows and page glow
- **Light:** soft two-layer `0 1px 2px rgba(6,18,13,.06), 0 8px 24px rgba(6,18,13,.06)`.
- **Dark:** deep `0 30px 80px rgba(0,0,0,.45)`, plus a faint green radial glow
  (`rgba(47,178,122,.15)`) at the top right of the page. The border does most of the work.
- Utility: `shadow-card`.

### 2.3 Color meaning (the system)
- **Green = learning, progress, success** (the hero). Used most.
- **Red = live / alert / destructive only**, at most 1–2 elements per screen.
- **No amber, orange, blue, purple or teal.** Translate is told apart by layout and
  icon, not by a second hue.
- **Never use color alone** to show state. Always pair it with an icon + a word
  (✓ Mastered, ↻ Practice again).
- SDG badges are text badges in our own tokens (no official SDG colors).
- No dot-in-pill chips, no side-stripe cards, no gradient text.

### 2.4 Typography

**Inter only** (`next/font/google`, weights 400–800, latin, `display: swap`,
`--font-inter`). Bangla glyphs fall back to **Hind Siliguri** (bengali subset only),
because Inter has no Bengali script.

| Role | Weight | Tracking | Line height |
|---|---|---|---|
| Headings (h1–h4, display) | 700–800 | -0.02em | 1.1 |
| Body | 500 (400 for long paragraphs) | 0 | 1.45 |
| Labels, buttons | 600–700 | 0 | — |
| KPIs / big numbers | 800 + `tabular-nums` | — | — |

Sentence case everywhere. No ALL-CAPS. No em dashes in UI copy.
Bangla (`html[data-locale="bn"]`) keeps tracking 0 and taller line heights
(headings 1.35) because the script has deep vertical marks.

| Token | Size (mobile → desktop) |
|---|---|
| `display-xl` | 44 → 80 px |
| `display-lg` | 36 → 56 px |
| `h1` | 30 → 40 px |
| `h2` | 24 → 30 px |
| `h3` | 20 → 22 px |
| `body-lg` | 18 px |
| `body` | 16 px (never smaller for main text) |
| `small` | 14 px (labels only) |

The user can raise text size in Settings (100% / 115% / 130%). Everything uses `rem`.

### 2.5 Spacing, radius, layout

- **Spacing:** 4 px base → `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`. Be generous.
- **Radius:** buttons `14px` (`rounded-md`), cards `20–26px` (`rounded-lg` / `rounded-xl`),
  chips and inputs `12–16px`, tags `8–10px` (`rounded-sm`), icon tiles `~27%`.
- **Icon tiles:** one solid `bg-primary` hero tile per screen; the rest are ghost tiles
  (`bg-primary-soft`, 1.5px `primary/50` border, `text-primary-text` icon).
- **Breakpoints:** `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- **Containers:** marketing max-width `1200px`. App content max-width `1320px`.
- **Grid:** 4 columns mobile, 8 tablet, 12 desktop. Gutter 16 / 24 / 32 px.

### 2.6 Iconography
- **lucide-react**, stroke 1.75, size 20 (UI) or 24 (nav).
- Custom hand/sign icons are SVGs in the same stroke style.
- Every icon-only button has a visible tooltip **and** an `aria-label`.

### 2.7 Contrast adjustments to the brand palette
These values were changed from the original brand sheet so every pair passes WCAG AA:
dark `subtle-foreground` `#5F7A6C` → `#7F978A`, `border-strong` alpha `.22`/`.30` → `.45`,
light `warning` `#9A6B00` → `#8F6300`, dark `accent` `#E8343F` → `#D62B36`, and a new
`accent-text` token for red text or icons.

Remaining exception: light `subtle-foreground` (3.13 on bg, 3.48 on surface) stays as
the brand value and is used **only for disabled or decorative items**, never for
readable text. Placeholders use `muted-foreground`.

---

## 3. Accessibility rules (non-negotiable)

| Rule | Spec |
|---|---|
| Contrast | Text ≥ 4.5:1, large text and UI parts ≥ 3:1 (tokens above already pass). |
| Tap targets | **Min 44×44 px** (48 on mobile nav). 8 px gap between targets. |
| Focus | Visible ring on everything: `outline: 2px solid var(--ring); outline-offset: 2px`. Never `outline: none` without a replacement. |
| Keyboard | Full app usable by keyboard. Skip-to-content link. `⌘K / Ctrl K` opens search. Esc closes dialogs. |
| Audio | Nothing important is audio-only. TTS output always shows a big text card. |
| Video | Sign videos: muted, looping, with play/pause, **0.5× / 0.75× / 1× speed**, and a mirror toggle (for left-handed learners). |
| Motion | `prefers-reduced-motion` **or** the in-app "Reduce motion" switch → no smooth scroll, no parallax, no scrubbed timelines. Fades only, 150 ms max. |
| Language | `<html lang>` switches between `en` and `bn`. |
| Settings | Settings → Accessibility: Text size, High contrast, Reduce motion, Video speed default, Left-handed mode. |
| Testing | axe DevTools: 0 serious/critical issues. Lighthouse Accessibility ≥ 95. One full keyboard-only walkthrough per phase. |

---

## 4. Motion system

### 4.1 Who animates what (strict split)

| Library | Job | Where |
|---|---|---|
| **GSAP + ScrollTrigger** | Scroll storytelling: pinned sections, scrubbed timelines, count-ups, text reveals (SplitText) | Marketing pages mainly |
| **Motion (Framer Motion)** | UI interaction: hover, press, tabs, layout changes, page/route transitions, modals, list stagger | App dashboard + shared components |
| **Lenis** | Smooth page scroll | Whole site. Scroll panels inside the app (sidebar, modals, command menu) opt out with `data-lenis-prevent`. |

> **Never let GSAP and Motion animate the same element.** That causes jank.

### 4.2 Motion tokens

| Token | Value | Use |
|---|---|---|
| `dur-fast` | 150 ms | Hover, press, toggles |
| `dur-base` | 250 ms | Cards, dropdowns, tabs |
| `dur-slow` | 400 ms | Page transitions, modals |
| `dur-story` | scroll-linked | GSAP scrub sections |
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Most entrances |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Moves |
| `spring-soft` | `{ type: "spring", stiffness: 260, damping: 26 }` | Cards, chips |
| `stagger` | 60 ms | Lists and card grids |

### 4.3 Standard interactions
- **Card hover:** lift `y: -4px`, background moves to `surface-hover`, and the
  icon rotates 4°. Press: `scale 0.98`.
- **Primary button:** a solid `primary` fill that darkens to `primary-hover` (desktop
  only), and `scale 0.97` on press.
- **Scroll reveal (default):** rise + fade, `y: 16px → 0` over 400 ms ease-out, staggered 60 ms, triggers at 80% of
  the viewport, **plays once**.
- **Progress rings / confidence meter:** animate from 0 to the value over 900 ms when
  they come into view.
- **Success:** a light confetti burst (canvas-confetti) + a checkmark draw-in. It
  **does not fire when reduce motion is on**.
- **Route change (app):** content fades with `y: 8px` (250 ms). The sidebar never animates.

---

## 5. Information architecture

```
PUBLIC (marketing)                    APP MOCKUP (/app — sidebar layout)
/                 Landing (pitch)     /app/onboarding        Role + goal setup
/institutions     B2B / NGO / Gov     /app                   Home dashboard
/pricing          Plans               /app/learn             Lesson library
/impact           SDG + indicators    /app/learn/[category]  Category lessons
/about            Team + roadmap      /app/learn/lesson/[id] Lesson detail
                                      /app/practice          Practice hub
                                      /app/practice/[signId] Practice session (AI score, simulated)
                                      /app/translate         Translator (simulated)
                                      /app/progress          Progress & certificates
                                      /app/teacher           Teacher / institution view
                                      /app/settings          Language, theme, accessibility
                                      /app/premium           Upgrade / "Get it via your school"
```

### 5.1 Global navigation

**Marketing top bar** (sticky; it shrinks and gets a blurred background after 80 px of scroll):
`Logo · How it works · For Institutions · Pricing · Impact · [EN|বাং] · [Start learning free →]`
Mobile: hamburger → full-screen sheet with large links.

**App layout, desktop (≥1024):**
```
┌───────────┬────────────────────────────────────────────────────┐
│ LOGO      │ 🔍 Search lessons… ⌘K   🔥 7   EN|বাং  ☀/☾  Demo as ▾ 👤 │
│           ├────────────────────────────────────────────────────┤
│ ⌂ Home    │                                                    │
│ 📖 Learn  │               page content                         │
│ ✋ Practice│                                                    │
│ 💬 Translate                                                   │
│ 📈 Progress│                                                   │
│ ───────── │                                                    │
│ 👩‍🏫 Teacher│                                                   │
│ ⚙ Settings│                                                    │
│ [Premium card / Sponsored badge]                               │
└───────────┴────────────────────────────────────────────────────┘
```
- The sidebar collapses to an icon rail (72 px) with tooltips. Its state is remembered.
- **"Demo as" switch** in the top bar: `Learner | Teacher`. It lets judges jump between
  the B2C and B2B views in one click.
- **Tablet (768–1023):** icon rail by default.
- **Mobile (<768):** top bar (logo, streak, avatar) + **bottom tab bar**:
  `Home · Learn · Practice · Translate · More`. "More" opens a bottom sheet (vaul) with
  Progress, Teacher, Settings, Premium.

### 5.2 Command palette (⌘K / Ctrl K)
Search lessons and signs in English or Bangla. Jump to any page. Quick actions:
"Continue lesson", "Start practice", "Switch language", "Toggle dark mode". On mobile
it opens from the search icon.

---

## 6. Screen specs

Each screen lists: **Goal**, **Content**, **Key components**, **Motion**, **Mobile notes**.

### 6.1 Landing page `/` (the pitch — hits the 30% + 25% criteria)

Sections in order. Each one answers a judging question.

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** | H1: *"Learn Bangla Sign Language — with an AI coach that watches and helps."* Sub: "Practice any time. Get instant feedback. Then use it to talk with anyone." CTAs: **Start learning free** (primary) · *For schools & NGOs* (outline). Visual: a large looping clip of a team member signing inside a rounded "camera frame", with a floating card "Accuracy 92% ✓" and a small chip "Translate → 'Thank you'". | Headline words reveal (SplitText), glow pulses slowly behind the video, floating cards drift gently. |
| 2 | **The problem** | Big stat counters: **1.7M+** profoundly deaf Bangladeshis · **~7** schools teach BdSL. Then one line: *"They can communicate. The people around them just never learned how."* | Pinned section. The counters count up, then the background goes from grey (silence) to warm (light). Scrubbed. |
| 3 | **Why learning is broken** | 3 cards: *No teachers nearby* · *YouTube can't correct you* · *A small finger change flips the meaning* | Cards stagger in. |
| 4 | **How it works** (Learn → Practice → Translate) | 3 steps with screenshots of our own mockup. Step 1 Learn (video + steps). Step 2 Practice (camera + AI score) ← biggest. Step 3 Translate (supporting, smaller). | Horizontal scroll pinned on desktop (GSAP). Vertical stack on mobile. |
| 5 | **Who it's for** | Role cards: Families · Teachers · Employers & coworkers · Students · Deaf & non-verbal users (Translate). Each has a one-line benefit. | Hover lift. |
| 6 | **For institutions (teaser)** | "Schools, universities and NGOs: track every learner from one dashboard." Mini teacher-dashboard preview + **See institution plans →** | Dashboard preview tilts slightly with scroll. |
| 7 | **Pricing preview** | 3 plan cards (see 6.3) + "Sponsor a learner" strip. | Stagger. |
| 8 | **Impact & SDGs** | SDG 4 · Target 4.5 and SDG 10 · Target 10.2 badges, each with a one-line reason. Indicators we will track (learners, signs mastered, accuracy gain, institutions). | Badges flip in. |
| 9 | **Built to be real** (feasibility) | Plain-language pipeline: Camera → hand & body landmarks → time-series model → word + confidence. "Trained on public BdSL datasets (BdSLW60, BdSLW401) + our own recordings." Honest note: *"Starts with a defined vocabulary and grows to sentences."* | A line draws through the pipeline steps on scroll. |
| 10 | **Team** | Photos, names, roles. | Fade. |
| 11 | **Final CTA** | "Break the silence — one sign at a time." **Start learning free** | A soft green glow spreads out from the center. |
| 12 | **Footer** | Links, GitHub repo, MIT license, Aethermind 2026 mention, EN/বাং. | — |

### 6.2 For Institutions `/institutions` (the business model — 20%)

| Section | Content |
|---|---|
| Hero | "Bring Bangla Sign Language to every classroom." CTA: **Request a pilot** (form → success toast, no backend). |
| Who we serve | Deaf & special-ed schools · Inclusive schools · Universities · NGOs · CSR programs · Government disability programs. |
| What institutions get | Teacher dashboard, class progress, assign lessons, certificates, offline-friendly content (roadmap), Bangla-first. |
| **Revenue streams** (visual) | 4 tiles: **B2B licensing** (primary — marked "Main revenue") · **Freemium learners** · **NGO / CSR / donor-funded** · **Government partnerships**. |
| **Why it scales** (unit economics) | An illustrative chart: as learners grow, cost per learner drops toward ~0, because "Lessons are made once. Each new learner costs almost nothing." It is labeled *Illustrative*. GSAP scrubs the line as you scroll. |
| How a pilot works | 4 steps: Talk → 30-day pilot with one class → Measure accuracy gains → Site license. |
| FAQ | Accordion (Radix). |

### 6.3 Pricing `/pricing`

> ⚠️ **Prices are placeholders.** Final numbers come from `business.md`. Keep them in one
> data file (`src/data/plans.ts`) so they can change in one place.

| Plan | Price (placeholder) | Includes |
|---|---|---|
| **Free** | ৳0 | Basic lessons (Daily Use, Family), limited practice checks per day, progress tracking |
| **Premium** (individual) | ৳___ / month · ৳___ / year | Full library, unlimited AI practice, advanced practice modes, certificates |
| **Institution** | Per student / year, or site license | Everything in Premium + teacher dashboard, class management, reports, onboarding support |
| **Sponsor a learner** (NGO / CSR strip) | "Fund Premium for a deaf student's family" | Donor-funded seats, an impact report for the sponsor |

Includes a monthly/yearly toggle (Motion layout animation) and a comparison table that
scrolls sideways on mobile.

### 6.4 Impact `/impact`
SDG 4.5 and 10.2 explained in plain words. The indicators shown as a dashboard of
**target cards** (clearly labeled "Pilot targets", not real data): learners, signs
mastered, average accuracy gain, institutions onboarded. Plus the **problem → solution →
outcome** chain as a diagram.

### 6.5 About `/about`
Team, mission, roadmap (Round 1 mockup → Dec working product → pilot → sentence-level
research), and a list of open-source tools used.

---

### 6.6 Onboarding `/app/onboarding`
3 steps, with a progress dots indicator:
1. **Who are you learning for?** Big tappable cards: *My child / family member* · *My
   students* · *My coworker* · *Myself / curiosity* · *I am deaf — I want Translate*.
2. **Daily goal:** 5 / 10 / 15 minutes (ring preview).
3. **Language & accessibility:** EN / বাংলা, text size, reduce motion, left-handed mode.
→ "You're all set!" with a soft confetti burst → `/app`.
Motion: steps slide horizontally (`AnimatePresence`). Skip link on every step.

### 6.7 Home dashboard `/app` (the hero screen)

**Desktop layout (12-col):**
```
┌──────────────────────────────────────────┬───────────────────────┐
│ Good afternoon, Rina 👋  (greeting card) │  Daily goal ring       │
│ "Continue: Family · Mother (মা)"          │  7/10 min · 🔥 7 days  │
│ [▶ Continue lesson]  (big primary card)    │                        │
├──────────────────────────┬───────────────┴───────────────────────┤
│ Practice today (3 signs) │ Sign of the day (video card)          │
│ due for review (spaced)  │                                       │
├──────────────────────────┴───────────────────────────────────────┤
│ Your progress: weekly accuracy chart  ·  signs mastered 24/60     │
├──────────────────────────────────────────────────────────────────┤
│ Explore categories (carousel of category cards)                   │
├──────────────────────────────────────────────────────────────────┤
│ Translate shortcut (small card: "Ready to use what you know?")│
└──────────────────────────────────────────────────────────────────┘
```
- **Mobile:** a single column in the same priority order. Categories become a swipe
  carousel (embla).
- Learning cards come first and are largest. Translate is last and smallest (framing rule).
- Motion: cards stagger in. The goal ring and chart animate in. Card hover lifts.

### 6.8 Learn library `/app/learn`
- Filter chips: All · Daily Use · Family · Food · School · Emotions · Health & Help.
- Search field (EN + BN).
- **Category cards**: icon, name (EN + BN), "6 signs · 2 mastered", a mini progress bar,
  and a 🔒 Premium badge on locked ones.
- `/app/learn/[category]`: a lesson list. Each row shows the sign name, a thumbnail,
  the status (New / Learning / Mastered ✓), duration, and Practice →.

### 6.9 Lesson detail `/app/learn/lesson/[id]`
```
┌───────────────────────────────┬──────────────────────────┐
│ VIDEO (team-recorded clip)    │ Thank you · ধন্যবাদ        │
│ loop · 0.5× 0.75× 1× · mirror │ Category: Daily Use       │
│ front view / side view tabs   │ Step-by-step:             │
│                               │ 1. …  2. …  3. …          │
│                               │ ⚠ Common mistake: …       │
│                               │ 💡 Memory tip: …          │
├───────────────────────────────┴──────────────────────────┤
│ [✋ Practice this sign with AI →]   [Mark as learned]       │
│ Next: Sorry · দুঃখিত →                                     │
└──────────────────────────────────────────────────────────┘
```
- Steps highlight one by one while the video plays (driven by `cuePoints` timestamps in
  the data).
- **Steps are written by our signers.** No made-up instructions in the final build.
- Mobile: the video sits on top (sticky while scrolling the steps), with the CTA in a
  sticky bottom bar.

### 6.10 Practice session `/app/practice/[signId]` (core AI-education loop — simulated)

```
┌──────────────────────────────────────┬───────────────────────┐
│  CAMERA AREA  [Demo: simulated]      │ Target: Thank you      │
│  ┌ framing guide: head + chest box ┐  │ (small reference loop) │
│  │   "Step back a little" hints    │  │                        │
│  └─────────────────────────────────┘  │ Confidence meter       │
│  3-2-1 countdown → "Recording…"       │  ◔ 88%                 │
│                                       │ Feedback:              │
│  [● Start attempt]                    │ ✓ Hand shape good      │
│                                       │ ↻ Move palm outward    │
└──────────────────────────────────────┴───────────────────────┘
   Attempt history: 62% → 75% → 88% ✓ Passed (≥ 80%)
```
- **Camera mode is undecided.** The design supports both behind one setting
  (see techspec §7):
  - `webcam`: the user's real camera (permission prompt, mirrored) with a framing overlay.
  - `video`: a pre-recorded attempt clip of a team member.
  Both show the **"Demo: simulated feedback"** tag at all times.
- Scripted results: attempt 1 → 62% (tip), attempt 2 → 75% (tip), attempt 3+ → 88%
  passed (confetti). This shows *learning over time*, which is the story we want.
- Feedback is always **text + icon + color**, never color alone.
- Permission-denied state: a friendly card with "Use demo video instead".
- Mobile: the camera fills the width. Feedback slides up as a bottom sheet.

### 6.11 Practice hub `/app/practice`
"Due for review" (spaced repetition list), "Quick 5-sign drill", "Weak signs" (lowest
accuracy), and practice streak.

### 6.12 Translate `/app/translate` (supporting, same green palette)
- Top banner: *"Recognizes signs from your lesson vocabulary (60 words). Sentence
  translation is coming."*
- Camera area (same component as Practice) → **result card**: big word in
  EN + BN, confidence %, **🔊 Speak** (browser speech synthesis is fine; the text is
  always shown), copy button.
- A running transcript of the recognized words, as large chips.
- History list. A "Not right? Practice this sign" link that loops back into learning.

### 6.13 Progress `/app/progress`
- KPI tiles: Signs mastered · Avg. accuracy · Streak · Minutes this week.
- **Accuracy over time** line chart (shows improvement, which matches an SDG indicator).
- Streak calendar heatmap.
- Category mastery rings.
- **Certificates**: Level 1 "Everyday Signer" (earned, downloadable preview), Level 2
  (🔒 Premium).

### 6.14 Teacher / Institution view `/app/teacher` (B2B proof)
- Header: "Sylhet Inclusive School · Class 6-B · 28 learners" + a "Licensed" badge.
- KPI tiles: Active learners · Avg. accuracy · Lessons assigned · At-risk learners.
- Student table: name, progress bar, accuracy, last active, status chip. Sortable,
  scrolls sideways on mobile.
- "Assign lesson" dialog (Radix): pick a category → pick a class → success toast.
- Class accuracy trend chart.
- A "Sponsored seats: 10 (by XYZ Foundation)" card shows the NGO/CSR model in action.

### 6.15 Settings `/app/settings`
Tabs: Profile · Language · Appearance (light / dark / system, high contrast) ·
**Accessibility** (text size, reduce motion, default video speed, left-handed mode) ·
Plan (Free → Premium, or "Linked to your school").

### 6.16 Premium `/app/premium`
Plan comparison + **"Get it free through your school/NGO"**: enter a school code
(mock, accepts `DEMO2026`). This shows the B2B and sponsor paths inside the user journey.

---

## 7. Component inventory

| Group | Components |
|---|---|
| **Layout** | `MarketingNav`, `Footer`, `AppSidebar`, `AppTopbar`, `MobileTabBar`, `MoreSheet`, `PageHeader`, `Section` |
| **Primitives** (shadcn/Radix) | `Button` (primary/secondary/ghost/outline/destructive), `Card`, `Badge`, `Chip`, `Tabs`, `Dialog`, `Sheet`, `Tooltip`, `Accordion`, `Switch`, `Select`, `Input`, `Progress`, `Avatar`, `Toast` (sonner), `Skeleton` |
| **Learning** | `CategoryCard`, `LessonRow`, `SignVideoPlayer` (speed, mirror, view tabs, cue points), `StepList`, `TipCallout`, `LockBadge` |
| **AI / camera** | `CameraStage` (webcam/video mode, framing overlay, countdown), `ConfidenceMeter`, `FeedbackList`, `AttemptTimeline`, `SimulatedTag`, `ResultCard` (translate) |
| **Progress** | `ProgressRing`, `StreakChip`, `StreakHeatmap`, `KpiTile`, `AccuracyChart`, `CertificateCard` |
| **Business** | `PlanCard`, `BillingToggle`, `RevenueStreamTile`, `UnitEconomicsChart`, `SponsorStrip`, `PilotForm`, `SdgBadge`, `IndicatorCard` |
| **Global** | `CommandMenu` (cmdk), `LanguageToggle`, `ThemeToggle`, `DemoRoleSwitch`, `SkipLink`, `Reveal` (scroll-reveal wrapper) |

### Component states (every interactive part)
default · hover · focus-visible · active/pressed · disabled · loading · empty · error.
Cards also have a **locked** (premium) state, and lessons have **new / learning / mastered**.

---

## 8. Sign video content spec (for the team recording)

| Item | Spec |
|---|---|
| How many | **MVP: 12–18 signs** across 3 categories (Daily Use, Family, Food). The other categories show "Coming soon" cards. |
| Framing | Chest-up, signer centered, hands always in frame. Same framing for every clip. |
| Background | Plain, light, warm-ish wall. No clutter. |
| Clothing | Solid dark top, so hands stand out. No rings or watches. |
| Light | Front-lit, soft (window or ring light). No backlight. |
| Length | 2–5 s per sign. Do the sign once, with a short neutral pause before and after (for looping). |
| Views | Front (required). Side view (nice to have). |
| Export | 720p, MP4 (H.264) + WebM, **no audio track**, ≤ 1.5 MB each. Poster JPG from the clearest frame. |
| Naming | `sign-<id>.mp4` / `.webm` / `.jpg` (e.g. `sign-thank-you.mp4`). The id matches `src/data/signs.ts`. |
| Text | For each sign the signer writes: 3–4 plain steps, 1 common mistake, 1 memory tip, in EN + BN. |
| Practice clips (if `video` mode) | 2–3 extra "attempt" clips of a learner doing the sign (one slightly wrong). |

Starter vocabulary (adjust freely): Hello, Thank you, Sorry, Yes, No, Help, Good ·
Mother, Father, Brother, Sister, Friend · Water, Rice, Eat · Teacher, Book, Doctor.

---

## 9. Responsive behavior summary

| Area | Mobile < 768 | Tablet 768–1023 | Desktop ≥ 1024 |
|---|---|---|---|
| App nav | Bottom tab bar + More sheet | Icon rail | Full sidebar (collapsible) |
| Dashboard | 1 column, priority order | 2 columns | 12-col grid as drawn |
| Lesson detail | Video on top (sticky), steps below, sticky CTA | Side by side, 60/40 | Side by side, 60/40 |
| Practice | Camera full width, feedback bottom sheet | Side by side | Side by side |
| Tables | Horizontal scroll with a sticky first column | Full | Full |
| Landing "How it works" | Vertical stack | Vertical stack | Pinned horizontal scroll |
| Hover effects | Replaced by press states | Hover + press | Hover + press |

---

## 10. Definition of "design done"
- [ ] Every screen in §5 exists and is reachable from nav or the command menu.
- [ ] Learn → Practice → Translate order everywhere. Translate is visibly secondary.
- [ ] Business model visible in 4 places: landing pricing preview, `/institutions`,
      `/pricing`, and in-app (Premium lock, Teacher view, sponsor badge).
- [ ] SDG 4.5 + 10.2 visible on landing and `/impact`.
- [ ] Every mocked AI output shows the "Demo: simulated" tag.
- [ ] EN ⇄ BN works on every page, with no English left behind in BN mode.
- [ ] Light + dark both pass contrast. Reduce-motion mode is tested.
- [ ] Works at 360 px, 768 px, 1280 px, 1536 px widths.
