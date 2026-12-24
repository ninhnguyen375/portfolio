# Portfolio

Personal site of Nguyen An Ninh, AI and full-stack developer.

**Live:** https://ninhnguyen375.github.io/portfolio/ (Vietnamese) and https://ninhnguyen375.github.io/portfolio/en/ (English)

## How it works

- React, TypeScript and Vite, with plain CSS
- Each language is prerendered to static HTML and then hydrated, so the page is readable before JavaScript loads
- All text lives in one typed file, `src/content.ts`, so both languages always have the same structure
- GitHub Actions type-checks, builds and publishes every push to `main`

## Run locally

```bash
pnpm install
pnpm dev
```

`pnpm build` writes the site to `dist/`. Set `BASE_PATH` when the site is not served from the domain root, and `SITE_URL` to add language links for search engines.
