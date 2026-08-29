# Akash Shankar — Portfolio

Personal portfolio for Akash Shankar, Full-Stack Engineer based in Bengaluru, India. Built with Next.js (App Router) and Tailwind CSS, deployed on Vercel.

## Stack

- Next.js + TypeScript + Tailwind CSS v4
- Fully static, dark theme, scroll animations (no heavy animation libraries)
- SEO: metadata, Open Graph, JSON-LD Person schema
- Résumé served from `public/akash-shankar-resume.pdf`

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploying to Vercel (free)

### Option A — GitHub + Vercel (recommended: auto-deploys on every push)

1. Create a new repo on GitHub (e.g. `portfolio`), then:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub.
3. Import the `portfolio` repo. Framework preset auto-detects Next.js — click **Deploy**.
4. You get a free URL like `https://portfolio-<your-name>.vercel.app`.

### Option B — Vercel CLI (no GitHub needed)

```bash
npm i -g vercel
vercel          # follow prompts, then:
vercel --prod
```

## Updating

After deploying via GitHub, any `git push` to `main` redeploys automatically.

## Content

All résumé content (skills, experience, projects, education, contact) lives in `lib/data.ts` — edit there to update the site.
