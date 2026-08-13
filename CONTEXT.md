# CONTEXT.md

Concrete codebase inventory for future reference. For architecture rules and conventions, see [CLAUDE.md](CLAUDE.md) — this file is the "what's actually there" companion, not a replacement.

## Routes (`src/app/`)

| Route                                           | File                                              | Renders                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                             | `app/page.tsx`                                    | Identity line (full name, role line, promoted OOO-vector-execution credential) + circular hero profile photo (`homeContent.identity.image`, restored after being dropped in Phase 3) + a two-card fork into Industry (`/work`) and Academic (`/research`) — from `homeContent`. No stats, no about/skills/contact sections.                                                                  |
| `/work`                                         | `app/work/page.tsx`                               | PageHeader + positioning line, current-role experience card (DSi logo, computed period/tenure, highlights), 3-card project index linking to `/work/[slug]`, case-studies index cards linking to `/work/case-studies/[slug]`, and the full skill map (`<ul>/<li>` per group, verbatim from the résumé profile, no tiering) — from `workContent` + `getAllCaseStudies()`.                      |
| `/work/[slug]`                                  | `app/work/[slug]/page.tsx`                        | Project detail: Scope → Architecture → (optional) Out-of-order vector execution → Technical problems solved → Debug methodology, each an `<h2>` section with prose paragraphs, an optional tag `<ul>`, and an optional visible `TODO(walid)` `Callout`. Three static params: `riscv-vector-processor`, `fpga-prototyping-riscv-soc`, `cloud-fpga-emulation-aws-f2` — from `projectsContent`. |
| `/work/case-studies`                            | `app/work/case-studies/page.tsx`                  | Index of published case studies (date, reading time, title, summary, tags) — from `getAllCaseStudies()`/`getCaseStudy()`. Draft stubs (`draft: true`) never appear.                                                                                                                                                                                                                          |
| `/work/case-studies/[slug]`                     | `app/work/case-studies/[slug]/page.tsx`           | Case-study detail: PageHeader (h1) + MDX body compiled via `compileMdx()` and rendered inside `<Prose>`. `Article` JSON-LD. One published slug today: `cdc-smartconnect-clock-converter`.                                                                                                                                                                                                    |
| `/research`                                     | `app/research/page.tsx`                           | Research statement (`<Prose>`), thesis `<Callout kind="thesis">` bridge argument, three research-interest areas (`<h3>` each) with a collapsed "Additional areas" `<details>`, three research-direction candidates (`<ol>`) with their own collapsed "Additional areas" block, "What I bring to a research group", and a technical-foundation `<table>` — from `researchContent`.            |
| `/publications`                                 | `app/publications/page.tsx`                       | One citation (`<dl>` of fields, several still visible `TODO(walid)` placeholders), a BibTeX block with a client-side copy button (`CopyBibtexButton`), and an academic-identity list (`<ul>/<li>`, real link or visible TODO per ID) — from `publicationsContent`-equivalent exports in `config/publications.ts` + `siteConfig.academicIds`. `ScholarlyArticle` JSON-LD.                     |
| `/writing`                                      | `app/writing/page.tsx`                            | Merged, date-sorted index of standalone posts (`getAllPosts()` — zero today) and case studies flagged `surfaces: ['writing']`; merged case-study entries link to their canonical `/work/case-studies/[slug]` URL, not a duplicate route.                                                                                                                                                     |
| `/writing/[slug]`                               | `app/writing/[slug]/page.tsx`                     | Standalone post detail, same MDX-compile + `<Prose>` shape as the case-study detail page. `generateStaticParams()` returns `[]` today (zero posts published); `revalidate = 0` is set so the static-export build doesn't hard-fail on an empty dynamic-route param list.                                                                                                                     |
| `/cv`                                           | `app/cv/page.tsx`                                 | PageHeader + a résumé download card (`cvContent.resume`) and a dashed-border "Academic CV" placeholder card with a visible `TODO(walid)` note — no dead link, no "coming soon" copy.                                                                                                                                                                                                         |
| `/contact`                                      | `app/contact/page.tsx`                            | PageHeader + a direct-contact card (email/LinkedIn/GitHub/location, from `contactContent.directContact`) and two fit cards — "Design verification roles" and "Research collaboration & PhD supervision" — from `contactContent`.                                                                                                                                                             |
| `/about`, `/skills`, `/projects`, `/experience` | `app/{about,skills,projects,experience}/page.tsx` | Each renders `<RedirectStub to="/work" label="Work" />` — a meta-refresh (`content="0;url=..."`) plus a manual `next/link` fallback, `robots: { index: false, follow: true }`, canonical pointing at `/work`. No heading at all (deliberately minimal — infrastructure, not a real page). Folded into `/work` in Phase 3; kept only so old inbound links don't 404.                          |
| `/sitemap.xml`                                  | `app/sitemap.ts`                                  | Enumerates the real routes above (including MDX-derived case-study/post slugs via `getAllCaseStudies()`/`getAllPosts()`, and per-project slugs via `projectsContent`) — deliberately excludes the four `noindex` redirect stubs.                                                                                                                                                             |
| `/robots.txt`                                   | `app/robots.ts`                                   | Allows `/` for all user agents, points at `/sitemap.xml`. Doesn't disallow the redirect stubs by path — their own `noindex` metadata is the mechanism, not robots.txt, so crawlers can still follow the meta-refresh through.                                                                                                                                                                |

Every real content route sets `export const metadata = createMetadata({ title, description, path })` (see [src/lib/seo.ts](src/lib/seo.ts)); the four redirect stubs use `redirectMetadata()` instead. `app/layout.tsx` uses `createSiteMetadata()` for root defaults (title template `%s | Walid Bin Ataur Rahman Akash`, metadataBase, OG/Twitter, robots, keywords) and renders the root `Person` JSON-LD. `app/template.tsx` wraps each route change in an `animate-fade-in` transition.

## Config modules (`src/config/`)

- **[site.ts](src/config/site.ts)** — `siteConfig` (name, author, description, `url` from `NEXT_PUBLIC_SITE_URL`, SEO `keywords[]`, `links` {github, linkedin, email}, `themeStorageKey`, `person` {fullName, shortName, familyName, givenName}, `academicIds` {orcid, googleScholar, dblp, semanticScholar} — all `undefined` until TODO-05/06 are answered) + `navItems` (7: Home/Work/Research/Publications/Writing/CV/Contact).
- **[home.ts](src/config/home.ts)** — `homeContent`: `identity` (full/short name, role line, the promoted out-of-order-vector-execution credential sentence) + `fork` (the two fork-card records: industry → `/work`, research → `/research`). Nothing else — Home carries no about/skills/projects/experience/contact content anymore.
- **[work.ts](src/config/work.ts)** — `workContent`: `positioning` line, `experience` (company/role/period/tenure via `tenure.ts` + highlight bullets), `caseStudiesIntro`, `projects[]` (index-level slug/title/summary only — full detail lives in `projects.ts`), `skillGroups[]` (5 groups, verbatim from the résumé profile's Technical Skills section, no tiering).
- **[projects.ts](src/config/projects.ts)** — `projectsContent: ProjectDetail[]`, the three `/work/[slug]` detail records (scope/architecture/optional vectorExecution/problems/debugMethodology), each section typed to carry an optional quoted blockquote, an optional tag list, and an optional visible TODO. `cloud-fpga-emulation-aws-f2` is the reference implementation (only source section written at case-study depth); the other two carry more `TODO(walid)` markers.
- **[research.ts](src/config/research.ts)** — `researchContent`: `statement` (paragraphs), `bridge` (the thesis-callout sentence), `interests[]` (3 named areas: Hardware Security, AI/ML Accelerator Design, RISC-V Architecture and SoC Microarchitecture) + `additionalAreas[]` (collapsed), `direction` (`intro`, `candidates[]` — 3 PhD-track directions, `additional[]` — collapsed), `whatIBring`, `technicalFoundation[]` (domain/detail rows for the `<table>`).
- **[publications.ts](src/config/publications.ts)** — `publicationTitle`, `citationFields[]` (`CitationField[]`, each with a real `value` or a `todo` fallback), `bibtex` (template string), `relevanceBridge`, `publicationGloss`, `academicIdentityFields[]` (`AcademicIdentityField[]`, each with a `hrefFor(id)` builder).
- **[cv.ts](src/config/cv.ts)** — `cvContent`: `resume` (label/description/`href` via `withBasePath()`/fileLabel) and `academicCv` (label + a `TODO(walid)` note; no href — TODO-03, the academic CV doesn't exist yet).
- **[contact.ts](src/config/contact.ts)** — `contactContent`: `intro`, `directContact` (email/linkedin/github/location — the only field that used to live in the now-deleted `portfolio.ts`), `industryFit` and `researchFit` (title/description/items[] each).

All are `as const` typed literals — no runtime schema validation. `src/config/portfolio.ts` and the old flat `homeContent` shape from before the Phase 3 IA rewrite no longer exist; nothing in `src/` imports `portfolioContent` anymore.

## Content (`src/content/`)

MDX bodies, loaded from disk at build time by [src/lib/content.ts](src/lib/content.ts) (`getAllCaseStudies`/`getCaseStudy`/`getAllPosts`/`getPost`, via `gray-matter` for frontmatter) and compiled by [src/lib/compile-mdx.tsx](src/lib/compile-mdx.tsx) (`@mdx-js/mdx`'s `evaluate()`, since `@next/mdx`'s `pageExtensions` hook only compiles literal route files under `src/app/`, not strings loaded via `fs`).

- **`case-studies/`** — `cdc-smartconnect-clock-converter.mdx` (published; Symptom → First hypothesis and why it was wrong → Evidence → Root cause → Fix, all `##`/`<h2>`), `axi-width-converter-handshake.mdx` and `sim-to-hardware-correlation.mdx` (both `draft: true` frontmatter-only stubs, body is a single HTML comment, excluded from every index and from `generateStaticParams()`), and `_example.mdx.example` (authoring template — not real content; the `.mdx.example` extension keeps `src/lib/content.ts` from picking it up).
- **`writing/`** — only `_example.mdx.example`; zero real posts published as of this writing.

## Components

**`src/components/ui/`** — shared primitives, all `ComponentPropsWithoutRef<'element'> + variant/size union + cn()`:

- `badge.tsx` — pill/label (`stamp` for eyebrows, `tag` with an `aria-hidden` `#` prefix)
- `button-link.tsx` — CTA link (primary/secondary, sm/default, auto `target=_blank` for external URLs)
- `card.tsx` — bordered panel with corner-bracket decoration ("spec-readout" aesthetic)
- `container.tsx` — max-width wrapper (default 7xl / narrow 4xl)
- `page-header.tsx` — top-of-page `<h1>` block (eyebrow badge + title + optional description + optional spec-mark icon) — the single `<h1>` source for every real content page
- `section.tsx` — `<section>` wrapper, top border + fade-in-up animation

**`src/components/content/`** — the Phase 2/4 long-form/MDX layer:

- `prose.tsx` — thin `.prose-doc` class wrapper for MDX bodies (see `.prose-doc` in `globals.css`)
- `callout.tsx` — `note` / `thesis` / `warning` variants (thesis = the `/research` bridge-argument block; warning = the visible `TODO(walid)` markers on project-detail pages)
- `figure.tsx` — `<figure>`/`<figcaption>` wrapper for annotated waveform/ILA images (`kind: 'waveform' | 'ila' | 'diagram' | 'block'`), raw `<img>` + `withBasePath()` for the same GitHub Pages reason as `dsi-logo-mark.tsx`
- `signal.tsx` — minimal inline `<span>` for referencing a signal/waveform name inside MDX prose; intentionally a stub with no linking/hover behavior yet
- `copy-bibtex-button.tsx` (`'use client'`) — Clipboard-API copy button for the `/publications` BibTeX block, local `useState` only, no toast library

**`src/components/seo/`**

- `json-ld.tsx` — renders a `<script type="application/ld+json">` from a plain object built by `structured-data.ts`
- `redirect-stub.tsx` — `RedirectStub` (meta-refresh + `next/link` fallback) and `redirectMetadata()` (`noindex, follow` + canonical) for the four legacy routes

**`src/components/layout/`**

- `footer.tsx` — social links (from `siteConfig.links`, filtered to only present ones) + a "Résumé & CV" link to `/cv` + copyright (server component)
- `navbar.tsx` (`'use client'`) — sticky header, desktop + mobile nav over the 7 `navItems`, active-route highlight via `usePathname()`, a `CV` link to `/cv` (not a direct PDF download), embeds `ThemeToggle`
- `theme-toggle.tsx` (`'use client'`) — light/dark toggle via `useSyncExternalStore` against `theme-store.ts`

**`src/components/icons/`** — hand-rolled SVGs sharing `iconBaseProps()` from `icon-base.tsx`: `download`, `external-link`, `github`, `linkedin` (filled), `mail`, `moon`, `sun`, `spec-mark` (decorative bracket glyph).

**Other**

- `src/components/branding/dsi-logo-mark.tsx` — real employer SVG wordmark (`public/dsi-logo.svg`, wired in), rendered on `/work`'s experience card. No longer a placeholder — the earlier TODO comment about swapping in an official vector is resolved.
- `src/components/home/section-heading.tsx` — eyebrow+heading+description block used inside `Section`s, `level: 'h2' | 'h3'` (distinct from `page-header.tsx`, which is always `<h1>`).
- `src/components/analytics.tsx` (`'use client'`) — thin wrapper around `@vercel/analytics/react`.

**`src/lib/`**

- `seo.ts` — `absoluteUrl`, `buildTitle`, `createMetadata`, `createSiteMetadata`
- `structured-data.ts` — `buildPersonSchema()` (root layout), `buildScholarlyArticleSchema()` (`/publications`), `buildArticleSchema()` (case-study/writing detail pages)
- `content.ts` — MDX frontmatter loaders (see "Content" above)
- `compile-mdx.tsx` — MDX string → React element at build time
- `reading-time.ts` — `estimateReadingMinutes()`, 200 wpm, whole minutes, minimum 1
- `tenure.ts` — single source of truth for the employment-start date (`2023-04-02`) and its formatters (`formatTenure`, `formatYearsPlus`, `formatPeriod`), consumed independently by `work.ts` and `research.ts`
- `theme-store.ts` — localStorage + `storage`-event external store for theme; `SSR_THEME = 'light'` matches the inline `ThemeScript` fallback in `layout.tsx`
- `utils.ts` — `cn()` classnames joiner, `getBasePath()`/`withBasePath()` for GitHub Pages basePath-safe asset URLs, `formatIsoDate()` for frontmatter dates

**`src/mdx-components.tsx`** — the MDX component map (`useMDXComponents`), passthrough for standard elements plus `Figure`/`Callout`/`Signal` exposed without an explicit per-file import. `h1` renders as an `<h2>` (see "Content" above) so a stray top-level `#` in future MDX can't produce a second `<h1>` on the page.

## package.json

- **Dependencies**: `@mdx-js/loader`, `@mdx-js/mdx`, `@mdx-js/react`, `@next/mdx`, `@vercel/analytics`, `gray-matter`, `next 16.2.6`, `react ^19.2.0`, `react-dom ^19.2.0`
- **DevDependencies**: `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint` + `eslint-config-next`, `prettier` + `prettier-plugin-tailwindcss`, `tailwindcss`, `typescript`, `vercel`
- **Scripts**: `dev`, `build`, `lint`, `typecheck`, `format`, `format:check`
- `engines.node >= 20`. No test framework.

## Repo-root docs

- **README.md** — deploy guide (Vercel primary via `npx vercel deploy`; GitHub Pages via `.github/workflows/deploy.yml`, needs `NEXT_PUBLIC_BASE_PATH`).
- **AGENTS.md** — product/design brief (tech stack, theme intent, dual audience, page list, coding rules, static-export constraints, both source profiles by their real filenames). Updated this phase — previously described the old six-page IA and referenced two filenames that don't exist.
- **CLAUDE.md** — architecture/conventions guide for Claude Code. Updated this phase to describe the current IA, the 8-module config split, and the hybrid typed-config + MDX content model.
- **Walid_Bin_Ataur_Rahman_Akash_profile.md** — industry résumé source-of-truth (experience, project responsibilities, verbatim Technical Skills list). Primary source for `/work`, `/work/[slug]`, `/cv`.
- **Walid_Bin_Ataur_Rahman_Akash_research_profile.md** — research/academic source-of-truth (research statement, richer project architecture detail including the AWS F2 §4.3 reference section, research interests/direction, the publication record). Primary source for `/research`, `/publications`, case-study content, and the deeper `/work/[slug]` project detail.
- **`.cursor/plans/vercel_deployment_readiness_12c52147.plan.md`** — completed plan documenting the migration to Vercel as primary host (confirms no root `vercel.json` needed; `NEXT_PUBLIC_BASE_PATH` empty for Vercel vs set for GitHub Pages project sites).
- **reference_hero_template.png** — design reference image for the hero layout, still not referenced in code.

## Untracked files at repo root (as of this writing)

- `dsi_logo_main.jpg` (~19KB) — not referenced anywhere in code (verified by repo-wide grep). The navbar/`/work` DSi wordmark is a separate, already-wired file (`public/dsi-logo.svg`, from the SVG formerly named `dsi_logo_navbar.svg` at repo root — that migration is done, resolving the prior "untracked, unwired" note about it).
- `reference_hero_template.png` (~556KB) — design reference, not referenced in code. Left as-is; Home's hero photo section (restored) matches its own circular-frame treatment rather than this file directly.
- `.claude/launch.json` — Claude Code Browser-pane dev-server config (`npm run dev` on port 3000), not part of the shipped site.

Check `git status` before assuming this list is still current.
