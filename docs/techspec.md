# Beyond Silence — Technical Spec (techspec.md)

> **Derived from:** `context.md` (source of truth) and `design.md` (what it looks like).
> **Scope:** Round 1 (due **Dec 5, 2026**): a **static** Next.js web mockup. Full desktop
> dashboard + responsive mobile. No backend, no database, no AI/ML code.
> **Built so Round 3 is easy:** the mock data layer uses the same typed contracts the
> real FastAPI backend will use. On Dec 11 we swap the implementation, not the UI.

---

## 0. Hard constraints (check these before every merge)

| # | Constraint | How we enforce it |
|---|---|---|
| C1 | New repo, created on/after Nov 25, 2026. No old Beyond Silence code. | Fresh `create-next-app`. Nothing copied from old repos. |
| C2 | **No backend, DB, or AI/ML code before Dec 11, 12:00 PM.** | `output: 'export'` (pure static build: it physically can't run server code). No MediaPipe, TF.js, ONNX or model files in Round 1. |
| C3 | Every AI result is simulated **and labeled** as such. | `<SimulatedTag />` is required inside `CameraStage` and `ResultCard`. |
| C4 | README lists every library, API, and AI tool used. | §12 checklist. |
| C5 | Open source (MIT). | `LICENSE` file at root. |
| C6 | Each coder commits from their own GitHub account. | Team rule. Small, frequent commits. |
| C7 | Learn-first framing. | Design review gate in every phase. |

---

## 1. Tech stack

Install the **latest stable** version of each at setup time, then pin it with the lockfile.

### 1.1 Core (required)

| Package | Purpose |
|---|---|
| `next` (App Router) + `react` + `typescript` | Framework, static export |
| `tailwindcss` v4 (+ `@tailwindcss/postcss`) | Styling. Tokens live in CSS via `@theme` |
| `motion` (Framer Motion, import from `motion/react`) | UI animation: hover, layout, route transitions, modals |
| `gsap` + `@gsap/react` | Scroll storytelling: ScrollTrigger, SplitText (all plugins are free now) |
| `lenis` (`lenis/react`) | Smooth scrolling, synced to the GSAP ticker |

### 1.2 Supporting libraries

| Package | Purpose | Load strategy |
|---|---|---|
| `shadcn/ui` (Radix primitives) | Accessible Dialog, Tabs, Tooltip, Accordion, Select, Switch, Sheet | Copied into `components/ui` |
| `lucide-react` | Icons | Tree-shaken |
| `next-intl` | EN/BN, static mode (no middleware) | Server + client |
| `next-themes` | Light / dark / system | Root provider |
| `zustand` (+ `persist`) | Mock app state (progress, settings, demo role) in localStorage | Client |
| `recharts` | Accuracy and progress charts | `next/dynamic`, client only |
| `cmdk` (via shadcn `Command`) | ⌘K command palette | Lazy on first open |
| `embla-carousel-react` | Swipe carousels (categories, sign of the day) | Client |
| `vaul` | Mobile bottom sheets (More menu, feedback sheet) | Client |
| `sonner` | Toasts | Root |
| `canvas-confetti` | Success celebration (skipped when reduce motion is on) | Dynamic import on use |
| `clsx`, `tailwind-merge`, `class-variance-authority` | Class utilities / variants | — |

### 1.3 Dev tooling
`eslint` (`next/core-web-vitals` + `eslint-plugin-jsx-a11y`), `prettier` +
`prettier-plugin-tailwindcss`, the axe DevTools browser extension, and Lighthouse.

> **Not used (on purpose):** Three.js/Spline (too heavy for low-end Android, and no time),
> any AI/ML package (rule C2), any backend/auth service (rule C2).

---

## 2. Key decisions & trade-offs

| Decision | Chosen | Why | Trade-off |
|---|---|---|---|
| Rendering | `output: 'export'` static HTML | Proves "static only" to judges. Deploys anywhere (Vercel / Netlify / GH Pages). | No middleware, no server redirects, no image optimization. All are worked around below. |
| Bilingual | **Route-based** `/en/...` and `/bn/...` with `next-intl` (static, no middleware) | No English "flash" before Bangla loads. Judges can open a `/bn` link directly. Strings load at build time, so less JS. | Every route lives under `[locale]`. The root `/` needs a tiny client redirect. |
| State | Zustand + localStorage | Makes the mockup *feel* alive: passing a practice actually updates the streak and progress. | Data is per-browser. A "Reset demo" button fixes stale state. |
| Data | Typed **service layer** with a mock implementation | Contract-first. Round 3 adds an `api/` implementation with the same types. | A little more boilerplate now. |
| Scroll reveals | Motion `whileInView` (simple) / GSAP ScrollTrigger (pinned, scrubbed) | Simple reveals stay light; GSAP is only used where it's needed. | Two animation tools to learn (they have a clear split, see design §4.1). |
| Practice camera | Config flag: `webcam` or `video` | The team hasn't decided yet; both are built behind one switch. | Two code paths in `CameraStage`. |

---

## 3. Project structure (modular, feature-based)

```
beyond-silence-web/
├─ docs/                     context.md · design.md · techspec.md
├─ messages/                 en.json · bn.json          (all UI strings)
├─ public/
│  ├─ media/signs/           sign-<id>.mp4 / .webm / .jpg   (team recordings)
│  ├─ media/attempts/        attempt-<id>-<n>.mp4           (video practice mode)
│  └─ images/                team, og-image, illustrations
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx          root: returns children only (next-intl pattern)
│  │  ├─ page.tsx            client redirect → saved locale or /en
│  │  ├─ not-found.tsx
│  │  └─ [locale]/
│  │     ├─ layout.tsx       <html lang>, fonts, Providers
│  │     ├─ (marketing)/
│  │     │  ├─ layout.tsx    MarketingNav + Footer
│  │     │  ├─ page.tsx      Landing
│  │     │  ├─ institutions/page.tsx
│  │     │  ├─ pricing/page.tsx
│  │     │  ├─ impact/page.tsx
│  │     │  └─ about/page.tsx
│  │     └─ app/
│  │        ├─ layout.tsx    AppShell (sidebar, topbar, mobile tab bar)
│  │        ├─ page.tsx      Home dashboard
│  │        ├─ onboarding/page.tsx
│  │        ├─ learn/page.tsx
│  │        ├─ learn/[category]/page.tsx
│  │        ├─ learn/lesson/[id]/page.tsx
│  │        ├─ practice/page.tsx
│  │        ├─ practice/[signId]/page.tsx
│  │        ├─ translate/page.tsx
│  │        ├─ progress/page.tsx
│  │        ├─ teacher/page.tsx
│  │        ├─ settings/page.tsx
│  │        └─ premium/page.tsx
│  ├─ features/              one folder per domain (components + hooks + utils)
│  │  ├─ marketing/          sections/Hero.tsx, Problem.tsx, HowItWorks.tsx, …
│  │  ├─ learn/
│  │  ├─ practice/
│  │  ├─ translate/
│  │  ├─ progress/
│  │  ├─ teacher/
│  │  └─ billing/            plans, pricing, sponsor, pilot form
│  ├─ components/
│  │  ├─ ui/                 shadcn primitives
│  │  ├─ layout/             MarketingNav, Footer, AppSidebar, AppTopbar, MobileTabBar
│  │  ├─ motion/             Reveal, Stagger, PageTransition, CountUp
│  │  └─ common/             SimulatedTag, SdgBadge, LanguageToggle, ThemeToggle, CommandMenu
│  ├─ providers/             Providers.tsx, SmoothScroll.tsx, MotionProvider.tsx
│  ├─ services/              types.ts · index.ts · mock/*.ts   (contract layer)
│  ├─ data/                  categories.ts · signs.ts · plans.ts · classroom.ts · seed.ts
│  ├─ stores/                progress.ts · settings.ts · demo.ts
│  ├─ i18n/                  routing.ts · request.ts · navigation.ts
│  ├─ lib/                   gsap.ts · utils.ts · format.ts · config.ts
│  └─ styles/globals.css     Tailwind + design tokens
├─ LICENSE                   MIT
└─ README.md
```

**Module rule:** a `features/x` folder may import from `components/`, `lib/`,
`services/`, and `stores/`, but **not from another feature**. Shared things move up into
`components/`.

---

## 4. Routing & static export

### 4.1 `next.config.ts`
```ts
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const config: NextConfig = {
  output: 'export',
  images: { unoptimized: true },   // required for static export
  trailingSlash: true,              // safe for any static host
};
export default withNextIntl(config);
```

### 4.2 Static params
- `[locale]/layout.tsx` → `generateStaticParams = () => [{locale:'en'},{locale:'bn'}]`
  and calls `setRequestLocale(locale)`.
- Dynamic routes (`learn/[category]`, `learn/lesson/[id]`, `practice/[signId]`) export
  `generateStaticParams` from the data files, so every page is pre-built.
- **Gotcha:** `generateStaticParams` can't live in a `'use client'` file. Pattern: the
  `page.tsx` stays a server component (params + data), then renders a client
  `<LessonView />` from `features/`.

### 4.3 Root redirect (`src/app/page.tsx`)
A client component reads `localStorage['bs-locale']` (default `'en'`) and calls
`router.replace('/<locale>/')`. It renders a branded loader plus a `<noscript>` link
to `/en/`.

### 4.4 Language toggle
Uses next-intl's `usePathname` + `useRouter` from `i18n/navigation.ts` to swap the
locale while keeping the same page. It saves the choice to `localStorage['bs-locale']`.

---

## 5. Internationalization (EN ⇄ BN)

- **UI strings** live in `messages/en.json` and `messages/bn.json`, namespaced by
  feature (`landing.hero.title`, `practice.feedback.palmOut`, …).
- **Content strings** (sign names, steps, tips, plan names) live in the data files as
  `LocalizedText = { en: string; bn: string }`. They're read with a helper
  `l(text, locale)`.
- **Numbers & dates:** `Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US')` gives
  Bangla digits (১২৩). Same for `DateTimeFormat`.
- **Fonts switch per locale** with a `data-locale` attribute on `<html>`. CSS picks the
  Bangla font stack and the taller line-heights (design §2.4).
- **SplitText gotcha:** **never split Bangla text into characters.** It breaks conjunct
  letters (যুক্তবর্ণ). For `bn`, split by **words** only, or use a simple fade.
- **CI check:** a tiny script, `npm run i18n:check`, fails if any key exists in one
  JSON file but not the other.

---

## 6. Data contracts (contract-first)

These types are the **shared contract** between this mockup and the Round 3 backend.
`architecture.md` will define the API endpoints that return these same shapes.

```ts
// src/services/types.ts
export type Locale = 'en' | 'bn';
export type LocalizedText = Record<Locale, string>;
export type Tier = 'free' | 'premium';

export interface VideoSource { mp4: string; webm?: string; poster: string }

export interface Category {
  id: string;                       // 'daily-use'
  name: LocalizedText;
  icon: string;                     // lucide icon name
  tier: Tier;
  status: 'available' | 'coming-soon';
  signIds: string[];
}

export interface SignStep { text: LocalizedText; cueStartSec: number }

export interface Sign {
  id: string;                       // 'thank-you'  (matches media file name)
  categoryId: string;
  word: LocalizedText;
  media: { front: VideoSource; side?: VideoSource };
  steps: SignStep[];
  commonMistake: LocalizedText;
  memoryTip: LocalizedText;
  difficulty: 1 | 2 | 3;
  tier: Tier;
}

export type FeedbackPart = 'handshape' | 'movement' | 'location' | 'orientation' | 'face';
export interface FeedbackItem { kind: 'good' | 'fix'; part: FeedbackPart; text: LocalizedText }

export interface PracticeResult {
  signId: string;
  score: number;                    // 0–100
  passed: boolean;                  // score >= PASS_THRESHOLD (80)
  feedback: FeedbackItem[];
  simulated: boolean;               // always true in Round 1
}

export interface RecognitionResult {
  signId: string;
  label: LocalizedText;
  confidence: number;               // 0–1
  alternatives: { signId: string; confidence: number }[];
  simulated: boolean;
}

export type SignStatus = 'new' | 'learning' | 'mastered';
export interface SignProgress {
  status: SignStatus; bestScore: number; attempts: number;
  lastPracticedAt?: string; nextReviewAt?: string;   // ISO dates (spaced repetition)
}

export interface Plan {
  id: 'free' | 'premium' | 'institution' | 'sponsor';
  name: LocalizedText;
  priceMonthlyBdt?: number | null;  // null = "Contact us"; placeholders until business.md
  priceYearlyBdt?: number | null;
  features: LocalizedText[];
  highlight?: boolean;
}

export interface Student {
  id: string; name: string; progressPct: number; avgAccuracy: number;
  lastActive: string; status: 'on-track' | 'needs-help' | 'inactive';
}
export interface Classroom {
  id: string; school: string; className: string;
  licensed: boolean; sponsoredSeats?: { count: number; sponsor: string };
  students: Student[]; accuracyTrend: { week: string; avg: number }[];
}
```

### 6.1 Service interfaces
```ts
export interface LessonService {
  listCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | null>;
  getSign(id: string): Promise<Sign | null>;
  listSigns(categoryId?: string): Promise<Sign[]>;
}
export interface PracticeService {
  // Round 1: scripted. Round 3: frames → backend model.
  evaluate(signId: string, attemptNumber: number): Promise<PracticeResult>;
}
export interface TranslateService {
  recognize(): Promise<RecognitionResult>;   // Round 1: cycles demo vocabulary
}
export interface InstitutionService { getClassroom(id: string): Promise<Classroom> }
```
- `services/index.ts` exports the implementation chosen by
  `NEXT_PUBLIC_DATA_SOURCE` (`'mock'` only in Round 1).
- **Mock practice script:** attempt 1 → 62 (2 fixes), attempt 2 → 75 (1 fix),
  attempt ≥ 3 → 88 (passed). A fake 1.2 s "analyzing" delay is shown with a skeleton.
- Mock translate: cycles through the recorded vocabulary, with confidence between 0.84
  and 0.96.

---

## 7. State (Zustand stores)

| Store | Shape (main fields) | Persisted |
|---|---|---|
| `settings` | `theme`, `textScale: 1 \| 1.15 \| 1.3`, `reduceMotion`, `highContrast`, `leftHanded`, `videoSpeed` | ✅ |
| `progress` | `signs: Record<id, SignProgress>`, `streakDays`, `minutesToday`, `dailyGoalMin`, `role`, `onboarded`, `certificates` | ✅ |
| `demo` | `viewAs: 'learner' \| 'teacher'`, `premiumUnlocked` (via code `DEMO2026`) | ✅ |

- `data/seed.ts` fills the demo learner "Rina": 7-day streak, 24 signs touched, some
  history. That way the dashboard is never empty for judges.
- **Settings → "Reset demo"** clears all stores back to the seed.
- **Hydration rule:** persisted values are read after mount (`useHydrated()` hook),
  so the server HTML and the first client render match. No hydration errors.

### 7.1 Config flags (`src/lib/config.ts`)
```ts
export const config = {
  dataSource: process.env.NEXT_PUBLIC_DATA_SOURCE ?? 'mock',
  practiceCameraMode: (process.env.NEXT_PUBLIC_PRACTICE_CAMERA_MODE ?? 'video') as 'webcam' | 'video',
  passThreshold: 80,
  demoSchoolCode: 'DEMO2026',
};
```

---

## 8. Animation architecture

### 8.1 Providers (`src/providers/Providers.tsx`, client)
```
<ThemeProvider attribute="class">            // next-themes
  <MotionProvider>                           // <MotionConfig reducedMotion={reduce ? 'always' : 'user'}>
    <SmoothScroll>                           // Lenis (skipped if reduce motion)
      {children}
      <Toaster />                            // sonner
    </SmoothScroll>
  </MotionProvider>
</ThemeProvider>
```
`reduce` = OS `prefers-reduced-motion` **OR** `settings.reduceMotion`.

### 8.2 GSAP setup (`src/lib/gsap.ts`)
```ts
'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
export { gsap, ScrollTrigger, SplitText, useGSAP };
```
- Always use `useGSAP(() => {...}, { scope: ref })`. It cleans up on unmount and on route
  change.
- Wrap story animations in `gsap.matchMedia()`:
  `'(prefers-reduced-motion: no-preference) and (min-width: 1024px)'` for pinned or
  horizontal sections, with a simple fallback otherwise. Also skip them when
  `settings.reduceMotion` is on.
- Run `ScrollTrigger.refresh()` after `document.fonts.ready` and after hero video
  metadata loads.

### 8.3 Lenis ↔ GSAP sync (`src/providers/SmoothScroll.tsx`)
```tsx
'use client';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

function ScrollTriggerSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export function SmoothScroll({ children, enabled }: { children: React.ReactNode; enabled: boolean }) {
  const lenisRef = useRef<LenisRef>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [enabled]);

  if (!enabled) return <>{children}</>;
  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
```
- Scrollable panels (sidebar, dialogs, command menu, vaul sheets, wide tables) get
  `data-lenis-prevent`.
- On route change, scroll to top with `lenis.scrollTo(0, { immediate: true })`.

### 8.4 Motion building blocks (`components/motion/`)
- `Reveal`: `whileInView` fade + `y: 24 → 0`, `viewport={{ once: true, amount: 0.2 }}`.
- `Stagger`: parent variants with a 60 ms stagger.
- `PageTransition`: an `AnimatePresence` key on the pathname, used in the app shell only.
- `CountUp`: a GSAP ScrollTrigger tween with locale-aware number formatting.
- Shared motion tokens live in `lib/motion.ts` (durations, easings, springs from design §4.2).

---

## 9. Media & camera

### 9.1 `SignVideoPlayer`
- `<video muted loop playsInline preload="metadata" poster=…>` with `<source>` WebM, then MP4.
- Controls: play/pause, speed (`playbackRate` 0.5/0.75/1), mirror (`transform: scaleX(-1)`,
  defaults on when `leftHanded`), front/side tabs.
- `timeupdate` → active step index from `steps[].cueStartSec` → highlights the step.
- Pauses when out of view (IntersectionObserver), to save battery and CPU.

### 9.2 `CameraStage` (Practice + Translate)
- **`video` mode:** plays `/media/attempts/attempt-<signId>-<n>.mp4`.
- **`webcam` mode:** `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })`.
  - Frames are **never processed, stored, or uploaded**. We say so in the UI tooltip and
    the README.
  - Stop all tracks on unmount. Handle `NotAllowedError` → a friendly card + "Use demo
    video instead".
  - Needs HTTPS (Vercel ✓, localhost ✓). iOS needs `playsInline` + `muted`.
- Overlay: an SVG framing guide (head + chest box), a 3-2-1 countdown, a "Recording" pill,
  and an always-on `<SimulatedTag />`.

### 9.3 Text-to-speech (Translate)
`window.speechSynthesis` with the `lang` set to `bn-BD` / `en-US`. Many devices have **no
Bangla voice**. In that case the Speak button shows "Voice not available on this device";
the text card is always visible, so nothing is lost. This is a browser API, not our AI.

---

## 10. Theming & tokens (`styles/globals.css`)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

/* Raw values (full table in design.md §2.1). Light on :root, dark on .dark. */
:root { --background: #F4F3EC; --surface: #FFFFFF; --foreground: #0B1F17;
        --primary: #1A8456; --primary-text: #17784F; --accent: #C8202C; --ring: #1A8456; /* … */ }
.dark { --background: #06120D; --surface: #0E281E; --foreground: #F2F0E8;
        --primary: #2FB27A; --primary-text: #5FD39F; --accent: #D62B36; --ring: #5FD39F; /* … */ }

/* Map every token to a Tailwind utility. Components never use hex. */
@theme inline {
  --color-background: var(--background); --color-surface: var(--surface);
  --color-foreground: var(--foreground); --color-primary: var(--primary);
  --color-primary-text: var(--primary-text); --color-accent: var(--accent); /* … */
  --shadow-card: var(--elevation-card);
  --font-sans: var(--font-inter), var(--font-hind-siliguri), system-ui, sans-serif;
}
html { font-size: calc(100% * var(--text-scale, 1)); }
:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
```
- Fonts come from `next/font/google`: **Inter** (latin, 400–800, `--font-inter`) and
  **Hind Siliguri** (bengali subset only, as the glyph fallback Inter lacks). Both
  `display: 'swap'`.
- Theme: next-themes with `attribute="class"`, `defaultTheme="system"`, `enableSystem`.
- Overlay enter/exit keyframes (`animate-rise-in`, `animate-slide-in-left`, `animate-accordion-down`, …) live in `@theme`.
- `hover` and `active` are redefined with `@custom-variant` so they also match inside a
  `[data-force~="hover|active"]` wrapper. Only the dev kit page (`/[locale]/app/_kit`, folder
  `%5Fkit`) uses this, to show every state side by side. Real hover keeps `(hover: hover)`.
- Nested layouts (`(marketing)/layout.tsx`, `app/layout.tsx`) call `setRequestLocale` themselves:
  layouts render in parallel, and a server component reading the locale without it falls back to
  `headers()`, which breaks the static export.
- The high-contrast setting adds `.hc` to `<html>`: muted text → foreground, and borders →
  border-strong.

---

## 11. Quality budgets

| Area | Target |
|---|---|
| Lighthouse (mobile) | Performance ≥ 85 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO ≥ 90 |
| JS | First-load JS per route ≤ ~200 KB gzipped. Recharts, confetti, cmdk and the camera code are loaded dynamically |
| Media | Sign clips ≤ 1.5 MB each. Only the hero video preloads; others use `preload="metadata"` + poster |
| Accessibility | axe: 0 serious/critical. Full keyboard walkthrough. Visible focus everywhere |
| Responsive | Checked at 360, 390, 768, 1024, 1280, 1536 px. No horizontal scroll (except intentional tables) |
| Errors | 0 console errors, 0 hydration warnings |
| Browsers | Chrome/Edge, Firefox, Safari (iOS), Chrome Android (mid-range phone) |

SEO/meta: per-page `metadata` (title, description, OG image), `lang`/`hreflang` for
en/bn, favicon + app icons, `robots.txt`.

---

## 12. Repo, README & deploy

- **Repo:** new public GitHub repo (created on or after Nov 25). `main` = always
  deployable. Feature branches → PR → merge. Conventional commits
  (`feat(practice): confidence meter`).
- **Deploy:** Vercel (static export). Every PR gets a preview URL. The production URL
  goes in the submission.
- **README must include:**
  - [ ] What Beyond Silence is (learn-first one-liner) + deployed link + video link
  - [ ] "Round 1 = static mockup. **All AI results are simulated.** No backend, no ML
        code. The webcam (if enabled) is never processed or uploaded."
  - [ ] **Full list of libraries/tools** with links + licenses (everything in §1, plus
        fonts, and any AI tools the team used to help write code or docs)
  - [ ] Datasets planned for Round 3 (BdSLW60, BdSLW401) marked as *planned*
  - [ ] How to run: `npm i && npm run dev`, `npm run build`
  - [ ] Project structure + links to `/docs`
  - [ ] Team + roles. MIT license.

---

## 13. Build phases & verification gates

**Moved to `plan.md`.** That file is the single source for phases, tasks, gates, owners
and the schedule (P0 Setup → P1 Design system & shells → P2 Landing → P3 Learner app →
P4 Business & B2B → P5 Polish → P6 Submission). It also holds the **asset policy** for
images and logos (plan.md §4).

---

## 14. Risks & how we handle them

| Risk | Handling |
|---|---|
| Not enough time | Phases ship in order. Phase 3 polish is cut before any Gate 2 item. "Coming soon" cards are fine for extra categories. |
| Recorded clips arrive late | Every `Sign` works with poster-only placeholders. Swap in files by name with no code change. |
| Bangla text overflows buttons/cards | Design every component with BN text from day 1, not at the end. Use `min-w-0` + wrapping, no fixed widths on labels. |
| Lenis conflicts (sticky, modals, nested scroll) | `data-lenis-prevent` on panels. Test sticky video on the lesson page early. |
| Heavy animation on low-end phones | Pin/scrub only at ≥1024 px. Animate only `transform`/`opacity`. Videos pause off-screen. |
| Judges think the AI is real (honesty) | Simulated tag everywhere, plus a README statement. The pitch says the model is built in Round 3. |
| Webcam permission / iOS issues | `video` mode is the default. The webcam is opt-in via the flag, with a fallback card. |
| Rule C2 violation by accident | No ML packages in `package.json`. A reviewer checks dependencies in every PR. |
