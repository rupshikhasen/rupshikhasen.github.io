# rupshikhasen.github.io

Personal site built with [Astro](https://astro.build) + Tailwind. Deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Editing content

Everything personal lives in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Name, headline, highlights, research focus, homepage experience cards, toolkit, teaching, certificates |
| `research.ts` | Publications (status: `published` / `in-press` / `under-review`) and conference presentations |
| `timeline.ts` | Full experience & education timeline on `/experience` |
| `social.ts` | LinkedIn / GitHub / X links |

Replace `public/cv/Rupshikha_Sen_CV.pdf` and `public/img/profile-pic.jpg` to update the CV and photo.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploying

In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Every push to `master` then rebuilds and publishes.
