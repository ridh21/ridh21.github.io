import assert from "node:assert/strict";
import { glob, readFile } from "node:fs/promises";
import sharp from "sharp";
import { absolute, preview } from "../src/content/site.ts";

// Read the static files as served, before React has a chance to change the head.
const read = path => readFile("out/" + path, "utf8");
const sitemap = await read("sitemap.xml");
const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);
const titles = new Set();
const descriptions = new Set();
const images = new Set();
const indexable = [];
for await (const file of glob("**/index.html", { cwd: "out" })) {
  const path = "/" + file.slice(0, -"index.html".length);
  const html = await read(file);
  if (path === "/404/" || path === "/research/") continue;
  const head = html.split("</head>")[0];
  const title = head.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
  const meta = key => head.match(new RegExp('<meta (?:property|name)="' + key + '" content="([^"]+)"'))?.[1];
  const description = meta("description");
  const url = absolute(path);
  const image = preview(path);
  assert(title && description, file + " needs a static title and description");
  assert(head.includes('<link rel="canonical" href="' + url + '"'), file);
  assert(!meta("robots")?.includes("noindex"), file);
  assert.equal(meta("og:url"), url);
  for (const prefix of ["og", "twitter"]) {
    assert.equal(meta(prefix + ":title"), title);
    assert.equal(meta(prefix + ":description"), description);
    assert.equal(meta(prefix + ":image"), absolute(image));
    assert(meta(prefix + ":image:alt"), file);
  }
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1] ?? "null");
  assert.equal(json?.url, url);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, file);
  const { width, height, format } = await sharp("out" + image).metadata();
  assert.deepEqual([width, height, format], [1200, 630, "jpeg"], image);
  titles.add(title);
  descriptions.add(description);
  images.add(image);
  indexable.push(url);
}

assert(indexable.length > 0);
assert.deepEqual(indexable.sort(), urls.sort());
for (const set of [titles, descriptions, images]) assert.equal(set.size, urls.length, "Duplicate page metadata");
assert((await read("robots.txt")).includes("Sitemap: " + absolute("/sitemap.xml")));
assert((await read("404.html")).includes('name="robots" content="noindex"'));
assert((await read("research/index.html")).includes("url=/#research"));
console.log("Verified " + urls.length + " static pages, sharing cards, sitemap, robots.txt, 404 and legacy research link.");
