# Ridham Patel · Academic portfolio

The academic portfolio at [ridhampatel.com](https://ridhampatel.com/) uses Next.js, shadcn/ui (Radix Nova), Tailwind CSS v4 and locally hosted Open Sans. The layout draws inspiration from [Jiajun Wu](https://jiajunwu.com/#home) and [Jon Barron](https://jonbarron.info/).

Pushes to `main` trigger the [GitHub Pages workflow](.github/workflows/deploy-pages.yml). It builds the static site, checks the page metadata and sitemap, then deploys `out/`.

## Preview

Use Node.js 22.18+ and pnpm. Run `pnpm install` once, then `pnpm dev`. Open [the preview](http://127.0.0.1:3123/#home).

## Comment on the preview

On desktop, open the [Agentation](https://www.agentation.com/) toolbar at the bottom right, click an element or select text, write a comment and choose **Add**. Ask Codex to check the Agentation comments. You can also use **Copy feedback** to paste a formatted list into a chat.

The dev command runs the local feedback server on 127.0.0.1:4747. Notes persist in Agentation’s local database. Run `pnpm feedback` to print pending notes from the local server. The production export excludes the toolbar.

## Editing

- Edit contact links, research areas, experience and writing metadata in [src/content/profile.ts](src/content/profile.ts). The `lab` record provides the undergraduate affiliation and mentor shown in the bio and experience section. Full articles live in `src/content/writing/<slug>.html`. Each section heading with an ID becomes a link in the desktop outline.
- The [projects list](src/content/projects.ts) powers both the full archive and the homepage. Mark an entry with `selected: true` to highlight it on the homepage. Each project has a generated page at `/projects/<id>/` with a question, approach, and example.
- Edit the biography, research paragraphs and dated news in [src/pages/index.tsx](src/pages/index.tsx).
- Edit papers, datasets and patent information in [src/content/publications.ts](src/content/publications.ts). The source is grouped by year. The page shows a chronological list and offers filters for type, year and topic. Each needs a unique lowercase ID, at least one topic and a plain-language summary in `summary`. Use `#paper-id`, `#topic-vision` or `#2026` to link directly to a paper, topic or year.
- The publication list uses generated editorial illustrations in `public/illustrations/<id>.webp`. They are conceptual illustrations, not research evidence. The Summary button shows the plain-language description and any submission details. For a published work, set `bibtex` to its official citation. Journal submissions and the patent application use the available metadata to generate a draft citation if no BibTeX is supplied.
- Replace [the photo](public/Ridham-Patel-Indoor-Web.jpg) with a portrait and [the CV](public/Ridham_Patel_CV.pdf) with an updated PDF using the same filenames. Tailwind theme tokens live in [src/globals.css](src/globals.css). Layout rules live in [src/style.css](src/style.css) and the page components.

## Build

Run `pnpm typecheck`, `pnpm build` and `pnpm check:seo`. The static site is written to `out/`. Serve it from an HTTP server at the root of a domain. To check locally, run `python3 -m http.server 3124 --bind 127.0.0.1 --directory out`.

## Search and social previews

- Set the production origin once in [site.ts](src/content/site.ts). It is currently `https://ridhampatel.com`. Keep the trailing slash on directory URLs. The former `/research/` link forwards to the homepage research section.
- [Seo.tsx](src/components/Seo.tsx) renders a single string for each title, canonical tags, Open Graph and Twitter cards, and JSON-LD in the initial HTML. The homepage describes the researcher, the archive lists projects, and articles include publication dates. The error page stays out of the sitemap.
- `pnpm dev` and `pnpm build` generate the portrait sizes, illustration variants, social cards, icons, sitemap and robots.txt from local files. After editing titles or slugs during development, run `pnpm assets` to refresh generated files. For a new route type, add it to [social.mjs](scripts/social.mjs) too.
- `pnpm check:seo` checks the static export for missing or duplicate page metadata, broken sharing images and mismatches between pages and the sitemap. Inspect the generated images in `public/og/` when adding a long title.
- [Social artwork](assets/social/) contains the generated source illustrations. Article illustrations use the slug as the filename. Projects use the category defaults or the project-specific choices in `scripts/social.mjs`. The homepage card uses the original profile photo, Open Sans and vector lines. Next ImageResponse typesets all cards.
- Open Sans Latin is bundled in `src/fonts/` with its license. The WOFF2 is from @fontsource-variable/open-sans 5.3.1, restricted to weights 400–700 with FontTools and subset with all Unicode characters retained and hinting removed.
- [optimize-export.mjs](scripts/optimize-export.mjs) gives the content a chance to render before fetching the Next.js bundles. Input starts loading immediately if it occurs first. Loading also starts after 250 ms if the browser hasn't reported a paint. Run Lighthouse against the served `out/` directory. Check that menu, filters, citations, article contents and scroll controls work there after a Next.js upgrade.
