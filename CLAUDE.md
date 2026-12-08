# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # local dev server
npm run build        # static export -> out/
npm run lint         # eslint (flat config, eslint-config-next)
npm run typecheck    # tsc --noEmit
npm run format       # prettier --write . (also reorders Tailwind classes)
npm run format:check # prettier --check .
```

There is **no test framework** in this project — no test runner, no test script, no test files. Do not add one without asking.

Before finishing a task, run:

```bash
npm run lint && npm run typecheck && npm run format:check
```

Node >= 20 (CI uses 24).

## Architecture

Next.js 16 App Router + React 19 + Tailwind v4, statically exported. Every page is a server component rendered at build time.

The site serves two audiences on a shared identity: `/` forks into an industry track (`/work`, `/work/[slug]`, `/work/case-studies`, `/work/case-studies/[slug]`) and an academic track (`/research`, `/publications`, `/writing`, `/writing/[slug]`), with `/cv` and `/contact` shared by both. `/about`, `/skills`, `/projects`, `/experience` are the pre-rebuild routes, now static `noindex` redirect stubs (`src/components/seo/redirect-stub.tsx`) pointing at their new home.

### Static export is a hard constraint

`next.config.ts` sets `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. This means: no API routes, no runtime server code, no middleware, no ISR/SSR, no `next/image` optimization. Anything added must survive `npm run build` into plain files under `out/`.

### basePath — the main footgun

The site ships to two hosts with different path prefixes: Vercel serves from `/` (empty `NEXT_PUBLIC_BASE_PATH`), a GitHub Pages _project_ site serves from `/repo-name`. `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` into `basePath`.

- **Assets in `public/`** (résumé PDF, academic CV PDF, favicon, profile photo, DSi logo, OG image) must be wrapped: `withBasePath('/resume.pdf')` from [src/lib/utils.ts](src/lib/utils.ts). See usages in [layout.tsx](src/app/layout.tsx), [cv.ts](src/config/cv.ts), [seo.ts](src/lib/seo.ts), [dsi-logo-mark.tsx](src/components/branding/dsi-logo-mark.tsx), [figure.tsx](src/components/content/figure.tsx).
- **`next/link` hrefs must NOT be wrapped** — Next prefixes routed links itself. Double-prefixing breaks navigation.
- `DsiLogoMark` ([dsi-logo-mark.tsx](src/components/branding/dsi-logo-mark.tsx)) and `Figure` ([figure.tsx](src/components/content/figure.tsx)) use a raw `<img>` with an `eslint-disable` comment on purpose, so the exported `src` keeps the base path. Don't "fix" these to `next/image`. Home's hero renders the profile photo again (`src/config/home.ts`'s `identity.image`, wired in `src/app/page.tsx`) — restored after Walid asked to reverse the Phase 3 drop — as a circular framed `<img>` beside the identity block on desktop, stacked above it on mobile; it also still backs the OG/social-preview fallback in `seo.ts`. The source file is ~1.9MB and unoptimized (static export, no image-optimization tooling in this repo) — a known LCP risk flagged for Walid to supply a compressed/resized replacement.

### Content model is hybrid: typed config + MDX

Structured content stays in typed `as const` config modules under `src/config/`; edit content there, not inline in components. Long-form content (case studies, standalone writing posts) is authored as MDX under `src/content/`, not in `src/config/`, so it can be written as prose instead of escaped strings in a TS array.

- [src/config/site.ts](src/config/site.ts) — site identity (`siteConfig.person`: full/short name), canonical URL, keywords, social links, `navItems` (7: Home/Work/Research/Publications/Writing/CV/Contact), `themeStorageKey`, academic IDs (ORCID/Scholar/etc., emitted into JSON-LD only when present)
- [src/config/home.ts](src/config/home.ts) — Home's identity line + the two fork cards, nothing else
- [src/config/work.ts](src/config/work.ts) — `/work` positioning line, DSi experience block, five experience highlights, skill map (verbatim from the résumé profile, no tiering)
- [src/config/projects.ts](src/config/projects.ts) — the five projects behind the `/work` cards and `/work/[slug]` pages (title, optional anonymized client, summary, key-responsibilities list)
- [src/config/research.ts](src/config/research.ts) — `/research`: statement, bridge argument, research interests, research direction, "what I bring", technical foundation table
- [src/config/publications.ts](src/config/publications.ts) — `/publications`: citation fields, BibTeX, academic identity field definitions
- [src/config/cv.ts](src/config/cv.ts) — the two downloadable documents (industry résumé, academic CV), used by `/cv` and the navbar's CV dropdown
- [src/config/contact.ts](src/config/contact.ts) — `/contact`: intro, industry-fit / research-fit split, direct-contact details (email/phone/LinkedIn/GitHub/location)

MDX content lives in `src/content/case-studies/*.mdx` and `src/content/writing/*.mdx` (frontmatter + body), loaded at build time via `fs` in `src/lib/content.ts` (`getAllCaseStudies`/`getCaseStudy`/`getAllPosts`/`getPost`) and rendered through `src/lib/compile-mdx.tsx` with the component map in `src/mdx-components.tsx`. `src/mdx-components.tsx` renders MDX `h1` as an `<h2>` — every MDX body mounts under a page that already owns the page's single `<h1>` via `PageHeader`, so this keeps a stray `#` in future content from producing a second `<h1>`. `_example.mdx.example` files in each `src/content/` subdirectory are authoring templates, not real content (`src/lib/content.ts` only reads `.mdx`, so `.mdx.example` is invisible to the build).

Two source profiles at the repo root back the config/MDX content — `Walid_Bin_Ataur_Rahman_Akash_profile.md` (industry résumé: experience, skills) and `Walid_Bin_Ataur_Rahman_Akash_research_profile.md` (research statement, richer project detail, publication). Derive config/content edits from these, not from memory of the live site.

### Theme system (three coupled pieces — keep in sync)

1. `ThemeScript` inline in [src/app/layout.tsx](src/app/layout.tsx) runs pre-paint, reads `localStorage['walid-akash-theme']` (falls back to `'light'` when unset — the site does not follow OS `prefers-color-scheme`), and toggles `.dark` + `data-theme` on `<html>`. This is what prevents a flash on load.
2. [src/lib/theme-store.ts](src/lib/theme-store.ts) is the `useSyncExternalStore` source. `SSR_THEME` **must match** what the inline script assumes when storage is empty, or hydration mismatches return.
3. [theme-toggle.tsx](src/components/layout/theme-toggle.tsx) consumes the store and calls `applyTheme`.

Dark mode is a `.dark` **class** registered via `@custom-variant dark` in `globals.css` — not Tailwind's default media strategy.

### Design tokens

Colors/fonts are CSS custom properties defined on `:root` and `.dark` in [src/app/globals.css](src/app/globals.css), then exposed to Tailwind through `@theme inline`. Use the token utilities — `bg-background`, `bg-surface`, `bg-surface-strong`, `text-foreground`, `text-muted`, `text-accent`, `text-accent-strong`, `border-line`, `font-mono` — rather than raw hex or Tailwind's default palette, so both themes stay correct.

### Component conventions

- Primitives in `src/components/ui/` (`Container`, `Section`, `Card`, `Badge`, `ButtonLink`, `PageHeader`) all follow one shape: `ComponentPropsWithoutRef<'element'>` + a `variant`/`size` string union + `cn(...)` to merge an incoming `className`. Follow that shape for new primitives.
- Icons are single-path SVG components sharing `iconBaseProps()` from [icon-base.tsx](src/components/icons/icon-base.tsx) (`size: 'sm' | 'md' | 'lg'`, `aria-hidden`, `stroke="currentColor"`).
- `'use client'` is used only where genuinely needed — currently `navbar`, `theme-toggle`, `analytics`, and `copy-bibtex-button` (the BibTeX copy button on `/publications`). Keep everything else a server component.
- `cn()` in `src/lib/utils.ts` is a plain filter/join, **not** `tailwind-merge` — later classes do not override earlier conflicting ones. Compose conditionally rather than relying on override order.

### Page pattern

Each route in `src/app/<route>/page.tsx`:

```tsx
export const metadata: Metadata = createMetadata({
  title,
  description,
  path: '/route',
});
```

`createMetadata` / `createSiteMetadata` in [src/lib/seo.ts](src/lib/seo.ts) build canonical URL, Open Graph, and Twitter card from `siteConfig`. Body markup is `<Section>` > `<Container>` > primitives, with data pulled from a config module. Add new routes to `navItems` in `src/config/site.ts`.

### Formatting

`prettier-plugin-tailwindcss` reorders class strings — don't hand-tune class order, just run `npm run format`.

## Deployment

- **Vercel (primary):** `npx vercel deploy --prod`. Env: `NEXT_PUBLIC_BASE_PATH` empty, `NEXT_PUBLIC_SITE_URL` set to the canonical URL.
- **GitHub Pages:** [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on push to `main`; it derives `NEXT_PUBLIC_BASE_PATH` from the repo name (empty for `*.github.io`, `/repo-name` otherwise) and publishes `out/`. `public/.nojekyll` must stay.

Copy `.env.example` for local development.

## Project rules

[AGENTS.md](AGENTS.md) holds the product/design rules for this site (audience, visual direction, accessibility and static-export requirements, "extend, don't rewrite"). Read it before making design or content decisions.
