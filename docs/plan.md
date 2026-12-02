# Beyond Silence — Build Plan (plan.md)

> **Read this first in every work session.** It says what we're building, how, in what
> order, and how we check each step before moving on.
>
> **Doc order of authority:** the **official rulebook**
> (`docs/Aethermind 2026 Official Rulebook.pdf`) → `context.md` (the what & why) →
> `design.md` (how it looks and behaves) → `techspec.md` (how it's built) → `plan.md` (in
> what order, and how we check it). If two docs disagree, the one earlier in this list
> wins. Fix the later doc; don't work around it.
>
> **Updated:** Dec 3, 2026 (scope trimmed to the rulebook, see §0).
> **Team registration deadline:** Dec 4, 2026 (required before submitting).
> **Round 1 submission deadline:** Dec 5, 2026. The rulebook gives no time of day.
> Confirm it on the submission form and write it here: `____`.
> **Internal code freeze:** Dec 4, 11:59 PM, so Dec 5 is only for links and checks.

---

## 0. Round 1 scope (from the official rulebook, §3 and §5.3)

This section decides **how much we build before Dec 5**. If anything below conflicts
with a later section, this one wins.

### 0.1 What the rules require
| # | Requirement | Rulebook | Owner |
|---|---|---|---|
| 0 | Register the team (2–4 undergrads, at least one STEM member) **by Dec 4** | §1.2, §3.1 | Team lead |
| D1 | Lean Canvas / pitch deck: Google Drive **PDF, ≤ 7 pages**, showing the problem, **how users use the product**, and the **business model**. Access: "Anyone with the link can view". | §3.2 | Pitch lead |
| D2 | Video pitch: public or unlisted YouTube, **≤ 3:00**, following the time plan in 0.3 | §3.2, §3.3 | Pitch lead |
| D3 | Public GitHub repo created **on or after Nov 25**, containing **only the static frontend mockup + docs**. Backend, database, API and AI/ML code before **Dec 11, 12:00 PM** = disqualification. Open-source license (MIT). | §3.2, §5.3, §7.1 | Dev lead |
| D4 | Public deployed link showing a **"basic static frontend mockup"** of the product | §3.2 | Dev lead |
| — | README lists **every AI tool used to help write code** (e.g. Claude Code), plus outside tools and open-source libraries. Any image or video made fully by AI carries a visible label. | §7.2 | Dev lead |

### 0.2 How Round 1 is scored (§3.4)
| Weight | Criterion | Mainly judged from |
|---|---|---|
| 30% | Problem & solution fit (clear, urgent, specific to Bangladesh) | Deck, video, landing |
| 25% | Market research & target audience (**market size, existing alternatives, real user pain, evidence**) | **Deck** |
| 20% | Business model & scalability (revenue model, unit economics, path to scale) | **Deck** |
| 15% | Technical feasibility (buildable in 10 days) & the mockup **"clearly demonstrates the core user flow"** | **Website** + architecture in the video |
| 10% | UN SDG: a specific target number with **measurable indicators** | Deck, landing |

**Takeaway:** about 85% of the marks come mostly from the deck and video. The website's
job is to show the **core learner flow** clearly and to back up the story. The team's
time goes to the deck, video and market research; the site is kept to what the flow needs.

### 0.3 Video time plan (§3.3)
| Time | Part | Content |
|---|---|---|
| 0:00–0:30 | Introduction | Team name, product name, the main problem |
| 0:30–2:25 | How it works & tech | The product (screen recording of the core flow), system architecture, technology |
| 2:25–2:45 | UN SDG | How we help reach Targets 4.5 and 10.2 |
| 2:45–3:00 | Future plan | Launch and growth |

### 0.4 What we build before Dec 5
- **Must (required or directly scored):** landing page (P2, done) · the **core learner
  flow** (P3 core) · README with the AI-tool list · live Vercel deploy · public repo.
- **Should (if time allows, in this order):** a short "existing alternatives" section on
  the landing page (helps the 25% market criterion) · a simple Teacher view (B2B proof) ·
  a short onboarding · Lighthouse and axe checks.
- **Not for Round 1:** separate Institutions, Pricing, Impact and About pages (the
  landing page and the deck cover them), Settings, Premium, the monthly/yearly toggle,
  cross-browser passes. Links to pages we don't build are **hidden**, not left as
  "coming soon".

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

1. **Public site (the pitch):** the landing page, which tells the whole story (problem,
   how it works, who it's for, pricing, SDGs, feasibility). The separate Institutions,
   Pricing, Impact and About pages are **not needed for Round 1** (§0.4).

2. **App mockup (`/app`, the product):** the **core learner flow**: dashboard → Learn →
   Lesson → Practice (simulated AI score) → Translate (simulated) → Progress. Teacher
   view and onboarding only if time allows. Settings and Premium wait until after Round 1.

How each judging criterion is covered: see §0.2.

**What we are NOT building in Round 1:** any backend, database, login, or AI/ML code.
Every "AI" result is scripted and labeled **"Demo: simulated"**.

### Round 1 deliverables (all must be public links; full rules in §0.1)
| # | Deliverable | Owner | Depends on this plan? |
|---|---|---|---|
| D1 | Lean Canvas / Pitch Deck (Google Drive PDF, ≤ 7 pages: problem, how users use it, business model; carries market research) | Pitch lead | Uses screenshots from P3 |
| D2 | Video pitch (YouTube, **≤ 3 min**, time plan in §0.3) | Pitch lead | Uses a screen recording from P5 |
| D3 | GitHub repo (created on/after Nov 25, **static frontend + docs only**, MIT, README lists AI tools) | Dev lead | ✅ This plan |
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
| **P2** | Landing page (the pitch) | Dec 3 | All landing sections, animated, EN+BN ✅ built |
| **P3** | Learner app core (**must**) | Dec 3 → Dec 4 midday | Dashboard → Learn → Lesson → Practice → Translate → Progress |
| **P4** | Extras (**optional**, §0.4 "Should") | Dec 4 afternoon, only if P3 passed | Alternatives section, Teacher view, short onboarding |
| **P5** | Polish & recording (**must, trimmed**) | Dec 4 evening | Hide unbuilt links, phone check, screen recording, screenshots |
| **P6** | Submission (**must**) | Dec 4 night → Dec 5 | README with AI-tool list, final deploy, all 4 links verified |

**Gate rule:** A phase is done only when **every check in its gate passes**. If a check
fails, fix it before starting the next phase. If the schedule slips, cut from the
**"Can cut"** list in each phase, never from the gate.

P2 and P3 can run **in parallel** (different owners) once P1 passes. **P4 never delays
P5 or P6:** if P3 finishes late, skip P4 entirely.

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
- [x] ~~axe on the kit page and the shell~~ moved to P5 "Should" (Dec 3 scope update).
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
- [x] 10 Team: names and roles from `src/data/team.ts` (photos optional, initials shown until then).
- [x] Page metadata + OG image for `/en` and `/bn` (set `NEXT_PUBLIC_SITE_URL` on Vercel so the image link is absolute)
- [x] Every image used is logged in `docs/ASSETS.md` (§4)

**✅ Gate P2**
- [ ] **Story check (read it top to bottom as a judge):** does it answer, in order: *What's the problem? → Why now/why broken? → What's the solution? → Who is it for? → How does it make money? → What's the impact (SDG)? → Can they really build it?* Every answer must be visible without clicking.
- [ ] **R1:** hero headline and "How it works" lead with learning. Translate appears as the third, smaller step.
- [ ] **R3:** no "any sign / full sentence" claims. Stats come only from context.md. No fake logos or testimonials.
- [ ] Pinned/scrubbed sections run smoothly on desktop. On mobile and in reduce-motion they become simple stacked sections with fades. **Nothing is hidden** when animation is off.
- [ ] SplitText splits Bangla by **words only** (no broken conjuncts).
- [ ] Checked at 360 / 768 / 1280 px in EN and BN.
- [ ] Lighthouse (mobile) on `/en/`: Accessibility ≥ 95, Performance ≥ 85 (run in P5).
- [ ] All earlier gates still pass.

**Can cut:** horizontal pin in "How it works" (use a vertical stack), tilt on the dashboard preview.

---

### P3 — Learner app core (must)
**Goal:** the **core user flow** judges click through (rulebook §3.4, 15%), and the
screen recording for the video. Believable, honest, and it updates the progress state.

**Tasks (must)**
- [x] `data/categories.ts` + `data/signs.ts` filled (12 signs: Daily Use 6, Family 4, Food 2 Premium). Steps stay empty until our signers write them. Clips are listed in `src/lib/media.ts` once recorded.
- [x] **Home dashboard** (simplified design.md §6.7): continue lesson, goal ring, practice today, progress, categories, small Translate card last.
- [x] Learn library (category cards with premium lock) + Category page.
- [x] Lesson detail: `SignVideoPlayer` (play/pause, **0.5× / 0.75× / 1×**, mirror), written steps, "Practice this sign" CTA, next lesson. Until a clip exists, the drawn hand moves and the same controls drive it.
- [x] Practice session: `CameraStage` in **`video` mode** (pre-recorded attempt clip or placeholder), countdown, scripted results 62 → 75 → 88 ✓, feedback list, confetti on pass, progress store update. Plus a simple Practice list page (`/app/practice`).
- [x] Translate: vocabulary banner, camera stage, result card (EN+BN, confidence, "Demo: simulated"), "Practice this sign" link.
- [x] Progress: KPI tiles, a simple 7-day streak row, category rings, every sign's status, "Reset demo progress".

**Can cut (P3):** onboarding (moved to P4), Practice hub, side-view tab, cue-point step
highlight, webcam mode (keep the flag, ship `video`), accuracy chart, streak heatmap,
certificates, Translate history/transcript/speech, command-menu sign search.

**✅ Gate P3**
- [ ] **Golden path click-through** (do it in EN, then BN):
      dashboard → Learn → Daily Use → "Thank you" lesson → Practice → 3 attempts → pass + confetti → Progress shows the sign as **mastered** and the KPIs changed → Translate → "Practice this sign" link works.
- [ ] **R3:** the "Demo: simulated" tag is visible on every Practice and Translate result, on mobile too.
- [ ] Feedback always uses icon + text + color (never color alone).
- [ ] Tested at 360 px and on a **real phone** if possible: video plays inline, no horizontal scroll.
- [ ] Reduce motion: no confetti, no smooth scroll.
- [ ] `npm run check` passes. Every dynamic route is pre-rendered for both locales.

---

### P4 — Extras (optional, only after Gate P3 passes)
**Goal:** small additions that help the score, in order of value. Stop wherever time runs
out; P5 and P6 come first.

**Tasks (in this order)**
- [ ] **Existing alternatives** section on the landing page (YouTube videos, the few
      schools, other apps) vs. Beyond Silence. Facts must come from the team's market
      research / the deck, not invented (helps the 25% market criterion).
- [x] Teacher view `/app/teacher` (simple): school header + Licensed badge, KPIs, student
      table, **Sponsored seats** card. Reachable via "Demo as: Teacher" and the landing
      institutions section.
- [ ] Short onboarding (role + goal → `/app`). Not built: "Start learning free" opens `/app` directly.

**Not for Round 1** (after Dec 11 if useful): `/institutions`, `/pricing`, `/impact`,
`/about` as separate pages, Premium page, Settings, monthly ↔ yearly toggle, FAQ,
unit-economics chart. The business model, revenue streams and unit economics live in the
**deck** (D1) and the landing pricing preview.

**✅ Gate P4** (only for what was built)
- [ ] Pitch consistency: pricing, revenue streams and SDG wording on the site **match the deck (D1)**. The pitch lead signs off.
- [ ] Anything built passes the same EN/BN, 360 px and R3 checks as P3.

---

### P5 — Polish & recording (must, trimmed)
**Goal:** nothing looks broken or unfinished to a judge, and the video and deck have
their material.

**Tasks (must)**
- [x] **Hide every link to a page we didn't build** (nav, footer, command menu, mobile
      "More" sheet), and remove or redirect those placeholder routes. No "coming soon" pages
      left for judges to find. (Top-bar and footer links now jump to landing sections.)
- [ ] Swap placeholders for the sign clips + posters that exist (content lead). File sizes ≤ 1.5 MB.
- [x] Fill `src/data/team.ts` (names, roles, optional photos) so the Team section shows.
- [x] Remove or hide the `_kit` page. Remove `console.log`s.
- [ ] Record a **clean screen recording** of the golden path + landing scroll for the video pitch (D2, §0.3).
- [ ] Take screenshots (desktop + mobile, EN + BN) for the deck (D1).

**Should (if time allows):** Bangla copy review by a native speaker · Lighthouse (mobile)
on Landing + Home: Accessibility ≥ 95, Performance ≥ 85 · axe DevTools scan: 0
serious/critical (moved here from P1).

**✅ Gate P5**
- [ ] Widths 360 / 768 / 1280: no layout breaks, no unintended horizontal scroll.
- [ ] Chrome desktop + one real phone.
- [ ] 0 console errors, 0 hydration warnings on the routes we ship.
- [ ] Zero English strings on any `/bn/` page (`i18n:check` + a manual skim).
- [ ] No link leads to a "coming soon" page.

---

### P6 — Submission
**Goal:** all 4 public links work and tell the same story.

**Tasks**
- [x] README complete (techspec §12 checklist; team names and the 3 links still to fill in): one-liner, links, **"All AI results are simulated in Round 1"**, full library/tool list with licenses, datasets marked *planned*, how to run, structure, team, credits → `docs/ASSETS.md`. Fix the outdated font list (we use Inter + Hind Siliguri).
- [x] README **"AI tools used"** section (rulebook §7.2, required): Claude Code (code and copy help). Team adds any other AI tool used for the deck, video, images or audio.
- [ ] Any image or video made fully by AI carries a visible "AI-generated" label (§7.2).
- [ ] `docs/ASSETS.md` complete: every external file has source + license.
- [ ] Final merge to `main` → production deploy on Vercel. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_REPO_URL`.
- [ ] Repo is **public**, created on/after Nov 25, MIT `LICENSE` present. Commit history shows each coder's own account.
- [ ] Deck PDF (D1) and YouTube video (D2) are set to "anyone with the link".

**✅ Gate P6 (final)**
- [ ] The team is registered (deadline Dec 4).
- [ ] Open all 4 links in an **incognito window on a phone**: they work with no login.
- [ ] The repo contains only the frontend + docs: **no backend folders, no database schema, no API integrations, no AI/ML code or model files, no `.env` secrets** (rulebook §5.3, disqualification otherwise).
- [ ] Production site: `/en/` and `/bn/` both work. The golden path works on the live URL.
- [ ] The video is ≤ 3:00 and follows §0.3. The deck is ≤ 7 pages and shows the problem, how users use the product, and the business model.
- [ ] The links are pasted into the submission form and double-checked by a second person.

---

## 7. Daily schedule (target)

| When | Site work | Team work (deck, video, research) | Checkpoint |
|---|---|---|---|
| **Dec 2** evening | P0 → P1 | — | ✅ done |
| **Dec 3** | P2 ✅ → start P3 | Market research (size, alternatives, user pain), deck draft, **record sign clips** | P2 built |
| **Dec 4** morning–midday | Finish P3 | **Register the team**, deck, video script | Gate P3 by midday |
| **Dec 4** afternoon | P4 extras (optional) | Deck final | — |
| **Dec 4** evening | P5 | Screen recording → video edit | Gate P5 |
| **Dec 4** night | P6: README, deploy, link checks | Upload video, export deck PDF | Gate P6, code freeze 11:59 PM |
| **Dec 5** | Fixes only | Submit all 4 links | Submitted |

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
| P1 Design system & shells | ✅ Done | ✅ (axe scan moved to P5 "Should") | Cut: cursor-follow glow on buttons. Placeholder pages for every nav link; unbuilt ones get hidden in P5. |
| P2 Landing | 🟡 Built | 🟡 Checked at 360/768/1280, EN+BN, light/dark, reduce motion. Open: Lighthouse run (P5), team data (P5), hero clip, stats source (context.md) | Cut: horizontal pin, dashboard tilt. |
| P3 Learner app core | ✅ Built | 🟡 Golden path checked in the browser (EN desktop; BN at 360 px), no horizontal scroll at 360 px. Open: real-phone test | Cut: onboarding, side view, cue points, webcam, charts, heatmap, certificates, translate extras, sign search. |
| P4 Extras (optional) | 🟡 Teacher view built | — | Alternatives section needs the team's market research. Onboarding skipped. Institutions/Pricing/Impact/About pages, Premium, Settings dropped for Round 1. |
| P5 Polish & recording | 🟡 Links hidden, kit removed | ⬜ | Open: sign clips, team data, screen recording, screenshots, Lighthouse/axe. |
| P6 Submission | 🟡 README written | ⬜ | Open: links + team in README, Vercel env vars, deploy, push (on the team's go). |

### Open decisions
| Decision | Options | Owner | Decide by |
|---|---|---|---|
| Practice camera mode | **`video`** (decided Dec 3: webcam mode is cut for Round 1) | Team | ✅ |
| Final prices (BDT) | from business.md; must match the deck | Pitch lead | Dec 4 |
| Official submission time | The rulebook says Dec 5 with no time. Check the submission form or ask the organizers. | Team lead | Dec 3 |
| Team registration | Required by **Dec 4** before submitting | Team lead | Dec 4 |
| Statistics on the site (1.7M+ deaf, ~7 schools) | Confirm against `context.md` / sources and cite them in the deck | Pitch lead | Dec 4 |
| Existing Beyond Silence logo/colors to reuse? | **Use the team's existing logo** (`logo.jpg`, added Dec 3). It replaced the temporary SVG mark. | Design | Dec 3 (P1) |

---

## 10. After Round 1 (so we don't paint ourselves into a corner)

- **Dec 9:** Top 50 announced. No team member changes after this (rulebook §1.3).
- **Round 2 (Dec 9, 12:00 PM → Dec 11, 11:59 AM):** finalist fee (1,500 / 2,000 /
  2,500 BDT for 2 / 3 / 4 members) via bKash or bank, then the confirmation form with the
  TrxID. Only the **first 40** to confirm get a build slot. No refunds.
- **Round 3 build (Dec 11–20):** add an `api/` implementation of the same service
  interfaces, calling a fresh FastAPI backend. Real webcam frames → landmarks → model →
  `PracticeResult` / `RecognitionResult`. Static export is removed or kept for the
  marketing pages only. Commits on **≥ 8 of the 10 days**, from every coder's own account.
- **Demo Day (Dec 21, BRAC University):** at least **2 members present** or the team is
  disqualified. Code freeze 2:00 PM. 20-minute slot: 8 min live demo, 5 min business
  pitch, 5 min Q&A. Scoring: working product 35%, business model 30%, AI 15% (no basic
  "prompt wrapper"), problem/SDG 10%, presentation 10%. The Institutions/Pricing/Impact
  pages dropped from Round 1 can be built then if they help the business pitch.
- A separate `architecture.md` and `business.md` will be written before Dec 11.
