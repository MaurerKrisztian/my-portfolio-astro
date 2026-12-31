# Portfolio

https://www.maurerkrisztian.com/

Personal site built with [Astro](https://astro.build), deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push.

## Run it

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static site in dist/
npm run preview  # serve dist/
```

## Where things live

| What | Where |
| --- | --- |
| Name, contact details, social links, navigation | `src/data/site.ts` |
| Project cards (home page) | `src/data/projects.ts` |
| Downloadable CV | `public/assets/cv.pdf` (check the contact details against `src/data/site.ts`) |
| Perfboard Designer adoption figures | Dated `usage` snapshot in `src/lib/perfboard.ts` |
| Jobs on the Experience timeline | `src/data/experience.ts` |
| Work projects shown under a job | `src/content/works/metrix/*.md` (`order` sets the order) |
| Project write-ups | `src/pages/project/**/*.md` (layout: `src/layouts/project.astro`) |
| Perfboard Designer case study | `src/pages/project/perfboard-designer.astro` |
| Perfboard Designer examples | `exampleBoards` in `src/lib/perfboard.ts` uses the editor’s example IDs for Open and Run. Matching SVGs live in `public/assets/project/perfboard-designer/examples/`. The Arduino and embedded stripboard demos use `src/data/perfboard-examples/*.json`. |
| Selected writing | Edit `featured` in `src/lib/devto.ts` to choose the DEV article IDs, topics and display titles in homepage order. The build falls back to `src/data/articles-snapshot.json` if DEV is unreachable. |
| All posts | The homepage links directly to the DEV profile. `src/pages/blog.astro` redirects old bookmarks there. |
| Colours, type and shared styles | `src/styles/global.scss` |
| Sitemap | `src/pages/sitemap-index.xml.ts` and `sitemap-0.xml.ts` |
