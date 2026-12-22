export const profile = {
  name: "Ridham Patel",
  photo: "/Ridham-Patel-Indoor-Web.jpg",
  email: "ridhampatel2k4@gmail.com",
  university: "L.D. College of Engineering",
  universityUrl: "https://ldce.ac.in/",
  links: {
    "Google Scholar": "https://scholar.google.com/citations?user=jjLiEoYAAAAJ",
    GitHub: "https://github.com/ridh21",
    LinkedIn: "https://www.linkedin.com/in/ridhampatel2k4/",
    CV: "/Ridham_Patel_CV.pdf?v=3300384",
  },
};

export const lab = {
  name: "M.M. Patel Students Research Project Cell",
  url: "https://www.mmpsrpc.in/",
  role: "Undergraduate Researcher",
  dates: "Jan 2023 – August 2026",
  mentor: "Dr. Himani Trivedi",
  mentorUrl: "https://www.linkedin.com/in/dr-himani-trivedi-59210199/",
};

export const researchAreas = [
  { id: "topic-ml", name: "Machine Learning" },
  { id: "topic-vision", name: "Computer Vision" },
  { id: "topic-federated", name: "Federated Learning" },
  { id: "topic-unlearning", name: "Machine Unlearning" },
];

export const experience = [
  {
    id: "openxcell",
    employer: "Openxcell",
    url: "https://www.openxcell.com/",
    role: "Associate Software Engineer – AI",
    dates: "Aug 2025 – May 2026",
    points: [
      "Led backend development and infrastructure for Aynigma, a platform for testing the security of AI systems.",
      "Used NVIDIA Garak to test language model applications for prompt injection, jailbreaks and disclosure of personal information.",
      "Built safeguards with Guardrails AI and tested them against the failures we found before deployment.",
      "Developed retrieval-augmented generation pipelines so clients could query their own document collections.",
    ],
  },
  {
    id: "embs",
    employer: "IEEE EMBS Pune Chapter",
    url: "https://www.embs.org/",
    role: "Research Intern",
    dates: "Jun – Jul 2025",
    points: [
      "Compared ten neural network architectures for schizophrenia detection from EEG signals, measuring classification accuracy and inference time.",
      "Combined the models using ensemble stacking and achieved 96% accuracy in our experiments.",
      "Used Grad-CAM to examine which signal regions influenced predictions and compared them with known diagnostic markers.",
    ],
  },
  {
    id: "ipr",
    employer: "Institute for Plasma Research, Gandhinagar",
    url: "https://www.ipr.res.in/",
    role: "Software Development Intern",
    dates: "Aug – Nov 2024",
    points: [
      "Built data pipelines with pandas and NumPy to monitor experimental data.",
      "Helped migrate legacy tools to a web platform using Node.js, TypeScript and SQL.",
    ],
  },
];

export const writing = [
  {
    title: "Training on Data You Can’t See",
    slug: "federated-learning",
    kicker: "Federated Learning",
    date: "Nov 2026",
    isoDate: "2026-11-06",
    readingTime: "8 min read",
    description: "How hospitals, banks and phones can train one shared model without ever pooling their data, explained with pictures."
  },
  {
    title: "Teaching a Model to Forget",
    slug: "machine-unlearning",
    kicker: "Machine Unlearning",
    date: "Sep 2026",
    isoDate: "2026-09-16",
    readingTime: "9 min read",
    description: "Deleting your data from a database does not remove it from a trained model. What it takes to make a model truly forget, and how to check."
  },
  {
    title: "From Noise to Pictures",
    slug: "diffusion-models",
    kicker: "Diffusion Models",
    date: "Sep 2026",
    isoDate: "2026-09-16",
    readingTime: "9 min read",
    description: "How image generators like Stable Diffusion turn random static into a picture, one small clean-up step at a time."
  }
];
