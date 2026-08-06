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

### Static export is a hard constraint

`next.config.ts` sets `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. This means: no API routes, no runtime server code, no middleware, no ISR/SSR, no `next/image` optimization. Anything added must survive `npm run build` into plain files under `out/`.

### basePath — the main footgun

The site ships to two hosts with different path prefixes: Vercel serves from `/` (empty `NEXT_PUBLIC_BASE_PATH`), a GitHub Pages _project_ site serves from `/repo-name`. `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` into `basePath`.

- **Assets in `public/`** (resume, favicon, profile photo, OG image) must be wrapped: `withBasePath('/resume.pdf')` from [src/lib/utils.ts](src/lib/utils.ts). See usages in [layout.tsx](src/app/layout.tsx), [navbar.tsx](src/components/layout/navbar.tsx), [footer.tsx](src/components/layout/footer.tsx), [seo.ts](src/lib/seo.ts).
- **`next/link` hrefs must NOT be wrapped** — Next prefixes routed links itself. Double-prefixing breaks navigation.
- The hero photo uses a raw `<img>` with an `eslint-disable` comment ([page.tsx:131](src/app/page.tsx:131)) on purpose, so the exported `src` keeps the base path. Don't "fix" it to `next/image`.

### Content lives in `src/config`, not in JSX

Pages read from typed `as const` config modules; edit content there, not inline in components.

- [src/config/site.ts](src/config/site.ts) — site name, canonical URL, keywords, social links, nav items, `themeStorageKey`
- [src/config/home.ts](src/config/home.ts) — landing-page sections
- [src/config/portfolio.ts](src/config/portfolio.ts) — about/projects/experience/skills/contact content

`Walid_Akash_Profile.md` at the repo root is the source of truth for the underlying résumé content; derive config edits from it.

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
- `'use client'` is used only where genuinely needed — currently `navbar`, `theme-toggle`, `analytics`. Keep everything else a server component.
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
