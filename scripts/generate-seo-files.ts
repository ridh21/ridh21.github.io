/**
 * Writes robots.txt, sitemap.xml and manifest.webmanifest into public/ before
 * each build, from the same site config and post index the pages use.
 * Runs with Node's built-in TypeScript support: `node scripts/generate-seo-files.ts`.
 */
import { writeFileSync } from "node:fs";
import { writing } from "../src/content/posts.ts";
import { absoluteUrl, site } from "../src/lib/site.ts";

const out = (name: string, body: string) => writeFileSync(new URL(`../public/${name}`, import.meta.url), body);

out("robots.txt", `User-Agent: *\nAllow: /\n\nHost: ${site.url}\nSitemap: ${site.url}/sitemap.xml\n`);

const latest = writing.map((p) => p.date).sort().at(-1);
const urls = [
  { loc: absoluteUrl("/"), lastmod: latest, priority: "1.0" },
  { loc: absoluteUrl("/research"), lastmod: latest, priority: "0.9" },
  { loc: absoluteUrl("/projects"), lastmod: latest, priority: "0.8" },
  ...writing.map((p) => ({ loc: absoluteUrl(`/writing/${p.slug}`), lastmod: p.date, priority: "0.7" })),
];
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
);

out(
  "manifest.webmanifest",
  JSON.stringify(
    {
      name: site.name,
      short_name: site.name,
      description: site.description,
      start_url: "/",
      display: "browser",
      background_color: site.themeColor,
      theme_color: site.themeColor,
      icons: [
        { src: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
        { src: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
      ],
    },
    null,
    2,
  ) + "\n",
);

console.log(`SEO files written for ${site.url}`);
