import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";
import { profile, writing } from "../src/content/profile.ts";
import { projects } from "../src/content/projects.ts";
import { absolute, origin, preview } from "../src/content/site.ts";

const projectArt = {
  "incident-response": "federated-learning",
  "deepfakes": "machine-unlearning",
  "kavastra": "tools",
  "say-do-watched": "research",
};

const pages = [
  { path: "/" },
  { path: "/projects/", title: "Research and software projects", section: "Portfolio", art: "tools", text: "Machine learning, developer tools and applications" },
  ...projects.map(p => ({ path: "/projects/" + p.id + "/", title: p.name, art: projectArt[p.id], section: p.category, text: p.description })),
  ...writing.map(p => ({ path: "/writing/" + p.slug + "/", title: p.title, art: p.slug, section: p.kicker, text: p.description })),
];

const fonts = await Promise.all([400, 600].map(async weight => ({
  name: "Open Sans", weight, style: "normal",
  data: await readFile(`node_modules/@fontsource/open-sans/files/open-sans-latin-${weight}-normal.woff`),
})));
const portrait = await sharp("public" + profile.photo).resize(360, 360).jpeg({ quality: 94 }).toBuffer();
const burgundy = "#94304b";
const ink = "#23232a";
const block = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children);
const photo = (data, size, radius = 0) => h("img", {
  src: "data:image/jpeg;base64," + data.toString("base64"),
  width: size, height: size, style: { borderRadius: radius },
});
const collections = {
  "Research and AI": "research",
  "Developer Tools": "tools",
  "Applications and Extensions": "applications",
};

// Use the original profile photograph with Open Sans and a vector motif.
async function homeCard() {
  const source = await sharp("public" + profile.photo).resize(760, 760).jpeg({ quality: 96 }).toBuffer();
  const curves = Array.from({ length: 24 }, (_, i) =>
    h("path", {
      key: i,
      d: `M-10 ${582 + i * 4} C390 ${410 + i * 8} 700 ${850 - i * 6} 1210 ${417 + i * 10}`,
      stroke: burgundy, strokeWidth: 1.3, fill: "none",
    }));
  const tree = block({ width: 1200, height: 630, backgroundColor: "#fff",
    color: ink, fontFamily: "Open Sans", alignItems: "center", padding: "0 80px 54px", gap: 68 },
    h("svg", { width: 1200, height: 630, viewBox: "0 0 1200 630",
      style: { position: "absolute", top: 0, left: 0, opacity: 0.24 } }, ...curves),
    photo(source, 372, 22),
    block({ flexDirection: "column", alignItems: "flex-start", gap: 18 },
      block({ width: 74, height: 5, backgroundColor: burgundy, marginBottom: 6 }),
      block({ fontSize: 96, fontWeight: 600, lineHeight: 1.1, letterSpacing: -4 }, profile.name),
      block({ fontSize: 40, lineHeight: 1.25, color: burgundy, letterSpacing: -1 }, "Machine Learning Researcher")));
  return new ImageResponse(tree, { width: 1200, height: 630, fonts });
}

async function renderCard({ path, title, section, text, art }) {
  const article = path.startsWith("/writing/");
  const key = art || collections[section] || "tools";
  const artwork = await readFile("assets/social/" + key + ".jpg").catch(error => {
    if (error.code !== "ENOENT") throw error;
    console.warn("No artwork for " + key + ", using the profile illustration.");
    return readFile("assets/social/profile.jpg");
  });
  const line = block({ width: 42, height: 4, backgroundColor: burgundy });
  const category = block({ alignItems: "center", color: burgundy, gap: 14,
    fontSize: 22, letterSpacing: 0.3, fontWeight: 600 }, line, section);
  const credit = block({ alignItems: "center", gap: 17 }, photo(portrait, 65, 33),
    block({ flexDirection: "column", gap: 2 },
      block({ fontSize: 25, fontWeight: 600 }, profile.name),
      block({ fontSize: 19, color: burgundy }, new URL(origin).host)));
  const body = [category, block({ flexDirection: "column", gap: 22, width: "100%" },
        block({ fontSize: article ? 57 : title.length > 15 ? 49 : 56,
          fontWeight: 600, lineHeight: 1.1, letterSpacing: -1.8 }, title),
        block({ fontSize: 24, lineHeight: 1.38, color: "#4e4c50" }, text)), credit];
  const tree = block({ width: "100%", height: "100%", backgroundColor: "#fffefa",
    color: ink, fontFamily: "Open Sans" },
    block({ width: 570, height: 630, flexDirection: "column", justifyContent: "space-between",
      padding: "62px 38px 58px 54px" }, ...body),
    photo(artwork, 630));
  return new ImageResponse(tree, { width: 1200, height: 630, fonts });
}

await mkdir("public/og", { recursive: true });
for (const page of pages) {
  const card = page.path === "/" ? await homeCard() : await renderCard(page);
  const png = await card.arrayBuffer();
  await sharp(Buffer.from(png)).jpeg({ quality: 91, mozjpeg: true }).toFile("public" + preview(page.path));
}
await sharp("public/favicon.svg").resize(180, 180).png().toFile("public/apple-touch-icon.png");
await writeFile("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${absolute("/sitemap.xml")}\n`);
await writeFile("public/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(({ path }) => `  <url><loc>${absolute(path)}</loc></url>`),
  '</urlset>', '',
].join('\n'));
