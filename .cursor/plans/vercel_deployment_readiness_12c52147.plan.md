---
name: Vercel deployment readiness
overview: "The portfolio is already structured for static hosting (Next.js `output: 'export'`). No additional npm packages are required for a basic Vercel deploy—the gaps are tooling (CLI/MCP link), environment/config for root-domain hosting, and optional observability packages."
todos:
  - id: verify-local-build
    content: Run npm ci && npm run build; confirm out/ generates all routes and public assets
    status: completed
  - id: link-vercel-project
    content: vercel link (or import repo) and authenticate Vercel MCP
    status: completed
  - id: set-vercel-env
    content: Set NEXT_PUBLIC_BASE_PATH="" on Vercel Production and Preview
    status: completed
  - id: preview-deploy-verify
    content: Preview deploy; verify resume, images, basePath-aware links, and SEO URLs
    status: completed
  - id: update-site-url
    content: Update siteConfig.url if Vercel/custom domain becomes canonical
    status: completed
  - id: optional-hardening
    content: 'Optional: engines.node in package.json, simplify vercel.json, add @vercel/analytics'
    status: completed
isProject: false
---

# Vercel deployment readiness audit

## Codebase snapshot

| Area             | Current state                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| Framework        | Next.js **16.2.6** App Router (`[package.json](package.json)`)                                                |
| Export mode      | `output: 'export'`, `trailingSlash: true`, unoptimized images (`[next.config.ts](next.config.ts)`)            |
| Runtime features | No `app/api/`**, no `middleware`, no `'use server'`, no dynamic `fetch` — **fully static\*\*                  |
| Vercel config    | `[vercel.json](vercel.json)`: `buildCommand`, `outputDirectory: "out"`, `framework: "nextjs"`                 |
| GitHub Pages CI  | `[.github/workflows/deploy.yml](.github/workflows/deploy.yml)` sets `NEXT_PUBLIC_BASE_PATH` for project Pages |
| Project link     | **No** `.vercel/project.json` (not linked to a Vercel project yet)                                            |
| Lockfile         | `package-lock.json` present — Vercel can run `npm ci`                                                         |

```mermaid
flowchart LR
  subgraph deps [npm dependencies]
    Next[next + react]
    Tailwind[tailwind + eslint + prettier]
  end
  subgraph build [Build output]
    Export["next build → out/"]
  end
  subgraph vercel [Vercel platform]
    CLI[vercel CLI - not in package.json]
    Env[NEXT_PUBLIC_BASE_PATH]
    Link[.vercel/project.json]
  end
  deps --> Export
  Export --> vercel
  CLI --> vercel
  Env --> Export
```

---

## Missing npm dependencies: **none required**

All production and build dependencies needed to compile and serve this site are already declared:

- **Runtime:** `next`, `react`, `react-dom`
- **Build:** `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next`, `prettier`

Vercel does **not** require installing `@vercel/node`, `@vercel/static`, or similar packages for a static-export Next.js site. The platform runs `npm run build` and serves the `out/` directory (already aligned with `[vercel.json](vercel.json)`).

### Optional (not missing, but common add-ons)

| Package                  | Purpose                                  | Needed?                                                                                                                |
| ------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `vercel` (CLI)           | Local `/deploy`, `vercel link`, previews | **Tooling** — install globally (`npm i -g vercel`) or as `devDependency`; not required for Git-connected Vercel builds |
| `@vercel/analytics`      | Web analytics                            | No                                                                                                                     |
| `@vercel/speed-insights` | Core Web Vitals                          | No                                                                                                                     |
| `@vercel/og`             | Dynamic OG images                        | No — site uses static JPG in `public/`                                                                                 |

---

## What is actually missing (non-npm)

These block or affect Vercel deployment but are **configuration / platform**, not `package.json` gaps:

### 1. Vercel project link (required for CLI / MCP)

- No `[.vercel/project.json](.vercel/project.json)`
- **Action:** Run `vercel link` in repo root (or import repo in Vercel dashboard)
- Authenticate **Vercel MCP** (`plugin-vercel-vercel` → `mcp_auth`) for `/status` and dashboard-style checks from Cursor

### 2. Environment variable: `NEXT_PUBLIC_BASE_PATH`

Used in `[next.config.ts](next.config.ts)` and `[src/lib/utils.ts](src/lib/utils.ts)` for asset URLs, favicon, resume, OG image paths.

| Host                                             | `NEXT_PUBLIC_BASE_PATH`             |
| ------------------------------------------------ | ----------------------------------- |
| GitHub user site (`*.github.io`)                 | `""` (empty)                        |
| GitHub project site (`/repo-name`)               | `/repo-name`                        |
| Vercel (`*.vercel.app` or custom domain at root) | `**""` (must be unset or empty)\*\* |

**Risk:** Deploying to Vercel without clearing this var (if copied from Pages project-site config) breaks `/resume.pdf`, images, and favicon paths.

**Action:** In Vercel project → Environment Variables, set `NEXT_PUBLIC_BASE_PATH` to empty for Production and Preview (or omit entirely).

### 3. Canonical URL for SEO

`[src/config/site.ts](src/config/site.ts)` hardcodes:

```ts
url: 'https://WalidAkash.github.io',
```

**Action:** After choosing Vercel URL or custom domain, update `siteConfig.url` (and redeploy) so Open Graph / `metadataBase` in `[src/lib/seo.ts](src/lib/seo.ts)` point at the live host.

### 4. `vercel.json` review (config, not a package)

Current file forces static output dir — correct for `output: 'export'`. Vercel often auto-detects Next.js static export without `outputDirectory`. Options when implementing:

- **Keep** minimal `vercel.json` with only env/install overrides if needed, or
- **Simplify** to let Vercel’s Next.js preset own the build (remove redundant `outputDirectory` if builds fail or double-publish)

No new dependency either way.

### 5. Node version pin (recommended, not missing)

GitHub Actions uses Node **24**; `package.json` has no `engines` field. Vercel defaults may differ.

**Action (optional):** Add to `package.json`:

```json
"engines": { "node": ">=20" }
```

Or set Node version in Vercel project settings to match CI (24).

### 6. Static assets — present

`public/` contains `resume.pdf`, profile images, `favicon.svg` — sufficient for deploy. No extra packages needed.

**Minor content note (not a dependency):** Hero uses `/walid_akash_profile_photo.jpg` while default OG image in SEO is `/walid-akash-profile.jpg` — both exist; intentional or unify later.

---

## Deploy path comparison

| Method                     | Extra deps                      | Notes                                                                        |
| -------------------------- | ------------------------------- | ---------------------------------------------------------------------------- |
| **Vercel Git integration** | None                            | Connect GitHub repo; set `NEXT_PUBLIC_BASE_PATH=""`; build = `npm run build` |
| **Vercel CLI** (`/deploy`) | `vercel` CLI globally or devDep | Requires `vercel link` + login                                               |
| **Keep GitHub Pages**      | None                            | No conflict with npm; only env/URL differ per host                           |

`[AGENTS.md](AGENTS.md)` mandates static export — compatible with Vercel static hosting; do **not** add API routes or SSR-only features without revisiting that constraint.

---

## Recommended implementation order (when you approve execution)

1. `npm ci` locally and confirm `npm run build` produces `out/`
2. `vercel link` + set `NEXT_PUBLIC_BASE_PATH=""` on Vercel
3. Preview deploy (`vercel` or dashboard) and verify resume, images, nav, theme toggle
4. Update `siteConfig.url` if moving primary host off GitHub Pages
5. (Optional) Add `engines`, `@vercel/analytics`, or simplify `vercel.json`
6. Decide dual-host (Pages + Vercel) vs single-host and document env per platform

---

## Summary

**No missing npm packages** block Vercel deployment for this repo. The portfolio is deployment-ready from a dependency standpoint. Gaps are **Vercel account/project link**, `**NEXT_PUBLIC_BASE_PATH` for root hosting**, **canonical URL in site config**, and optionally **Vercel CLI / MCP auth\*\* for plugin workflows—not additional libraries in `package.json`.
