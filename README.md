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
| Jobs on the Experience timeline | `src/data/experience.ts` |
| Work projects shown under a job | `src/content/works/metrix/*.md` (`order` sets the order) |
| Project write-ups | `src/pages/project/**/*.md` (layout: `src/layouts/project.astro`) |
| Perfboard Designer case study | `src/pages/project/perfboard-designer.astro` |
| Perfboard Designer "open in editor" boards | `src/data/perfboard-examples/*.json`; share links are generated at build time by `src/lib/perfboard.ts` |
| Blog posts | fetched from the DEV API at build time (`src/lib/devto.ts`); if DEV is unreachable, `src/data/articles-snapshot.json` is used instead |
| Colours, type and shared styles | `src/styles/global.scss` |
| Sitemap | `src/pages/sitemap-index.xml.ts` and `sitemap-0.xml.ts` |
