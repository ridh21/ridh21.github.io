/**
 * Index of every post. The home page list, the sitemap and each post's
 * metadata all read from here. Each body lives in src/content/html/writing/<slug>.html.
 */
export type Post = {
  slug: string;
  title: string;
  /** Topic shown in the share image. */
  kicker: string;
  description: string;
  /** ISO date; the home list shows month and year. */
  date: string;
  readingTime: string;
  /** 800×502 image for the hover card on the home page. */
  cover: string;
  ogImage: string;
  ogImageAlt: string;
  /** Page script in public/scripts, if the page has interactive parts. */
  script?: string;
  /** Scripts the page script imports, preloaded alongside it. */
  scriptDeps?: string[];
};

const post = (p: Omit<Post, "cover" | "ogImage" | "ogImageAlt" | "script">): Post => ({
  ...p,
  cover: `/images/writing/${p.slug}/cover.webp`,
  ogImage: `/og/${p.slug}.png`,
  ogImageAlt: `Ridham Patel · Writing: ${p.title}`,
  // Highlights the current section in the "On this page" outline on wide screens.
  script: "post.js",
});

export const writing: Post[] = [
  post({
    slug: "federated-learning",
    title: "Training on Data You Can’t See",
    kicker: "Federated learning",
    description:
      "How hospitals, banks and phones can train one shared model without ever pooling their data, explained with pictures.",
    date: "2026-11-06",
    readingTime: "8 min read",
  }),
  post({
    slug: "machine-unlearning",
    title: "Teaching a Model to Forget",
    kicker: "Machine unlearning",
    description:
      "Deleting your data from a database does not remove it from a trained model. What it takes to make a model truly forget, and how to check.",
    date: "2026-09-16",
    readingTime: "9 min read",
  }),
  post({
    slug: "diffusion-models",
    title: "From Noise to Pictures",
    kicker: "Diffusion models",
    description:
      "How image generators like Stable Diffusion turn random static into a picture, one small clean-up step at a time.",
    date: "2026-09-16",
    readingTime: "9 min read",
  }),
];
