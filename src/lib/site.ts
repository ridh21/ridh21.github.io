/**
 * Everything that identifies the person behind the site lives here.
 * Swap these values (and the content in src/content) to make the site yours.
 */
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl().replace(/\/$/, ""),
  name: "Ridham Patel",
  role: "ML Engineer & Researcher",
  /** Home page <title>; other pages use "<page> | name". */
  homeTitle: "Ridham Patel · ML Engineer & Researcher",
  description:
    "Ridham Patel is a machine learning engineer and researcher, and a master’s student at LDCE working on computer vision, machine unlearning and federated learning. Previously AI engineer at Openxcell.",
  /** Other spellings people search for, used in structured data. */
  alternateNames: ["Ridham", "ridh21"] as string[],
  jobTitle: "Machine Learning Engineer and Researcher",
  knowsAbout: ["Machine learning", "Computer vision", "Machine unlearning", "Federated learning", "AI red teaming"],
  /** Where the person studies or works now. */
  affiliation: { name: "L.D. College of Engineering", alternateName: "LDCE", url: "https://ldce.ac.in" },
  alumniOf: [{ name: "Openxcell", url: "https://www.openxcell.com" }] as { name: string; url?: string }[],
  resume: "/Ridham_Patel_CV.pdf",
  twitter: { handle: "@ridhampatel2k4", url: "https://twitter.com/ridhampatel2k4" },
  github: { url: "https://github.com/ridh21" },
  linkedin: "https://www.linkedin.com/in/ridhampatel2k4/",
  scholar: "https://scholar.google.com/citations?user=jjLiEoYAAAAJ",
  ogImage: "/og/home.png",
  themeColor: "#fcfcfc",
  /** Page colour in dark mode (--color-page in globals.css). */
  themeColorDark: "#111111",
  locale: "en_US",
} as const;

export const sameAs = [site.twitter.url, site.github.url, site.linkedin, site.scholar];

export function absoluteUrl(path = "/") {
  return `${site.url}${path === "/" ? "/" : path}`;
}
