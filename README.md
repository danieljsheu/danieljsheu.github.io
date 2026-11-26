# danieljsheu.github.io

Minimal personal site. Next.js (App Router) + TypeScript + Tailwind, statically exported to GitHub Pages.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npx serve out    # preview the production build
```

## Deploy
1. Repo must be `danieljsheu/danieljsheu.github.io` (user site, no basePath).
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` builds and publishes `./out`.

## Editing
- Copy and links: `lib/site.ts`
- Resume: replace `public/resume.pdf`
- OG image: replace `public/og.png` (1200×630)
