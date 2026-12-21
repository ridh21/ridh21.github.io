export const topics = {
  ml: "Machine Learning",
  federated: "Federated Learning",
  unlearning: "Machine Unlearning",
  vision: "Computer Vision",
  safety: "AI Safety and Robotics",
  sensing: "Remote Sensing",
  edge: "Edge Computing",
};

export type Topic = keyof typeof topics;
export type Publication = {
  id: string;
  topics: Topic[];
  selected?: boolean;
  type: "conference" | "journal" | "dataset" | "benchmark" | "patent";
  title: string;
  /** A trailing † indicates equal contribution. */
  authors: string[];
  venue?: string;
  /** Submission destination, separate from a published venue. */
  submittedTo?: string;
  note?: string;
  summary: string;
  links?: { label: string; href: string }[];
  bibtex?: string;
};

export const publications: { year: string; items: Publication[] }[] = [
  {
    year: "2026",
    items: [
      {
        id: "attendance",
        topics: ["ml", "vision", "edge"],
        selected: true,
        type: "conference",
        title: "Towards Robust Classroom Attendance: A Comprehensive Evaluation of Face Detection and Recognition Models",
        authors: ["Himani Trivedi", "Hiren Patel", "Ridham Patel", "Krutika Patel", "Nancy Patel"],
        venue: "IEEE International Conference on Converging Intelligence (CICON), pp. 1–6",
        summary: "Classroom attendance systems need to recognize students even when faces are partly hidden, lighting changes or students look away. We introduced Visage Face, a dataset of 16,234 face samples collected in classrooms. Using a YOLO-based face detector, we compared seven recognition models across 13 configurations. FaceLiVTv2-M achieved 99.75% top-1 accuracy with an inference time of 6.459 ms in our experiments.",
        links: [
          { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11822735/" },
          { label: "arXiv", href: "https://arxiv.org/abs/2609.22750" },
        ],
        bibtex: `@inproceedings{trivedi2026robust,
  title     = {Towards Robust Classroom Attendance: A Comprehensive Evaluation of Face Detection and Recognition Models},
  author    = {Trivedi, Himani and Patel, Hiren and Patel, Ridham and Patel, Krutika and Patel, Nancy},
  booktitle = {2026 International Conference on Converging Intelligence (CICON)},
  year      = {2026},
  pages     = {1--6},
  publisher = {IEEE},
  doi       = {10.1109/CICON71191.2026.11822735}
}`,
      },
      {
        id: "fedrevoke",
        topics: ["ml", "unlearning", "federated"],
        selected: true,
        type: "journal",
        title:
          "FedRevoke: Client-Level Unlearning of Malicious Districts in Lightweight Federated Automatic Number Plate Recognition",
        authors: ["Ridham Patel", "Himani Trivedi", "Chrish Dabhi", "Shivangi Surati", "Bela Shrimali"],
        submittedTo: "IEEE Open Journal of Intelligent Transportation Systems",
        note: "Under review",
        summary: "Several districts can train a common number plate recognition model without sharing raw traffic images. If one district submits malicious updates, simply excluding it from future rounds leaves its earlier contributions in the model. FedRevoke studies how to remove those contributions from a lightweight recognition model. The goal is to limit the remaining influence of the excluded district while preserving recognition performance for the other districts.",
      },
      {
        id: "feddetr",
        topics: ["ml", "federated", "vision"],
        selected: true,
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
        submittedTo: "Springer Nature",
        note: "Under review",
        summary: "Helmet detection systems need examples from different road conditions and camera locations, but sharing traffic footage can expose sensitive information. We studied how to train a Detection Transformer across sites using federated learning and K-means clustering. Each site trains on its own images and shares model updates with differential privacy. The task is to detect riders and distinguish those wearing helmets from those without them.",
      },
      {
        id: "patches",
        topics: ["ml", "vision"],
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
        submittedTo: "Expert Systems with Applications",
        note: "Under review",
        summary: "Classroom attendance often relies on just a few reference images per student. When a face is partly hidden, the visible regions can contribute very different amounts of information. We study how a recognition model can exchange information between image patches and adjust the weight of each patch for a given face. The aim is to make better use of visible features when reference images are scarce and occlusions vary.",
      },
      {
        id: "yield",
        topics: ["ml", "sensing"],
        selected: true,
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
        submittedTo: "Springer Nature",
        note: "Under review",
        summary: "Agricultural statistics often report crop yields for an entire region, while decisions about farming are made field by field. We combine a sparse time series of single-polarization X-band radar observations with regional yield statistics. The radar measurements capture differences between fields, and the reported statistics constrain the estimates when aggregated across the region. This lets us study field-level variation even when observations are limited.",
      },
      {
        id: "say-do-watched",
        topics: ["ml", "safety"],
        selected: true,
        type: "benchmark",
        title: "Say-Do-Watched: A Benchmark for the Embodied Safety and Moral Behaviour of LLM Robot Planners",
        authors: ["Ridham Patel"],
        venue: "Open-source benchmark for robot planning",
        summary: "Say-Do-Watched compares the plan a language model describes with the movements it commands in a simulated robot arm. I ran more than 400 episodes per model using a UR5e arm in MuJoCo. Each experiment changes one factor, such as whether the model knows it is being evaluated. In these experiments, changing only the description of a nearby person shifted the arm’s clearance by up to 14.8 cm.",
        links: [{ label: "Code", href: "https://github.com/ridh21/embodied-llm-safety-bench" }],
        bibtex: `@software{patel2026saydowatched,
  author  = {Patel, Ridham},
  title   = {Say-Do-Watched: A Benchmark for the Embodied Safety and Moral Behaviour of LLM Robot Planners},
  year    = {2026},
  version = {0.1.0-pilot},
  url     = {https://github.com/ridh21/embodied-llm-safety-bench}
}`,
      },
      {
        id: "edgevision",
        topics: ["ml", "vision"],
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
        summary: "EdgeVision is a dataset for evaluating helmet detection in real motorcycle traffic. Five annotators labeled 2,392 images with 8,275 bounding boxes across three classes covering motorcycles with riders, helmets and riders without helmets. We released the annotations in Pascal VOC, YOLO and COCO formats. The dataset grew out of our work on federated helmet detection and supports comparisons across object detection models.",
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
        id: "ecosmart",
        topics: ["edge"],
        type: "patent",
        title: "Ecosmart Dustbin for Educational Institution, An IoT-Based Waste Segregation System and Method Thereof",
        authors: ["Nancy Patel", "Kandarp Gajjar", "Ridham Patel", "Krutika Patel", "Himani Trivedi"],
        venue: "Indian Patent Application No. 202521111515",
        note: "Under review",
        summary: "This Indian patent application describes a waste bin that identifies and separates waste at the point of disposal in educational institutions. A compact vision model classifies an item on an embedded device, and the sorting mechanism uses the predicted category to separate it. The design combines ghost convolutions with an attention mechanism to keep computation small enough for use in a classroom.",
        links: [{ label: "Status", href: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus" }],
      },
    ],
  },
];
