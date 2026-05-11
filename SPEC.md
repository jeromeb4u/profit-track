# ProfitTrack - SPEC.md

## Concept & Vision

ProfitTrack is a job costing and profitability tracker for solo contractors — the tool that closes the gap between "I thought I made money" and "I actually made money." It feels industrial and trustworthy, like a tool that belongs on a job site, but with the clarity and precision of modern software. Dark, focused, no-nonsense — built for people who get things done.

## Design Language

- **Aesthetic**: Industrial-meets-digital. Dark command center vibe. Tool-focused.
- **Colors**:
  - Background: `#111318`
  - Surface: `#1a1d24`
  - Border: `#2a2d35`
  - Primary (green/money): `#22c55e`
  - Secondary (amber/warning): `#f59e0b`
  - Text: `#f9fafb`
  - Muted: `#6b7280`
- **Typography**: Inter (Google Fonts)
- **Spacing**: Generous padding, clear visual hierarchy, mobile-first
- **Motion**: Subtle, purposeful. No flashy animations.

## Sections (Landing Page)

1. **NavBar** — Logo | How It Works | Pricing | Login | Start Free CTA
2. **Hero** — Headline about contractor profits, subheadline about estimates vs reality, CTA
3. **Problem/Solution** — Left: spreadsheets and guesswork. Right: actual profit numbers.
4. **Features Grid** — 6 features: Estimate Builder, Job Cost Logging, Profit Dashboard, Client History, Material Pricing DB, PDF Export
5. **How It Works** — 4 steps: Create Estimate → Log Materials → Close Job → See Profit
6. **Stats Bar** — Key metrics (e.g., contractors using, jobs tracked, profit tracked)
7. **Testimonials** — 3 contractor personas (plumber, electrician, landscaper)
8. **Pricing** — Solo $15/mo, Crew $35/mo, Fleet $79/mo
9. **CTA** — Final conversion section
10. **Footer** — Links, copyright

## Pricing Tiers

- **Solo** — $15/mo | 3 projects, basic reports
- **Crew** — $35/mo | 25 projects, team access, export
- **Fleet** — $79/mo | unlimited, API, priority support

## Technical Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4 (`@import "tailwindcss"` + `@theme {}`)
- Lucide React (icons)

## Files

- `package.json`
- `next.config.js`
- `tsconfig.json`
- `postcss.config.js`
- `.gitignore`
- `app/globals.css`
- `app/layout.tsx`
- `app/page.tsx`
- `SPEC.md`