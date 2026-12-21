import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { profile } from "../src/content/profile.ts";

const dir = "public/media";
await mkdir(dir, { recursive: true });
const portrait = sharp("public" + profile.photo);
for (const size of [256, 512]) {
  await portrait.clone().resize(size, size).webp({ quality: 85 }).toFile(`${dir}/ridham-patel-${size}.webp`);
}

for (const file of await readdir("public/illustrations")) {
  if (!file.endsWith(".webp")) continue;
  const image = sharp("public/illustrations/" + file);
  for (const size of [320, 648]) {
    await image.clone().resize({ width: size }).avif({ quality: 54, effort: 4 })
      .toFile(`${dir}/${file.slice(0, -5)}-${size}.avif`);
  }
}
