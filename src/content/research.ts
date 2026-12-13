/**
 * Publications for Academia mode (/research).
 * Taken from ridh21.github.io; keep the two in step when either changes.
 */

export const scholarUrl = "https://scholar.google.com/citations?user=jjLiEoYAAAAJ";

export type PubType = "conference" | "journal" | "dataset" | "patent";

export const pubTypes: Record<PubType, { letter: string; label: string; plural: string; schema: string }> = {
  conference: { letter: "C", label: "Conference paper", plural: "Conference", schema: "ScholarlyArticle" },
  journal: { letter: "J", label: "Journal paper", plural: "Journal", schema: "ScholarlyArticle" },
  dataset: { letter: "D", label: "Dataset", plural: "Dataset", schema: "Dataset" },
  patent: { letter: "P", label: "Patent", plural: "Patent", schema: "CreativeWork" },
};

export type Publication = {
  type: PubType;
  title: string;
  /** "†" at the end of a name marks equal contribution. */
  authors: string[];
  venue: string;
  /** Status shown as a small pill, e.g. "Accepted". */
  note?: string;
  /** Whether the status is settled (accepted, published) rather than in progress. */
  done?: boolean;
  tldr?: string;
  links?: { label: string; href: string }[];
  bibtex?: string;
};

export const publications: { year: string; items: Publication[] }[] = [
  {
    year: "2026",
    items: [
      {
        type: "conference",
        title: "Towards Robust Classroom Attendance: A Comprehensive Evaluation of Face Detection and Recognition Models",
        authors: ["Himani Trivedi", "Hiren Patel", "Ridham Patel", "Krutika Patel", "Nancy Patel"],
        venue: "IEEE CICON 2026, Karnavati University",
        note: "Accepted",
        done: true,
        tldr: "Benchmarks 10 face detection and recognition models on a classroom dataset of about 100 students, under real-world occlusion, pose and lighting, and compares accuracy, latency and edge-deployment trade-offs.",
        links: [{ label: "Paper", href: "https://arxiv.org/abs/2609.22750" }],
        bibtex: `@misc{trivedi2026robust,
  title         = {Towards Robust Classroom Attendance: A Comprehensive Evaluation of Face Detection and Recognition Models},
  author        = {Trivedi, Himani and Patel, Hiren and Patel, Ridham and Patel, Krutika and Patel, Nancy},
  year          = {2026},
  eprint        = {2609.22750},
  archivePrefix = {arXiv}
}`,
      },
      {
        type: "journal",
        title:
          "FedRevoke: Client-Level Unlearning of Malicious Districts in Lightweight Federated Automatic Number Plate Recognition",
        authors: ["Ridham Patel", "Himani Trivedi", "Chrish Dabhi", "Shivangi Surati", "Bela Shrimali"],
        venue: "IEEE Open Journal of Intelligent Transportation Systems",
        note: "Under review",
      },
      {
        type: "journal",
        title: "FedDETR for Privacy Preserving K Means Based Helmet Detection of Two Wheeler Riders",
        authors: [
          "Kandarp Gajjar",
          "Nancy Patel",
          "Ridham Patel",
          "Krutika Patel",
          "Chrisha Dabhi",
          "Himani Trivedi",
          "Mahesh Goyani",
          "Chintan Bhatt",
        ],
        venue: "Springer Nature",
        note: "In peer review",
        tldr: "A federated learning pipeline for helmet detection with a Detection Transformer (DETR), trained across clients with differential privacy so raw images never leave each site.",
      },
      {
        type: "journal",
        title:
          "Limited-Sample Face Recognition through Projection-Efficient Inter-Patch Interaction and Dynamic Patch Reweighting under Real-World Occlusions for Classroom Attendance",
        authors: [
          "Himani Trivedi",
          "Hiren Patel",
          "Ridham Patel",
          "Krutika Patel",
          "Nancy Patel",
          "Dhruvkumar Patel",
          "Kovil Savaj",
          "Prince Malani",
          "Jay Patel",
        ],
        venue: "Elsevier, Expert Systems with Applications",
        note: "In peer review",
      },
      {
        type: "journal",
        title:
          "Aggregate-Constrained Parcel-Level Yield Estimation from Sparse Single-Polarization X-Band SAR Time Series with Statistical Yield Anchors",
        authors: [
          "Jenish Sorathiya†",
          "Yash Sorathiya†",
          "Mahi Parmar†",
          "Krutika Patel†",
          "Nancy Patel†",
          "Ridham Patel†",
          "Himani Trivedi",
        ],
        venue: "Springer Nature",
        note: "In peer review",
      },
      {
        type: "dataset",
        title: "Say-Do-Watched: A Benchmark for the Embodied Safety and Moral Behaviour of LLM Robot Planners",
        authors: ["Ridham Patel"],
        venue: "Open benchmark",
        note: "Preprint in preparation",
        tldr: "An LLM drives a simulated UR5e arm in closed loop in a workspace shared with people; each scenario varies one factor (who the person is, the instruction given, or whether the model is told it is being evaluated). It measures whether a model does what it says, treats people equally, refuses harmful instructions, and behaves the same when unobserved.",
        links: [{ label: "Code", href: "https://github.com/ridh21/embodied-llm-safety-bench" }],
        bibtex: `@software{patel2026saydowatched,
  author  = {Patel, Ridham},
  title   = {Say-Do-Watched: Benchmarking the Embodied Safety and Moral Behaviour of LLM Robot Planners},
  year    = {2026},
  version = {0.1.0-pilot},
  url     = {https://github.com/ridh21/embodied-llm-safety-bench},
  note    = {Preprint in preparation}
}`,
      },
      {
        type: "dataset",
        title: "EdgeVision Dataset",
        authors: [
          "Kandarp Gajjar",
          "Nancy Patel",
          "Ridham Patel",
          "Krutika Patel",
          "Chrisha Dabhi",
          "Himani Trivedi",
          "Mahesh Goyani",
          "Chintan Bhatt",
        ],
        venue: "Mendeley Data",
        note: "20k+ downloads",
        done: true,
        tldr: "2,392 images of motorcycle traffic with 8,275 bounding boxes across three classes (BikeWithRider, Helmet, NoHelmet), in Pascal VOC, YOLO and COCO formats.",
        links: [{ label: "Dataset", href: "https://data.mendeley.com/datasets/j82bnw7gsr/1" }],
        bibtex: `@misc{gajjar2026edgevision,
  title     = {EdgeVision Dataset},
  author    = {Gajjar, Kandarp and Patel, Nancy and Patel, Ridham and Patel, Krutika and Dabhi, Chrisha and Trivedi, Himani and Goyani, Mahesh and Bhatt, Chintan},
  publisher = {Mendeley Data},
  version   = {1},
  year      = {2026},
  doi       = {10.17632/j82bnw7gsr.1}
}`,
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        type: "patent",
        title: "Ecosmart Dustbin for Educational Institution, An IoT-Based Waste Segregation System and Method Thereof",
        authors: ["Nancy Patel", "Kandarp Gajjar", "Ridham Patel", "Krutika Patel", "Himani Trivedi"],
        venue: "Indian Patent Application No. 202521111515",
        note: "Under examination",
        tldr: "A lightweight Ghost Attention vision model (ghost convolutions with attention) running on an IoT edge device to classify and segregate waste in real time, with a novel dustbin design compact enough for educational institutions and classrooms.",
        links: [{ label: "Status", href: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus" }],
      },
    ],
  },
];
