/**
 * Projects shown as cards on the home page (the `featured` ones, by rank) and on /projects (all of them).
 *
 * To add or edit one:
 * - `background` names a sky in public/images/projects/bg/ (regenerate or add skies in scripts/generate-covers.ts,
 *   then run `pnpm covers`).
 * - `window` is the little app window drawn over the sky: a `title` for its top bar and one of a few
 *   layouts (code, stats, list, terminal, pills). Keep the content short; it is a picture, not documentation.
 *   The featured cards use `art` instead: a hand-drawn window per product, in src/components/project-art.tsx.
 * - `url` is where the card goes. External links open in a new tab.
 */
export type Background =
  | "peach"
  | "lavender"
  | "lagoon"
  | "sky"
  | "mint"
  | "dusk"
  | "sand"
  | "rose"
  | "ocean"
  | "lilac"
  | "citrus"
  | "storm"
  | "coral"
  | "aurora"
  | "glacier"
  | "periwinkle"
  | "seafoam"
  | "butter"
  | "blush";

/** Bespoke windows, drawn in src/components/project-art.tsx. */
export type ProjectArt =
  | "kavastra"
  | "mail-tracker"
  | "claude-switch"
  | "dealflow"
  | "say-do-watched"
  | "incident-commander"
  | "deepfake";

export type ProjectWindow =
  | {
      /** A bespoke window that draws its own title bar and contents. */
      variant: "art";
      art: ProjectArt;
    }
  | ({ title: string } & (
  | {
      /** Code lines. Quoted strings are drawn darker; the `highlight` line is tinted. */
      variant: "code";
      lines: string[];
      highlight?: number;
    }
  | {
      /** Label, bar and value rows; `bar` runs 0 to 1. The `highlight` row is drawn in the accent colour. */
      variant: "stats";
      rows: { label: string; value: string; bar: number }[];
      highlight?: number;
    }
  | {
      /** Rows with a status tick. */
      variant: "list";
      items: { label: string; meta?: string; done?: boolean }[];
    }
  | {
      /** `$ ` lines are commands; the rest is output. The `highlight` line is drawn in the accent colour. */
      variant: "terminal";
      lines: string[];
      highlight?: number;
    }
  | {
      /** Soft buttons; the `accent` one is drawn solid and tilted, like a sticker. */
      variant: "pills";
      items: string[];
      accent?: number;
    }
  ));

export type Project = {
  slug: string;
  title: string;
  /** One line, shown under the title. */
  description: string;
  url: string;
  repo?: string;
  year: number;
  background: Background;
  window: ProjectWindow;
  /** Shown on the home page, in this order (1 first). Keep it to four. */
  featured?: number;
  /** Shown in Academia mode (/research), in this order (1 first). Keep it to four. */
  academia?: number;
};

export const projects: Project[] = [
  {
    slug: "kavastra",
    title: "Kavastra",
    description: "Throws 363 known attacks at your LLM app, then blocks the ones that worked, in production.",
    url: "https://kavastra.vercel.app/",
    year: 2026,
    background: "lilac",
    academia: 2,
    featured: 1,
    window: { variant: "art", art: "kavastra" },
  },
  {
    slug: "mail-tracker",
    title: "Mail Tracker",
    description: "Read receipts for Gmail, drawn inside Gmail and self-hosted on Cloudflare.",
    url: "https://github.com/ridh21/mail-tracker",
    repo: "https://github.com/ridh21/mail-tracker",
    year: 2026,
    background: "mint",
    featured: 2,
    window: { variant: "art", art: "mail-tracker" },
  },
  {
    slug: "claude-switch",
    title: "claude-switch",
    description: "All your Claude Code logins on one machine, one keystroke apart.",
    url: "https://github.com/ridh21/claude-switch",
    repo: "https://github.com/ridh21/claude-switch",
    year: 2026,
    background: "peach",
    featured: 3,
    window: { variant: "art", art: "claude-switch" },
  },
  {
    slug: "dealflow",
    title: "DealFlow360",
    description: "Quote to cash for B2B teams: one policy drives discounts, approvals, fulfillment and billing.",
    url: "https://qubits-dealflow.vercel.app/",
    repo: "https://github.com/ridh21/qubits-dealflow",
    year: 2026,
    background: "sand",
    featured: 4,
    window: { variant: "art", art: "dealflow" },
  },
  {
    slug: "say-do-watched",
    title: "Say-Do-Watched",
    description: "A benchmark for whether LLM robot planners do what they say, even when unobserved.",
    url: "https://github.com/ridh21/embodied-llm-safety-bench",
    repo: "https://github.com/ridh21/embodied-llm-safety-bench",
    year: 2026,
    background: "seafoam",
    academia: 1,
    window: { variant: "art", art: "say-do-watched" },
  },
  {
    slug: "deepfake-detection",
    title: "Face-Swap Deepfake Detection",
    description: "Six detectors benchmarked across five deepfake datasets, then ensembled into one platform. SIH 2024 finalist.",
    url: "https://github.com/slantie/Drishtiksha",
    repo: "https://github.com/slantie/Drishtiksha",
    year: 2024,
    background: "blush",
    academia: 4,
    window: { variant: "art", art: "deepfake" },
  },
  {
    slug: "form-xray",
    title: "Form X-Ray",
    description: "A Chrome extension that lists every field a web form will ask before you fill it in.",
    url: "https://github.com/ridh21/form-xray",
    repo: "https://github.com/ridh21/form-xray",
    year: 2026,
    background: "lagoon",
    window: {
      title: "Application form",
      variant: "pills",
      items: ["Full name", "Email", "Why us?", "14 fields found"],
      accent: 3,
    },
  },
  {
    slug: "vendorbridge",
    title: "VendorBridge",
    description: "Procurement and vendor management, from the first RFQ to the paid invoice.",
    url: "https://qubits-vendorbridge.vercel.app",
    repo: "https://github.com/ridh21/qubits-vendorbridge",
    year: 2026,
    background: "periwinkle",
    window: {
      title: "RFQ-0127",
      variant: "stats",
      rows: [
        { label: "Acme Metals", value: "Rs 4.2L", bar: 0.62 },
        { label: "Northwind", value: "Rs 3.8L", bar: 0.56 },
        { label: "Globex", value: "Rs 5.1L", bar: 0.76 },
      ],
      highlight: 1,
    },
  },
  {
    slug: "incident-response-commander",
    title: "Incident Response Commander",
    description: "An OpenEnv environment that trains AI agents to handle production incidents.",
    url: "https://huggingface.co/spaces/ridhampatel2k4/incident-response-commander",
    repo: "https://github.com/ridh21/incident-response-commander",
    year: 2026,
    background: "butter",
    academia: 3,
    window: { variant: "art", art: "incident-commander" },
  },
  {
    slug: "superval",
    title: "SuperVal",
    description: "A fast, lightweight, TypeScript-first validation library.",
    url: "https://www.npmjs.com/package/superval",
    repo: "https://github.com/ridh21/superval",
    year: 2025,
    background: "glacier",
    window: {
      title: "schema.ts",
      variant: "code",
      lines: ["defineSchema({", '  name: "string",', '  age: "number|min:18",', '  email: "email",', "})"],
      highlight: 2,
    },
  },
  {
    slug: "t3code-claude-sync",
    title: "t3code-claude-sync",
    description: "Two-way chat sync between the Claude Code CLI and T3 Code.",
    url: "https://github.com/ridh21/t3code-claude-sync",
    repo: "https://github.com/ridh21/t3code-claude-sync",
    year: 2026,
    background: "storm",
    window: {
      title: "Threads",
      variant: "list",
      items: [
        { label: "Fix the build", meta: "Synced", done: true },
        { label: "Add projects page", meta: "Synced", done: true },
        { label: "Draft release notes", meta: "Syncing" },
      ],
    },
  },
  {
    slug: "kaggle-switch",
    title: "kaggle-switch",
    description: "Several Kaggle API accounts on one machine; pick one per shell or per command.",
    url: "https://github.com/ridh21/kaggle-switch",
    repo: "https://github.com/ridh21/kaggle-switch",
    year: 2026,
    background: "aurora",
    window: {
      title: "Terminal",
      variant: "terminal",
      lines: ["$ kgs use research", "kaggle now uses research", "$ kaggle competitions list"],
      highlight: 1,
    },
  },
  {
    slug: "ridebuddy",
    title: "RideBuddy",
    description: "Carpooling for companies, with live tracking and wallets. Runner-up at Odoo x KSV.",
    url: "https://github.com/ridh21/RideBuddy",
    repo: "https://github.com/ridh21/RideBuddy",
    year: 2026,
    background: "ocean",
    window: {
      title: "Find a ride",
      variant: "pills",
      items: ["From office", "To Gota", "3 seats left", "Book seat"],
      accent: 3,
    },
  },
  {
    slug: "taiyaari",
    title: "Taiyaari",
    description: "Festival stock and cash plans for Paytm merchants, over WhatsApp.",
    url: "https://github.com/ridh21/paytm-hackathon",
    repo: "https://github.com/ridh21/paytm-hackathon",
    year: 2026,
    background: "citrus",
    window: {
      title: "Diwali plan",
      variant: "list",
      items: [
        { label: "Stock up on sweets", meta: "Week 1", done: true },
        { label: "Festive offers", meta: "Week 2", done: true },
        { label: "Extra QR counter", meta: "Week 3" },
      ],
    },
  },
  {
    slug: "mongosync-drive",
    title: "mongosync-drive",
    description: "Exports MongoDB collections to CSV or JSON and uploads them to Google Drive on a schedule.",
    url: "https://github.com/ridh21/mongosync-drive",
    repo: "https://github.com/ridh21/mongosync-drive",
    year: 2025,
    background: "sky",
    window: {
      title: "sync.config.ts",
      variant: "code",
      lines: ["{", '  collection: "orders",', '  format: "csv",', '  cron: "0 2 * * *",', "}"],
      highlight: 3,
    },
  },
  {
    slug: "ridhauth",
    title: "ridhauth",
    description: "Email, password and Google sign-in for React and Node, scaffolded with one npx command.",
    url: "https://www.npmjs.com/package/ridhauth",
    repo: "https://github.com/ridh21/Authify",
    year: 2026,
    background: "rose",
    window: {
      title: "Terminal",
      variant: "terminal",
      lines: ["$ npx ridhauth@latest", "+ email and password", "+ Google OAuth", "+ password reset"],
      highlight: 2,
    },
  },
  {
    slug: "frisson",
    title: "Frisson",
    description: "Detailed micro-interaction components for Next.js, ready to copy.",
    url: "https://frisson-six.vercel.app",
    repo: "https://github.com/ridh21/frisson",
    year: 2026,
    background: "coral",
    window: {
      title: "frisson",
      variant: "pills",
      items: ["Hold to confirm", "Copy", "Like", "Copied!"],
      accent: 3,
    },
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured !== undefined)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export const academiaProjects = projects
  .filter((p) => p.academia !== undefined)
  .sort((a, b) => (a.academia ?? 0) - (b.academia ?? 0));
