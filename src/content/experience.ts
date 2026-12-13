/**
 * Roles shown in the Experience section on the home page, newest first.
 * The first entry is shown expanded; the rest open on click.
 */
export type Role = {
  role: string;
  company: string;
  url: string;
  /** Square logo in public/images/experience, or "openxcell" / "embs" for an inline SVG mark. */
  logo: string;
  /** ISO month, e.g. "2025-08". */
  start: string;
  /** ISO month, or omit while the role is ongoing. */
  end?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    role: "Associate Software Engineer – AI",
    company: "Openxcell",
    url: "https://www.openxcell.com",
    logo: "openxcell",
    start: "2025-08",
    end: "2026-05",
    points: [
      "Lead developer on Aynigma, a platform for red-teaming and blue-teaming AI systems, owning its core backend architecture and infrastructure.",
      "Red-teamed client LLM applications with NVIDIA Garak, probing for jailbreaks, prompt injection and PII leakage.",
      "Built Guardrails AI defences for the failure modes we found, and checked that they blocked them before deployment.",
      "Built retrieval-augmented generation pipelines that ground model answers in each client’s own documents.",
      "Shipped custom AI solutions for international clients in Saudi Arabia and Australia.",
    ],
  },
  {
    role: "Research Intern",
    company: "IEEE EMBS Pune Chapter",
    url: "https://www.embs.org",
    logo: "embs",
    start: "2025-06",
    end: "2025-07",
    points: [
      "Compared 10 deep learning architectures, including ResNet50, EfficientNetB2 and DenseNet121, for EEG-based schizophrenia detection, measuring accuracy and latency.",
      "Reached 96% accuracy with ensemble stacking.",
      "Used Grad-CAM to check which signal regions drove predictions, against known diagnostic markers.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Institute for Plasma Research, Gandhinagar",
    url: "https://www.ipr.res.in",
    logo: "/images/experience/ipr.webp",
    start: "2024-08",
    end: "2024-11",
    points: [
      "Migrated legacy systems to a web platform built with Node.js, TypeScript and SQL.",
      "Built data pipelines with Pandas and NumPy for monitoring experimental data.",
    ],
  },
];
