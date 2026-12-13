/**
 * Draws the dithered pixel-cloud skies behind the project cards and writes them to
 * public/images/projects/bg/<name>.png. Each sky is fractal value noise, quantised
 * to a small palette with ordered (Bayer 8×8) dithering, stored as a tiny
 * indexed-colour PNG and scaled up in the browser with `image-rendering: pixelated`.
 * Deterministic: the same seed always gives the same file. No dependencies.
 *
 * Run with `pnpm covers` (`node scripts/generate-covers.ts`).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

/** 800×502 card art at 4 screen pixels per sky pixel. */
const W = 200;
const H = 126;

type Sky = {
  /** Colours from the open sky (first) to the brightest cloud core (last). */
  ramp: string[];
  seed: number;
  /** Noise scale in sky pixels; bigger means bigger clouds. */
  scale: number;
  /** How far the clouds rise from the bottom edge (0 none, 1 strong). */
  lift: number;
  /** Overall cloud cover: shifts the noise up or down. */
  cover: number;
};

const skies: Record<string, Sky> = {
  peach: { ramp: ["#f0a7ae", "#f4b3b1", "#f7c3bf", "#fcdbd1", "#fff6ec"], seed: 11, scale: 46, lift: 0.25, cover: 0.08 },
  lavender: { ramp: ["#6d6fc5", "#8c83d0", "#dda7c1", "#f7c7bc", "#fad6c0"], seed: 23, scale: 40, lift: 0.55, cover: -0.06 },
  lagoon: { ramp: ["#59b5ad", "#83ccbd", "#d5e9d3", "#eff7df", "#f9f9e7"], seed: 37, scale: 44, lift: 0.45, cover: -0.02 },
  // Mail Tracker: the opened-tick blue (#34b7f1), paled.
  sky: { ramp: ["#97cdf0", "#a9d7f3", "#c4e5f7", "#e3f3fb", "#fbfeff"], seed: 41, scale: 42, lift: 0.3, cover: 0.0 },
  mint: { ramp: ["#7fc8a0", "#a3d9b4", "#cdebd0", "#eaf6e6", "#fbfdf6"], seed: 53, scale: 48, lift: 0.35, cover: 0.0 },
  dusk: { ramp: ["#3f3f8f", "#6a58a8", "#c27aa6", "#f2a08f", "#fcd2a8"], seed: 67, scale: 40, lift: 0.6, cover: -0.08 },
  sand: { ramp: ["#e3b47c", "#eec594", "#f5d9b3", "#fbecd5", "#fff9ef"], seed: 71, scale: 50, lift: 0.3, cover: 0.04 },
  rose: { ramp: ["#d9708f", "#e690a8", "#f2b8c6", "#fadbe2", "#fff3f5"], seed: 83, scale: 42, lift: 0.4, cover: -0.02 },
  ocean: { ramp: ["#2f6aa8", "#3f86bf", "#7fbcd9", "#c9e6ef", "#f2fbfb"], seed: 97, scale: 46, lift: 0.35, cover: -0.04 },
  lilac: { ramp: ["#a58bd6", "#bba4e0", "#d6c6ee", "#ece4f7", "#fbf8fe"], seed: 103, scale: 44, lift: 0.3, cover: 0.02 },
  citrus: { ramp: ["#f2b33d", "#f6c763", "#f9dc95", "#fcefc8", "#fffbee"], seed: 113, scale: 46, lift: 0.3, cover: 0.0 },
  storm: { ramp: ["#4d5a73", "#68778f", "#98a6b8", "#cbd4de", "#eef2f6"], seed: 127, scale: 40, lift: 0.4, cover: 0.02 },
  coral: { ramp: ["#e8705f", "#f08f78", "#f6b59c", "#fbd9c6", "#fff3ea"], seed: 131, scale: 44, lift: 0.45, cover: -0.04 },
  aurora: { ramp: ["#2d6b78", "#3f9a8f", "#8fd0a6", "#dcefc6", "#f7fbe9"], seed: 149, scale: 42, lift: 0.5, cover: -0.06 },
  // Kavastra: its brand blue (#2f7bf2) easing into the teal of its shield (#17b3a6), paled to a morning sky.
  glacier: { ramp: ["#a9c3f6", "#b9d0f8", "#c8e8ec", "#e2f5f1", "#f8fdfc"], seed: 157, scale: 44, lift: 0.4, cover: -0.02 },
  // DealFlow360: its hero's periwinkle-to-mint glow around the brand blue (#357dff), paled.
  periwinkle: { ramp: ["#b3bdf6", "#c2cbf8", "#d3dbfa", "#e2f3f3", "#f8faff"], seed: 163, scale: 46, lift: 0.4, cover: -0.02 },
  // Academia-mode cards: pale teal, butter and blush, as light as peach and lilac.
  seafoam: { ramp: ["#8fd3c4", "#a8ddd0", "#c9ebe2", "#e6f6f1", "#fafefd"], seed: 173, scale: 44, lift: 0.35, cover: 0.0 },
  butter: { ramp: ["#efcf74", "#f4db93", "#f8e8bb", "#fcf4dc", "#fffdf6"], seed: 181, scale: 48, lift: 0.3, cover: 0.02 },
  blush: { ramp: ["#e8a6c1", "#eeb9cf", "#f5d1df", "#fbe8ef", "#fff9fb"], seed: 191, scale: 44, lift: 0.35, cover: 0.0 },
};

/* ---------- noise ---------- */

function hash(x: number, y: number, seed: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

function valueNoise(x: number, y: number, seed: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const a = hash(xi, yi, seed);
  const b = hash(xi + 1, yi, seed);
  const c = hash(xi, yi + 1, seed);
  const d = hash(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, seed: number) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let o = 0; o < 5; o++) {
    sum += amp * valueNoise(x * freq, y * freq, seed + o * 101);
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / 0.96875; // normalise to about 0..1
}

/* ---------- dithering ---------- */

const bayer8 = (() => {
  const m = [[0]];
  let n = 1;
  let cur = m;
  while (n < 8) {
    const next: number[][] = Array.from({ length: n * 2 }, () => new Array(n * 2).fill(0));
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const v = cur[y][x] * 4;
        next[y][x] = v;
        next[y][x + n] = v + 2;
        next[y + n][x] = v + 3;
        next[y + n][x + n] = v + 1;
      }
    cur = next;
    n *= 2;
  }
  return cur.map((row) => row.map((v) => (v + 0.5) / 64));
})();

function render(sky: Sky) {
  const levels = sky.ramp.length - 1;
  const out = new Uint8Array(W * H);
  // Clouds are wider than they are tall; a slow warp keeps the edges billowy.
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const wx = x + 10 * (fbm(x / 60, y / 60, sky.seed + 7) - 0.5);
      const wy = y + 6 * (fbm(x / 60 + 31, y / 60, sky.seed + 9) - 0.5);
      let n = fbm(wx / sky.scale, (wy / sky.scale) * 1.7, sky.seed);
      n += sky.cover + 0.4 * sky.lift * (y / H - 0.5);
      // Contrast: flat sky and flat cloud bodies, with a band of dither where they meet.
      const t = Math.min(1, Math.max(0, (n - 0.36) / 0.36));
      const v = t * levels + (bayer8[y & 7][x & 7] - 0.5) * 0.95;
      out[y * W + x] = Math.min(levels, Math.max(0, Math.round(v)));
    }
  }
  return out;
}

/* ---------- PNG (indexed colour) ---------- */

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf: Uint8Array) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(new TextEncoder().encode(type), 4);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function encodePng(pixels: Uint8Array, ramp: string[]) {
  const bitDepth = ramp.length <= 4 ? 2 : ramp.length <= 16 ? 4 : 8;
  const perByte = 8 / bitDepth;
  const rowBytes = Math.ceil(W / perByte);
  const raw = new Uint8Array((rowBytes + 1) * H);
  for (let y = 0; y < H; y++) {
    const row = y * (rowBytes + 1);
    raw[row] = 0; // filter: none (indexed images compress best unfiltered)
    for (let x = 0; x < W; x++) {
      const shift = 8 - bitDepth * ((x % perByte) + 1);
      raw[row + 1 + Math.floor(x / perByte)] |= pixels[y * W + x] << shift;
    }
  }
  const ihdr = new Uint8Array(13);
  const v = new DataView(ihdr.buffer);
  v.setUint32(0, W);
  v.setUint32(4, H);
  ihdr.set([bitDepth, 3, 0, 0, 0], 8);
  const plte = new Uint8Array(ramp.flatMap((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))));
  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("PLTE", plte),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", new Uint8Array()),
  ];
  return Buffer.concat(parts);
}

/* ---------- write ---------- */

const dir = new URL("../public/images/projects/bg/", import.meta.url);
mkdirSync(dir, { recursive: true });
for (const [name, sky] of Object.entries(skies)) {
  const png = encodePng(render(sky), sky.ramp);
  writeFileSync(new URL(`${name}.png`, dir), png);
  console.log(`${name}.png  ${(png.length / 1024).toFixed(1)} KB`);
}
