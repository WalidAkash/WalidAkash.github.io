# Portfolio Project Rules

You are building a production-ready personal portfolio website for a Design & Verification Engineer.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Prettier
- Responsive design
- SEO optimized
- Accessible UI
- Clean reusable component architecture

## Theme

- Professional
- Modern
- Minimal
- Light mode default, dark mode supported via toggle
- Engineering aesthetic
- Subtle animations only
- Fast loading

## Primary Audience

Dual audience, split by route (see "Pages" below):

- **Industry** — recruiters, ASIC/FPGA companies, hardware verification teams, engineering managers. Served primarily by `/work` and `/cv`.
- **Academic** — PhD admissions committees and faculty evaluating research fit. Served primarily by `/research`, `/publications`, and `/writing`.

Both audiences converge on `/` (identity + a fork into one of the two tracks) and `/contact` (fit statement split the same way).

## Site Requirements

- Mobile responsive
- Clean typography
- Reusable components
- Proper spacing and alignment
- Semantic HTML
- Accessibility support
- Smooth scrolling
- Optimized images
- Good Lighthouse score

## Pages

- `/` — Home: identity line + fork into Work / Research
- `/work` — industry positioning, experience, project index, case-studies index, skill map
- `/work/[slug]` — project detail (five: `riscv-vector-processor`, `axi4-memory-subsystem-verification`, `pcie-gen4-vip-integration`, `axi4-verification-ip`, `fpga-prototyping-riscv-soc`)
- `/work/case-studies` — case-studies index
- `/work/case-studies/[slug]` — case-study detail (MDX)
- `/research` — research statement, bridge argument, research interests, research direction, technical foundation
- `/publications` — citation, BibTeX, academic identity links
- `/writing` — writing index (merges standalone posts with case studies flagged `surfaces: ['writing']`)
- `/writing/[slug]` — standalone post detail (MDX; zero posts published as of this writing)
- `/cv` — résumé + academic CV, distinguished
- `/contact` — merged contact, fit split into DV roles vs. research collaboration/PhD supervision
- `/about`, `/skills`, `/projects`, `/experience` — legacy routes, now static `noindex` redirect stubs (meta-refresh + canonical) pointing at `/work`

## Global Features

- Sticky navbar
- Footer
- Dark/light mode toggle
- `CV` dropdown in the navbar (résumé and academic CV downloads); the footer links to `/cv`, which hosts the same two downloads
- Social links
- SEO metadata
- Favicon
- Open Graph support

## Coding Rules

- Extend the current codebase; do not rewrite from scratch.
- Use reusable components.
- Avoid unnecessary libraries.
- Keep code modular and minimal.
- Use Tailwind utility classes cleanly.
- Use TypeScript properly.
- Keep folder structure scalable.
- Add comments only where necessary.
- Ensure components are production quality.

## Static Export / GitHub Pages

- Configure `next.config.ts` for static export.
- Keep `output: 'export'`.
- Ensure compatibility with GitHub Pages.
- Do not use server-side rendering.
- Do not add API routes.
- All pages must be statically generated.
- Handle `basePath` properly.
- Keep asset paths compatible with GitHub Pages.
- Maintain GitHub Actions deployment workflow.
- Ensure static asset support.

## Content Assets

Two source profiles, split by audience — do not treat either as the single source of truth on its own:

- **`Walid_Bin_Ataur_Rahman_Akash_profile.md`** — the industry résumé profile: experience, project responsibilities, and the verbatim Technical Skills list. Primary source for `/work`, `/work/[slug]`, and `/cv`'s résumé.
- **`Walid_Bin_Ataur_Rahman_Akash_research_profile.md`** — the academic/research profile: research statement, richer project architecture detail (including the only source section written at case-study depth, §4.3 AWS F2), research interests and direction, and the publication record. Primary source for `/research`, `/publications`, and case-study content.
- **Profile Photo:** `public/walid_akash_profile_photo.png` — rendered as the circular hero image on Home, and also the fallback Open Graph/social-preview image in `src/lib/seo.ts`.
- **Résumé PDF:** `public/Walid_Bin_Ataur_Rahman_Akash_Resume.pdf`, served from `/cv`.
- **Academic CV PDF:** `public/Walid_Bin_Ataur_Rahman_Akash_Academic_CV.pdf`, served from `/cv`.

## Before Finishing Any Task

- Run lint.
- Check for TypeScript errors.
- Verify formatting.
- Ensure responsive behavior.
- Verify accessibility basics.
