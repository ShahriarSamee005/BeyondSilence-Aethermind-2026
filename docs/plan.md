# Beyond Silence — Build Plan (plan.md)

> **Read this first in every work session.** It says what we're building, how, in what
> order, and how we check each step before moving on.
>
> **Doc order of authority:** `context.md` (the what & why) → `design.md` (how it looks
> and behaves) → `techspec.md` (how it's built) → `plan.md` (in what order, and how we
> check it). If two docs disagree, the one earlier in this list wins. Fix the later doc;
> don't work around it.
>
> **Today:** Dec 2, 2026. **Round 1 deadline:** Dec 5, 2026.
> **Internal code freeze:** Dec 5, 12:00 PM (or 6 hours before the official cut-off,
> whichever is earlier). Confirm the exact official submission time and write it here: `____`.

---

## 1. What we are building (the short version)

**Beyond Silence** is an AI-powered platform to **learn and practice Bangla Sign
Language (BdSL)**, with real-time sign → text/voice **translation** as a supporting
feature. Learning is the hero, and translation is the "graduation" use of what you learned.

**The problem:** ~1.7M+ Bangladeshis are profoundly deaf. BdSL is an official language,
but only ~7 schools teach it. So families, teachers and employers never learn it, and
there's no way for a self-learner to check whether they're signing correctly.

**For Round 1 we are building:** a **static Next.js web app mockup**, with a full desktop
dashboard and fully responsive mobile, in **English + Bangla**. It has two parts:

1. **Public site (the pitch):** landing page, For Institutions, Pricing, Impact, About.
   This carries the story that scores 85% of Round 1:

   | Judging criterion | Weight | Where it lives |
   |---|---|---|
   | Problem & solution fit | 30% | Landing (problem, how it works) |
   | Market & target audience | 25% | Landing (who it's for), Institutions |
   | Business model & scalability | 20% | Institutions, Pricing, in-app Premium/Teacher |
   | Tech feasibility & mockup | 15% | The app mockup + "Built to be real" section |
   | UN SDG alignment (4.5, 10.2) | 10% | Landing + Impact |

2. **App mockup (`/app`, the product):** onboarding, dashboard, Learn, Lesson, Practice
   (simulated AI score), Translate (simulated), Progress, Teacher view, Settings, Premium.

**What we are NOT building in Round 1:** any backend, database, login, or AI/ML code.
Every "AI" result is scripted and labeled **"Demo: simulated"**.

### Round 1 deliverables (all must be public links)
| # | Deliverable | Owner | Depends on this plan? |
|---|---|---|---|
| D1 | Lean Canvas / Pitch Deck (Google Drive PDF, ≤ 7 pages, shows business model) | Pitch lead | Uses screenshots from Phase 3–4 |
| D2 | Video pitch (YouTube, **≤ 3 min**) | Pitch lead | Uses a screen recording from Phase 5 |
| D3 | GitHub repo (created on/after Nov 25, **static frontend + docs only**) | Dev lead | ✅ This plan |
| D4 | Deployed static frontend mockup (Vercel) | Dev lead | ✅ This plan |

---

## 2. How we are building it (the short version)

| Layer | Choice (details in techspec.md) |
|---|---|
| Framework | Next.js App Router + TypeScript, `output: 'export'` (pure static) |
| Styling | Tailwind CSS v4, design tokens from design.md §2, shadcn/ui (Radix) |
| Animation | **GSAP + ScrollTrigger** (scroll storytelling) · **Motion / Framer Motion** (UI interactions) · **Lenis** (smooth scroll, synced to GSAP) |
| Language | `next-intl`, routes `/en/...` and `/bn/...` |
| State | Zustand + localStorage, seeded demo learner "Rina" |
| Data | Typed contracts in `services/types.ts` + mock services (swapped for FastAPI in Round 3) |
| Extras | lucide-react, recharts, cmdk, embla, vaul, sonner, canvas-confetti, next-themes |
| Hosting | Vercel (static). Preview URL per PR |

### Non-negotiable rules (check at every gate)
- **R1 Learn first.** Learn → Practice → Translate, in that order, everywhere. Translate
  is visibly secondary (smaller, last).
- **R2 Static only.** No server code, no ML packages, no model files. `npm run build`
  must produce `out/`.
- **R3 Honest.** Every AI output shows the "Demo: simulated" tag. No claims of "any
  sign" or "full sentences". Projections are labeled "Pilot targets" or "Illustrative".
- **R4 Accessible.** Visual-first, contrast passes, keyboard works, reduce-motion works.
- **R5 Bilingual.** No English text left on a Bangla page.
- **R6 Fresh code.** Nothing copied from the old Beyond Silence repo.
- **R7 Assets are licensed and logged.** See §4.

---

## 3. Team & ownership

Fill in names. Split by feature folder to avoid merge conflicts (techspec §3).

| Role | Name | Owns |
|---|---|---|
| Dev lead | `____` | Phase 0, app shell, deploy, final merge, README |
| Marketing/story dev | `____` | `features/marketing`, landing + public pages, GSAP sections |
| App dev | `____` | `features/learn`, `features/practice`, `features/translate`, `CameraStage`, `SignVideoPlayer` |
| Business/B2B dev | `____` | `features/billing`, `features/teacher`, `features/progress`, Institutions/Pricing/Impact |
| Content lead | `____` | Sign recordings, sign steps/tips (EN+BN), `bn.json` review, team photos, `ASSETS.md` |
| Pitch lead | `____` | D1 deck, D2 video, copy consistency between pitch and site |

Every coder commits from **their own GitHub account**. Small commits, conventional
messages (`feat(learn): category cards`).

---

## 4. Asset policy (images, logos, icons, illustrations)

Claude (and the team) **may download images, logos and illustrations from the web**, but
only under these rules. Every external file must be logged in **`docs/ASSETS.md`**.

### 4.1 Allowed sources
| Type | Allowed sources | Notes |
|---|---|---|
| Photos | Unsplash, Pexels, Pixabay (their free licenses), **the team's own photos** | Prefer our own photos wherever possible. Credit anyway. |
| Illustrations | unDraw, Open Peeps, Humaaans, Storyset, or other free-license sets | Recolor to our green palette where the license allows. |
| Icons | lucide-react (already a dependency), custom SVGs we draw | Keep one stroke style. |
| SDG icons | Official UN SDG icons (sdgs.un.org) | Follow the UN usage guidelines: don't change the icon, informational use only, never imply UN endorsement. |
| Fonts | Google Fonts via `next/font` | Already in techspec. |
| Our logo | **The team's existing logo** (`logo.jpg` in the repo root; PNG sizes in `public/brand/`) | Don't redraw or recolour it. Make new sizes from `logo.jpg`. |

### 4.2 Not allowed
- ❌ Images from Google Images, Pinterest, news sites, or anywhere without a clear free license.
- ❌ **Stock photos of people signing.** Almost all stock sign-language photos show ASL
  or other languages, not BdSL. Showing the wrong sign language to Bangladeshi judges
  hurts credibility. Every image that shows a sign must be **our own recording or photo**.
- ❌ Photos of public figures, or of any real person without their consent.
- ❌ **Fake partner or customer logos** ("Trusted by…", "Partners") and **fake
  testimonials or reviews**. We have no partners yet, so we don't show any.
- ❌ Third-party logos (BRAC University, BUCC, Aethermind, Leading University, NGOs)
  used in a way that suggests partnership or endorsement. The only allowed use is a plain
  footer credit like "Built for Aethermind 2026 — BRAC University Computer Club". If you're
  unsure, use text instead of the logo.

### 4.3 How to add an asset
1. Download it into `public/images/<area>/` (e.g. `public/images/landing/`).
2. Convert to **WebP or AVIF**. Max width 1920 px for hero images, 1200 px otherwise. Aim for ≤ 250 KB.
3. Add a row to `docs/ASSETS.md`:

   | File | Used on | Source URL | Author | License | Date added |
   |---|---|---|---|---|---|

4. Write meaningful `alt` text in EN and BN (or `alt=""` if it's purely decorative).
5. The README "Credits" section links to `docs/ASSETS.md`.

---

## 5. Phase overview

| Phase | Name | When | Output |
|---|---|---|---|
| **P0** | Setup & foundations | Dec 2, evening | Repo, config, tokens, providers, i18n, deploy pipeline |
| **P1** | Design system & app shells | Dec 2 night → Dec 3 morning | UI kit, layouts, nav (desktop + mobile), command menu skeleton |
| **P2** | Landing page (the pitch) | Dec 3 | All 12 landing sections, animated, EN+BN |
| **P3** | Learner app core | Dec 3 night → Dec 4 | Onboarding → Dashboard → Learn → Lesson → Practice → Translate → Progress |
| **P4** | Business & B2B | Dec 4 | Institutions, Pricing, Impact, About, Teacher view, Premium, Settings |
| **P5** | Polish, accessibility, performance | Dec 4 night → Dec 5 morning | All quality budgets met, final content, screen recording |
| **P6** | Submission | Dec 5, before freeze | README, ASSETS, final deploy, all 4 links verified |

**Gate rule:** A phase is done only when **every check in its gate passes**. If a check
fails, fix it before starting the next phase. If the schedule slips, cut from the
**"Can cut"** list in each phase, never from the gate.

P2 and P3 can run **in parallel** (different owners) once P1 passes.

---

## 6. Phases in detail

### P0 — Setup & foundations
**Goal:** an empty but fully wired project, live on Vercel.

**Tasks**
- [ ] Create a new public GitHub repo `beyond-silence-web` (date ✓ after Nov 25). Add MIT `LICENSE`.
- [ ] `create-next-app` (TypeScript, App Router, ESLint, `src/`), Tailwind v4, Prettier + Tailwind plugin, `eslint-plugin-jsx-a11y`.
- [ ] `next.config.ts`: `output: 'export'`, `images.unoptimized`, `trailingSlash`, next-intl plugin (techspec §4.1).
- [ ] Folder structure exactly as in techspec §3. Copy `context.md`, `design.md`, `techspec.md`, `plan.md` into `docs/`. Create an empty `docs/ASSETS.md` with the table header.
- [ ] Design tokens in `styles/globals.css` (techspec §10), light + dark + high-contrast class.
- [ ] Fonts via `next/font`: Inter (400–800), with Hind Siliguri as the Bengali glyph fallback.
- [ ] next-intl static setup: `[locale]` layout, `generateStaticParams` (en, bn), `messages/en.json` + `bn.json`, root `/` client redirect, `LanguageToggle`.
- [ ] Providers: next-themes, MotionConfig (reduce motion), Lenis ↔ GSAP sync (techspec §8.3), sonner.
- [ ] `lib/gsap.ts`, `lib/motion.ts` (tokens), `lib/config.ts` (flags).
- [ ] `services/types.ts` (all contracts from techspec §6) + empty mock services + `services/index.ts`.
- [ ] Zustand stores (`settings`, `progress`, `demo`) with persist + `useHydrated()` + `data/seed.ts`.
- [ ] npm scripts: `dev`, `build`, `lint`, `typecheck` (`tsc --noEmit`), `i18n:check`.
- [ ] Connect the repo to Vercel. Add `NEXT_PUBLIC_DATA_SOURCE=mock` and `NEXT_PUBLIC_PRACTICE_CAMERA_MODE=video`.

**✅ Gate P0**
- [ ] `npm run lint && npm run typecheck && npm run i18n:check && npm run build` all pass. `out/` exists.
- [ ] `package.json` has **no** AI/ML or backend packages (R2).
- [ ] The Vercel URL opens `/` → redirects to `/en/`. `/bn/` loads with the Bangla font.
- [ ] The language toggle switches language and **keeps the same page**. The choice is remembered after a reload.
- [ ] Dark mode toggles with no white flash on reload.
- [ ] A test page taller than the screen scrolls smoothly (Lenis). With OS "reduce motion" on, the scroll is native.
- [ ] No console errors, no hydration warnings.

**Can cut:** nothing. P0 is the foundation.

---

### P1 — Design system & app shells
**Goal:** every shared component and both layouts are ready, so pages are just assembly.

**Tasks**
- [x] shadcn primitives restyled with our tokens: Button (primary/secondary/ghost/outline/destructive), Card, Badge, Chip, Tabs, Dialog, Sheet, Tooltip, Accordion, Switch, Select, Input, Progress, Avatar, Skeleton.
- [x] Global focus ring, `SkipLink`, 44 px minimum tap targets.
- [x] Motion building blocks: `Reveal`, `Stagger`, `PageTransition`, `CountUp`.
- [x] Shared components: `SimulatedTag`, `SdgBadge`, `ProgressRing`, `ConfidenceMeter`, `KpiTile`, `StreakChip`, `ThemeToggle`, `DemoRoleSwitch`.
- [x] **Marketing layout:** `MarketingNav` (sticky, shrinks after scroll, mobile full-screen menu) + `Footer`.
- [x] **App layout:** `AppSidebar` (full ↔ icon rail, state remembered), `AppTopbar` (search, streak, EN|বাং, theme, Demo as, avatar), `MobileTabBar` + `MoreSheet` (vaul).
- [x] `CommandMenu` skeleton (⌘K / Ctrl K opens, lists all pages).
- [x] Our **logo** (the team's `logo.jpg`) as favicon (`src/app/icon.png`), apple-touch icon (`src/app/apple-icon.png`), web manifest (`src/app/manifest.ts`) and the nav/sidebar mark.
- [x] A hidden dev page `/[locale]/app/_kit` showing every component in every state (remove or hide before P6).

**✅ Gate P1**
- [x] The kit page shows every component in default / hover / focus / active / disabled / loading states, in **light and dark**.
- [x] Nav order in the sidebar, tab bar and command menu: **Home, Learn, Practice, Translate, Progress** (R1).
- [x] App shell checked at **360, 768, 1024, 1280, 1536 px**: bottom tabs < 768, rail 768–1023, sidebar ≥ 1024.
- [x] Keyboard: Tab reaches every nav item with a visible focus ring. ⌘K opens and Esc closes the command menu.
- [x] Bangla mode: no clipped or overflowing labels in nav or buttons.
- [ ] axe on the kit page and the shell: 0 serious/critical issues.
- [x] All P0 checks still pass.

**Can cut:** the cursor-follow glow on buttons, sidebar collapse animation polish.

---

### P2 — Landing page (the pitch)
**Goal:** the 12 landing sections from design.md §6.1, telling the full story in EN + BN.

**Tasks**
- [x] 1 Hero (learning-first headline, camera frame, floating score card, two CTAs). ⚠️ Shows a drawn hand (tracked points) until the team sign clip is recorded.
- [x] 2 Problem (pinned, count-up 1.7M+ / ~7 schools, grey → warm transition)
- [x] 3 Why learning is broken (3 cards)
- [x] 4 How it works: Learn → **Practice (biggest)** → Translate. Cut: horizontal pin (responsive grid instead). Previews are live mini mockups, not screenshots.
- [x] 5 Who it's for (role cards)
- [x] 6 For institutions teaser (mini teacher dashboard preview, labelled demo data). Cut: tilt.
- [x] 7 Pricing preview (reads from `data/plans.ts`) + Sponsor strip
- [x] 8 Impact & SDGs (4.5 + 10.2, indicators)
- [x] 9 Built to be real (pipeline line-draw, honest vocabulary note)
- [x] 11 Final CTA · 12 Footer (license, GitHub link via `NEXT_PUBLIC_REPO_URL`, EN/বাং)
- [ ] 10 Team: built, but hidden until `src/data/team.ts` has the real names, roles and photos.
- [x] Page metadata + OG image for `/en` and `/bn` (set `NEXT_PUBLIC_SITE_URL` on Vercel so the image link is absolute)
- [x] Every image used is logged in `docs/ASSETS.md` (§4)

**✅ Gate P2**
- [ ] **Story check (read it top to bottom as a judge):** does it answer, in order: *What's the problem? → Why now/why broken? → What's the solution? → Who is it for? → How does it make money? → What's the impact (SDG)? → Can they really build it?* Every answer must be visible without clicking.
- [ ] **R1:** hero headline and "How it works" lead with learning. Translate appears as the third, smaller step.
- [ ] **R3:** no "any sign / full sentence" claims. Stats come only from context.md. No fake logos or testimonials.
- [ ] Pinned/scrubbed sections run smoothly on desktop. On mobile and in reduce-motion they become simple stacked sections with fades. **Nothing is hidden** when animation is off.
- [ ] SplitText splits Bangla by **words only** (no broken conjuncts).
- [ ] Checked at 360 / 768 / 1280 px in EN and BN.
- [ ] Lighthouse (mobile) on `/en/`: Accessibility ≥ 95, Performance ≥ 85.
- [ ] All earlier gates still pass.

**Can cut:** horizontal pin in "How it works" (use a vertical stack), tilt on the dashboard preview.

---

### P3 — Learner app core
**Goal:** a complete, believable learner journey that updates the progress state.

**Tasks**
- [ ] `data/categories.ts` + `data/signs.ts` filled (12–18 signs; poster placeholders allowed until clips arrive). Mock `LessonService`.
- [ ] Onboarding (3 steps → confetti → `/app`), saves the role, goal and accessibility choices.
- [ ] **Home dashboard** in the design.md §6.7 layout: continue lesson, goal ring, practice today, sign of the day, weekly chart, categories carousel, small Translate card last.
- [ ] Learn library (filter chips, search EN/BN, category cards with premium lock) + Category page.
- [ ] Lesson detail: `SignVideoPlayer` (speed, mirror, front/side, cue-point step highlight), steps, mistake, tip, "Practice this sign" CTA, next lesson. Sticky video + CTA on mobile.
- [ ] Practice hub (due for review, quick drill, weak signs).
- [ ] Practice session: `CameraStage` (`video` mode working; `webcam` mode behind the flag with a permission-denied fallback), countdown, scripted results 62 → 75 → 88 ✓, feedback list, attempt timeline, confetti on pass, progress store update.
- [ ] Translate: vocabulary banner, camera stage, result card (EN+BN, confidence, Speak with no-voice fallback, copy), transcript chips, history, "Practice this sign" link.
- [ ] Progress: KPI tiles, accuracy line chart, streak heatmap, category rings, certificates (1 earned, 1 locked).
- [ ] Command menu searches signs and lessons in EN + BN.

**✅ Gate P3**
- [ ] **Golden path click-through** (do it in EN, then BN):
      onboarding → dashboard → Learn → Daily Use → "Thank you" lesson → Practice → 3 attempts → pass + confetti → Progress shows the sign as **mastered** and the KPIs changed → Translate → "Practice this sign" link works.
- [ ] Settings → Reset demo brings back the seeded state.
- [ ] **R3:** the "Demo: simulated" tag is visible on every Practice and Translate result, on mobile too.
- [ ] Feedback always uses icon + text + color (never color alone).
- [ ] Keyboard-only run of the golden path works.
- [ ] Tested on a **real phone** (Chrome Android or iOS Safari): video plays inline, bottom sheet works, no horizontal scroll.
- [ ] Reduce motion: no confetti, no smooth scroll, the meters jump straight to their value.
- [ ] `npm run build` still passes. Every dynamic route is pre-rendered for both locales.

**Can cut:** side-view tab, the webcam mode (keep the flag, ship `video`), the streak heatmap (use a simple 7-day row).

---

### P4 — Business & B2B
**Goal:** the business model and SDG story are impossible to miss (20% + 10% of the score).

**Tasks**
- [ ] `/institutions`: hero + "Request a pilot" form (toast only), who we serve, what institutions get, **4 revenue-stream tiles (B2B marked "Main revenue")**, unit-economics chart (labeled *Illustrative*), pilot steps, FAQ.
- [ ] `/pricing`: Free / Premium / Institution / Sponsor-a-learner, monthly ↔ yearly toggle, comparison table. Prices come from `data/plans.ts` (placeholders until business.md is done).
- [ ] `/impact`: SDG 4.5 + 10.2 in plain words, indicator cards labeled **"Pilot targets"**, the problem → solution → outcome chain.
- [ ] `/about`: team, mission, roadmap (Round 1 → Round 3 build → pilot → sentence-level research), open-source list.
- [ ] Teacher view `/app/teacher`: school header + Licensed badge, KPIs, sortable student table, "Assign lesson" dialog, class trend chart, **Sponsored seats** card. Reachable via "Demo as: Teacher".
- [ ] Premium `/app/premium`: plan comparison + "Get it through your school" code (`DEMO2026` unlocks).
- [ ] Settings: Profile · Language · Appearance · **Accessibility** · Plan.

**✅ Gate P4**
- [ ] **Business model visible in 4 places:** landing pricing preview, `/institutions`, `/pricing`, in-app (premium locks + Teacher view + sponsor card + school code).
- [ ] All 4 revenue streams from context.md §8 appear with the same names: Freemium, B2B licensing (primary), NGO/CSR/donor, Government partnerships. The unit-economics message ("made once, near-zero cost per extra learner") is visible.
- [ ] SDG 4.5 and 10.2 appear on the landing page and `/impact`, with the 4 indicators from context.md §9.
- [ ] Pitch consistency: pricing, revenue streams and SDG wording **match the deck (D1)**. The pitch lead signs off.
- [ ] "Demo as" switch moves between the learner and teacher views in one click.
- [ ] Settings → Accessibility switches really change the UI (text size, high contrast, reduce motion, left-handed mirror).
- [ ] All earlier gates still pass.

**Can cut:** the About page (fold the team into the landing page), the FAQ, the trend chart in the Teacher view.

---

### P5 — Polish, accessibility, performance
**Goal:** it feels finished and passes every budget in techspec §11.

**Tasks**
- [ ] Swap every placeholder for the final sign clips + posters (content lead). Check file sizes ≤ 1.5 MB.
- [ ] Full **Bangla copy review** by a native speaker (natural, warm, not machine-sounding).
- [ ] Microcopy pass against design.md §1 (warm, never blaming).
- [ ] Empty, loading and error states on every screen.
- [ ] Performance: dynamic imports (recharts, confetti, cmdk, camera), image sizes, video preload rules, pause off-screen videos.
- [ ] Remove or hide the `_kit` page. Remove `console.log`s.
- [ ] Record a **clean screen recording** of the golden path + landing scroll for the video pitch (D2).
- [ ] Take screenshots (desktop + mobile, EN + BN) for the deck (D1).

**✅ Gate P5**
- [ ] Lighthouse (mobile) on Landing, Home, Practice: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90.
- [ ] axe: 0 serious/critical issues on every route.
- [ ] Widths 360 / 390 / 768 / 1024 / 1280 / 1536: no layout breaks, no unintended horizontal scroll.
- [ ] Browsers: Chrome, Firefox, Safari/iOS, Chrome Android.
- [ ] 0 console errors, 0 hydration warnings on every route.
- [ ] Zero English strings on any `/bn/` page (`i18n:check` + a manual skim).
- [ ] design.md §10 "Definition of done": every box checked.

**Can cut:** the cross-browser pass on Firefox (keep Chrome + mobile Safari).

---

### P6 — Submission
**Goal:** all 4 public links work and tell the same story.

**Tasks**
- [ ] README complete (techspec §12 checklist): one-liner, links, **"All AI results are simulated in Round 1"**, full library/tool list with licenses, AI tools used to help build, datasets marked *planned*, how to run, structure, team, credits → `docs/ASSETS.md`.
- [ ] `docs/ASSETS.md` complete: every external file has source + license.
- [ ] Final merge to `main` → production deploy on Vercel.
- [ ] Repo is **public**. Commit history shows each coder's own account.
- [ ] Deck PDF (D1) and YouTube video (D2) are set to "anyone with the link".

**✅ Gate P6 (final)**
- [ ] Open all 4 links in an **incognito window on a phone**: they work with no login.
- [ ] The repo contains only the frontend + docs (no backend folders, no model files, no `.env` secrets).
- [ ] Production site: `/en/` and `/bn/` both work. The golden path works on the live URL.
- [ ] The video is ≤ 3:00. The deck is ≤ 7 pages and shows the business model.
- [ ] The links are pasted into the submission form and double-checked by a second person.

---

## 7. Daily schedule (target)

| When | Phase work | Checkpoint |
|---|---|---|
| **Dec 2** evening | P0 → start P1 | Gate P0 passed before sleeping |
| **Dec 3** morning | Finish P1 | Gate P1 by noon |
| **Dec 3** afternoon–night | P2 (marketing dev) ∥ P3 start (app dev) ∥ P4 data + pages start (business dev) ∥ recordings (content lead) | Gate P2 by night |
| **Dec 4** | Finish P3 ∥ P4 | Gate P3 by afternoon, Gate P4 by night |
| **Dec 4** night → **Dec 5** morning | P5 | Gate P5 |
| **Dec 5** before freeze | P6 | Gate P6 → submit |

**Daily stand-up (10 min, morning + night):** what passed, what's blocked, what to
cut. Update §9 below.

---

## 8. Working rules for every Claude / Claude Code session

1. **Read** `docs/context.md`, `docs/design.md`, `docs/techspec.md`, and this file before starting.
2. **Work only on the current phase.** Don't start the next phase's tasks early.
3. **Diagnose before fixing.** When something breaks, find and explain the cause first, then change code. No blind edits.
4. **Follow the contracts.** Use the types in `services/types.ts`. If a type needs to change, update techspec.md §6 in the same commit.
5. **No new dependencies** beyond techspec §1 without writing down why (in the PR description and techspec).
6. **Never add AI/ML, backend, or database code** (R2), and never copy code from the old Beyond Silence repo (R6).
7. **Assets:** follow §4 (allowed sources only, log in `ASSETS.md`, no stock photos of signing, no fake logos/testimonials).
8. **All text through i18n.** No hard-coded UI strings. Add the EN and BN keys together.
9. **End every session with a gate report:** a list of the gate checks with ✅/❌, the commands run and their output summary, plus what's left.
10. If docs disagree or something is unclear, **stop and ask** instead of guessing.

---

## 9. Status tracker

Update this at every stand-up.

| Phase | Status | Gate passed | Notes / cuts made |
|---|---|---|---|
| P0 Setup | ✅ Done | ✅ | Brand palette + Inter applied after the gate (Dec 3). |
| P1 Design system & shells | 🟡 Built | 🟡 All checks pass except axe (run with the axe DevTools extension) | Cut: cursor-follow glow on buttons. Placeholder pages for every nav link until P2–P4. |
| P2 Landing | 🟡 Built | 🟡 Checked at 360/768/1280, EN+BN, light/dark, reduce motion. Open: Lighthouse run, team data, hero clip, stats source (context.md) | Cut: horizontal pin, dashboard tilt. |
| P3 Learner app | ⬜ | ⬜ | |
| P4 Business & B2B | ⬜ | ⬜ | |
| P5 Polish | ⬜ | ⬜ | |
| P6 Submission | ⬜ | ⬜ | |

### Open decisions
| Decision | Options | Owner | Decide by |
|---|---|---|---|
| Practice camera mode | `video` (default) / `webcam` | Team | Dec 4 (P3) |
| Final prices (BDT) | from business.md | Pitch lead | Dec 4 (P4) |
| Official submission time | — | Team lead | Today |
| Existing Beyond Silence logo/colors to reuse? | **Use the team's existing logo** (`logo.jpg`, added Dec 3). It replaced the temporary SVG mark. | Design | Dec 3 (P1) |

---

## 10. After Round 1 (so we don't paint ourselves into a corner)

- **Round 3 build (Dec 11–20):** add an `api/` implementation of the same service
  interfaces, calling a fresh FastAPI backend. Real webcam frames → landmarks → model →
  `PracticeResult` / `RecognitionResult`. Static export is removed or kept for the
  marketing pages only. Commits on **≥ 8 of the 10 days**, from every coder's own account.
- **Demo Day (Dec 21):** working product 35%, business model 30%, AI 15%, problem/SDG
  10%, presentation 10%. The business pages built in P4 carry over unchanged.
- A separate `architecture.md` and `business.md` will be written before Dec 11.
