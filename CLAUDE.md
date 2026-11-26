# CLAUDE.md

Personal site for Daniel Sheu, deployed at https://danieljsheu.github.io.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Font: Geist Sans via the `geist` npm package
- Keep dependencies minimal. No UI libraries.

## Deploy
- Static export: `output: "export"` and `images: { unoptimized: true }` in `next.config.ts`.
- GitHub Pages **user site** (repo `danieljsheu.github.io`), served from the root: **no `basePath`**.
- `public/.nojekyll` must stay.
- `.github/workflows/deploy.yml` builds on push to `main` and deploys `./out` with
  `configure-pages` → `upload-pages-artifact` → `deploy-pages`.
- OG image is a static `public/og.png` (Next's generated OG route is extensionless, which Pages serves with the wrong type).

## Design rules
- Single page: one centered column, max-width ~520px, lots of whitespace.
- White background, dark gray text; dark mode via `prefers-color-scheme` (CSS variables in `app/globals.css`).
- Order: name, gray one-liner, short blurb, links row (GitHub, LinkedIn, Email, Resume), small gray "Last updated" footer.
- No animations. No images except the favicon (`app/icon.svg`).

## Structure
- `lib/site.ts`: all content (name, tagline, links, last-updated). Edit copy here.
- `components/Shell.tsx`: the layout seam. All pages render inside it.
- Extending: add `/work` pages under `app/work/` (they inherit `Shell`); mount decorative
  desktop-style icons as a sibling layer in `app/layout.tsx`, not inside `Shell`.

## Commands
- `npm run dev` / `npm run build` (outputs `out/`) / `npm run typecheck`
- Commit in small steps with clear messages.
