# Beyond Silence

**Learn and practice Bangla Sign Language (BdSL) with an AI coach, then use what you learned to
talk with anyone.** Learning comes first; sign → text translation is the supporting feature.

Built for **Aethermind 2026** (BRAC University Computer Club), Edtech track.

|             |                                                   |
| ----------- | ------------------------------------------------- |
| Live mockup | _add the Vercel production URL before submitting_ |
| Video pitch | _add the YouTube link before submitting_          |
| Pitch deck  | _add the Google Drive PDF link before submitting_ |

> **Round 1 = static frontend mockup. All AI results are simulated.**
> Every practice score, feedback tip and translation is scripted and labeled
> "Demo: simulated". There is no backend, no database, no API, no login and no AI/ML code
> in this repository. No camera is opened: the practice and translate screens play a demo
> video (or a drawn hand) instead.

## What you can try

The core learner flow, in English and বাংলা, on desktop and phone:

1. **Home** (`/en/app/`): continue your lesson, daily goal, signs to practice today.
2. **Learn** → **Daily Use** → **Thank you**: the sign video at 0.5× / 0.75× / 1×, mirrored if
   you like.
3. **Practice this sign**: three attempts score 62% → 75% → 88% (passed) with tips each time.
4. **Progress**: the sign is now _Mastered_ and the numbers have changed.
5. **Translate**: recognizes a word from the lesson vocabulary and links back to practice.
6. **Teacher view** (or "Demo as: Teacher"): how a school or NGO tracks its learners
   (fictional demo data).

Progress is saved in your browser (localStorage). "Reset demo progress" on the Progress page
starts over.

## AI tools used

As the rulebook asks (§7.2), here is every AI tool that helped make this project:

| Tool                                                      | What it helped with                                                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [Claude Code](https://claude.com/claude-code) (Anthropic) | Writing and reviewing the frontend code, the English and Bangla UI text, and the project docs in `docs/` |

_Team: add any other AI tool you used for the deck, the video, images, audio or research._
Any image or video made fully by AI is labeled "AI-generated" where it appears.

## Libraries and tools

| Library                                                                                                                     | Purpose                                                    | License                           |
| --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------- |
| [Next.js](https://nextjs.org) 16 + [React](https://react.dev) 19 + TypeScript                                               | Framework, static export (`output: 'export'`)              | MIT                               |
| [Tailwind CSS](https://tailwindcss.com) v4                                                                                  | Styling, design tokens in `src/styles/globals.css`         | MIT                               |
| [Radix UI](https://www.radix-ui.com) (`radix-ui`), shadcn/ui patterns                                                       | Accessible dialog, tabs, tooltip, progress, select, switch | MIT                               |
| [Motion](https://motion.dev)                                                                                                | UI animation                                               | MIT                               |
| [GSAP](https://gsap.com) + `@gsap/react` (ScrollTrigger, SplitText)                                                         | Landing page scroll story                                  | GSAP Standard "no charge" license |
| [Lenis](https://lenis.darkroom.engineering)                                                                                 | Smooth scrolling                                           | MIT                               |
| [next-intl](https://next-intl.dev)                                                                                          | English + বাংলা, static routes `/en/…` and `/bn/…`         | MIT                               |
| [next-themes](https://github.com/pacocoursey/next-themes)                                                                   | Light / dark mode                                          | MIT                               |
| [Zustand](https://zustand.docs.pmnd.rs)                                                                                     | Demo state saved in localStorage                           | MIT                               |
| [cmdk](https://cmdk.paco.me)                                                                                                | Command menu (Ctrl K)                                      | MIT                               |
| [vaul](https://vaul.emilkowal.ski)                                                                                          | Mobile "More" sheet                                        | MIT                               |
| [sonner](https://sonner.emilkowal.ski)                                                                                      | Toasts                                                     | MIT                               |
| [lucide-react](https://lucide.dev)                                                                                          | Icons                                                      | ISC                               |
| `clsx`, `tailwind-merge`, `class-variance-authority`                                                                        | Class name helpers                                         | MIT, MIT, Apache-2.0              |
| [Inter](https://rsms.me/inter/) and [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) via `next/font/google` | Latin and Bangla text                                      | SIL Open Font License 1.1         |
| ESLint (+ `eslint-plugin-jsx-a11y`), Prettier (+ Tailwind plugin)                                                           | Code quality                                               | MIT                               |

Hosting: [Vercel](https://vercel.com) (static files only).

**Planned for Round 3 (not in this repo yet):** a FastAPI backend and a sign-recognition model
trained on the public BdSL datasets **BdSLW60** and **BdSLW401** (_planned_). The frontend
already talks to typed service interfaces (`src/services/types.ts`), so the mock services can be
swapped for real ones without changing the screens.

## Run it

```bash
npm i
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + i18n:check + build (static export → out/)
npm start          # serve the built out/ folder
```

Copy `.env.example` to `.env.local` to set the deployed site URL and the repo link.
On Vercel, set `NEXT_PUBLIC_SITE_URL` (for social previews) and `NEXT_PUBLIC_REPO_URL`
(footer link).

**Adding the sign videos:** put `sign-<id>.mp4` (+ `.jpg` poster) in `public/media/signs/`, add
the id to `recordedSignClips` in `src/lib/media.ts`, and log the file in `docs/ASSETS.md`.

## Project structure

```
src/
  app/[locale]/(marketing)/   landing page (the pitch)
  app/[locale]/app/           the learner app: learn, practice, translate, progress, teacher
  features/                   one folder per screen (home, learn, practice, translate, …)
  components/                 shared UI (ui/ primitives, layout/, common/, motion/)
  data/                       signs, categories, plans, demo classroom, demo learner
  services/                   typed contracts + mock implementations (Round 1)
  stores/                     Zustand stores (progress, settings)
messages/en.json, bn.json     every UI string, in English and Bangla
docs/                         design, tech spec, build plan, asset log
```

## Docs

- [`docs/design.md`](docs/design.md): tokens, accessibility, motion, screens
- [`docs/techspec.md`](docs/techspec.md): stack, structure, contracts, patterns
- [`docs/plan.md`](docs/plan.md): phases, gates and the Round 1 scope
- [`docs/ASSETS.md`](docs/ASSETS.md): every external asset, its source and license

## Team

| Name                      | Role                                  |
| ------------------------- | ------------------------------------- |
| Syed Munim Shahriar Samee | Team lead                             |
| Arif Hasan                | UI/UX designer and frontend developer |
| Rifat Ahmed               | Backend developer                     |
| Jarif Ahmed               | Researcher and QA tester              |

## License

[MIT](LICENSE) © 2026 Beyond Silence Team
