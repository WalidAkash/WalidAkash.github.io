# CONTEXT.md

Concrete codebase inventory for future reference. For architecture rules and conventions, see [CLAUDE.md](CLAUDE.md) — this file is the "what's actually there" companion, not a replacement.

## Routes (`src/app/`)

| Route | File | Renders |
|---|---|---|
| `/` | `app/page.tsx` | Hero (photo, stats, resume/CV download, socials), About, Skills, Featured Projects, Current Experience, Contact CTA — from `homeContent` |
| `/about` | `app/about/page.tsx` | PageHeader, summary cards, profile card, Focus Areas, Education, Publication — from `portfolioContent.about` / `.person` |
| `/contact` | `app/contact/page.tsx` | PageHeader, direct-contact card (email/LinkedIn/GitHub/location), "Opportunity Fit" availability card |
| `/experience` | `app/experience/page.tsx` | PageHeader, role cards (DSI logo, period, highlights), 4-step "workflow" cards |
| `/projects` | `app/projects/page.tsx` | PageHeader, project cards (client, summary, tags, responsibilities) |
| `/skills` | `app/skills/page.tsx` | PageHeader, skill-group cards (first spans full width) from `portfolioContent.skills.groups` |

All six set `export const metadata = createMetadata({ title, description, path })` (see [src/lib/seo.ts](src/lib/seo.ts)). `app/layout.tsx` uses `createSiteMetadata()` for the root defaults (title template `%s | Walid Akash Portfolio`, metadataBase, OG/Twitter, robots, keywords). `app/template.tsx` wraps each route change in a `animate-fade-in` transition.

## Config modules

- **[src/config/site.ts](src/config/site.ts)** — `siteConfig` (name, author, description, `url` from `NEXT_PUBLIC_SITE_URL`, SEO `keywords[]`, `links` {github, linkedin, email}, `themeStorageKey`) + `navItems` (Home/About/Projects/Experience/Skills/Contact).
- **[src/config/home.ts](src/config/home.ts)** — `homeContent`: condensed single-page copy — `hero` (eyebrow/title/role/description/image/actions/stats), `about` (points[]), `skills` (3 groups: Methodology, Languages, Tools), `projects` (1 featured item — RISC-V Vector Processor), `experience` (current role summary), `contact` (CTA copy + mailto).
- **[src/config/portfolio.ts](src/config/portfolio.ts)** — `portfolioContent`: fuller dataset used by `/about`, `/contact`, `/experience`, `/projects`, `/skills` — `person`, `about` (summary, 3 focusAreas, education, publication, languages), `projects.items[]`, `experience.roles[]` + `workflow[]`, `skills.groups[]` (5 categories), `contact` (title/description/availability[]).

Both are `as const` typed literals — no runtime schema validation.

## Components

**`src/components/ui/`** — shared primitives, all `ComponentPropsWithoutRef<'element'> + variant/size union + cn()`:
- `badge.tsx` — pill/label (`stamp` for eyebrows, `tag` with `#` prefix)
- `button-link.tsx` — CTA link (primary/secondary, sm/default, auto `target=_blank` for external URLs)
- `card.tsx` — bordered panel with corner-bracket decoration ("spec-readout" aesthetic)
- `container.tsx` — max-width wrapper (default 7xl / narrow 4xl)
- `page-header.tsx` — top-of-page H1 block (eyebrow badge + title + description + optional spec-mark icon)
- `section.tsx` — `<section>` wrapper, top border + fade-in-up animation

**`src/components/layout/`**
- `footer.tsx` — social links + resume download + copyright (server component)
- `navbar.tsx` (`'use client'`) — sticky header, desktop + mobile nav, active-route highlight via `usePathname`, resume download, embeds `ThemeToggle`
- `theme-toggle.tsx` (`'use client'`) — light/dark toggle via `useSyncExternalStore` against `theme-store.ts`

**`src/components/icons/`** — hand-rolled SVGs sharing `iconBaseProps()` from `icon-base.tsx`: `download`, `external-link`, `github`, `linkedin` (filled), `mail`, `moon`, `sun`, `spec-mark` (decorative bracket glyph).

**Other**
- `src/components/branding/dsi-logo-mark.tsx` — placeholder monospace "DSI" text-in-box SVG for employer (Dynamic Solution Innovators Ltd.), with an explicit comment to replace it with an official vector when permitted.
- `src/components/home/section-heading.tsx` — eyebrow+heading+description block used inside `Section`s (distinct from `page-header.tsx`).
- `src/components/analytics.tsx` — thin client wrapper around `@vercel/analytics/react`.

**`src/lib/`**
- `seo.ts` — `absoluteUrl`, `buildTitle`, `createMetadata`, `createSiteMetadata`
- `theme-store.ts` — localStorage + `storage`-event external store for theme
- `utils.ts` — `cn()` classnames joiner, `getBasePath()` / `withBasePath()` for GitHub Pages basePath-safe asset URLs

## package.json

- **Dependencies**: `@vercel/analytics`, `next 16.2.6`, `react ^19.2.0`, `react-dom ^19.2.0`
- **DevDependencies**: `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint` + `eslint-config-next`, `prettier` + `prettier-plugin-tailwindcss`, `tailwindcss`, `typescript`, `vercel`
- **Scripts**: `dev`, `build`, `lint`, `typecheck`, `format`, `format:check`
- `engines.node >= 20`. No test framework.

## Repo-root docs

- **README.md** — deploy guide (Vercel primary via `npx vercel deploy`; GitHub Pages via `.github/workflows/deploy.yml`, needs `NEXT_PUBLIC_BASE_PATH`).
- **AGENTS.md** — product/design brief (tech stack, theme intent, audience, page list, coding rules, static-export constraints). References filenames (`Walid_Akash_Profile.md`, `walidakash_image.JPG`) that don't exactly match current repo file names (`Walid_Bin_Ataur_Rahman_Akash_profile.md`, `public/walid_akash_profile_photo.png`) — mildly stale.
- **CLAUDE.md** — architecture/conventions guide for Claude Code.
- **Walid_Bin_Ataur_Rahman_Akash_profile.md** — source-of-truth résumé content that config edits should be derived from.
- **Walid Bin Ataur Rahman Akash_resume.pdf** — a resume PDF at repo root, separate from the one actually served/linked at `public/resume.pdf`.
- **`.cursor/plans/vercel_deployment_readiness_12c52147.plan.md`** — completed plan documenting the migration to Vercel as primary host (confirms no root `vercel.json` needed; `NEXT_PUBLIC_BASE_PATH` empty for Vercel vs set for GitHub Pages project sites).
- **reference_hero_template.png** — design reference image for hero layout, not referenced in code.

## Untracked files at repo root (as of 2026-08-06)

Two files were untracked in git status and are **not referenced anywhere in code** (verified by repo-wide grep):

- `616612712_1421071899806806_3913805870196078215_n.jpg` (800×800, ~19KB) — plausibly a candidate replacement profile photo. Current hero photo is `public/walid_akash_profile_photo.png` (~1.9MB), wired via `homeContent.hero.image.src`.
- `dsi_logo_navbar.svg` (~34KB, detailed real SVG) — strongly correlates with the TODO comment in `dsi-logo-mark.tsx` about replacing the placeholder with an official employer vector.

Neither has been moved into `public/` or wired into config/components. As of this writing they've been left as-is intentionally (staged for later, not yet ready to integrate) — check `git status` before assuming this is still current.
