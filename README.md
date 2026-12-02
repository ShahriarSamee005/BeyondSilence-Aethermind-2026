# Beyond Silence

**Learn and practice Bangla Sign Language (BdSL) with an AI coach — then use what you learned to
talk with anyone.** Learning comes first; sign → text translation is the supporting feature.

Built for **Aethermind 2026** (Edtech).

> **Round 1 = static mockup.** All AI results are **simulated** and labeled "Demo — simulated".
> There is no backend, no database, no login and no ML code in this repository.

## Stack

- [Next.js](https://nextjs.org) (App Router, `output: 'export'`) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) with design tokens in `src/styles/globals.css`
- [Motion](https://motion.dev) (UI interactions) · [GSAP](https://gsap.com) + ScrollTrigger (scroll
  storytelling) · [Lenis](https://lenis.darkroom.engineering) (smooth scroll)
- [next-intl](https://next-intl.dev) (English + বাংলা, static routes `/en/…` and `/bn/…`)
- [next-themes](https://github.com/pacocoursey/next-themes) · [Zustand](https://zustand.docs.pmnd.rs)
  (mock state in localStorage) · [sonner](https://sonner.emilkowal.ski) ·
  [lucide-react](https://lucide.dev)
- `clsx`, `tailwind-merge`, `class-variance-authority`
- Fonts via `next/font/google`: Fraunces, Plus Jakarta Sans, Tiro Bangla, Hind Siliguri
- Tooling: ESLint (+ `eslint-plugin-jsx-a11y`), Prettier (+ Tailwind plugin)

The full library list with licenses is completed in Phase 6 (see `docs/plan.md`).

## Run it

```bash
npm i
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + i18n:check + build (static export → out/)
npm start          # serve the built out/ folder
```

Copy `.env.example` to `.env.local` to change the data source or the practice camera mode.

## Docs

- [`docs/design.md`](docs/design.md) — tokens, accessibility, motion, screens
- [`docs/techspec.md`](docs/techspec.md) — stack, structure, contracts, patterns
- [`docs/plan.md`](docs/plan.md) — phases, gates and rules

## Credits

See [`docs/ASSETS.md`](docs/ASSETS.md) for every external asset, its source and license.

## License

[MIT](LICENSE) © 2026 Beyond Silence Team
