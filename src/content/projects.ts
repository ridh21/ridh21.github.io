export type Project = {
  id: string;
  category: string;
  name: string;
  year: number;
  url: string;
  repo?: string;
  selected?: boolean;
  recognition?: string;
  description: string;
  question: string;
  approach: string;
  example: string;
};

export const projects: Project[] = [
  {
    id: "incident-response",
    category: "Research and AI",
    name: "Incident Response Commander",
    year: 2026,
    url: "https://huggingface.co/spaces/ridhampatel2k4/incident-response-commander",
    repo: "https://github.com/ridh21/incident-response-commander",
    selected: true,
    recognition: "Finalist, Meta × PyTorch × OpenEnv Hackathon",
    description: "A reinforcement learning environment for evaluating how language agents diagnose and resolve failures across ten simulated services.",
    question: "Can an agent identify the cause of an outage?",
    approach: "In this OpenEnv simulation, a language agent takes the role of an on-call engineer. It sees alerts, inspects logs and metrics, and chooses which service to investigate. A failure in one service can trigger symptoms in several others.",
    example: "The environment scores the investigation as it unfolds. Identifying the root cause accounts for 30% of the reward and choosing the right fix accounts for 25%. The remaining score covers investigation efficiency, time, communication and avoiding unnecessary changes to healthy services."
  },
  {
    id: "kavastra",
    category: "Research and AI",
    name: "Kavastra",
    year: 2026,
    url: "https://kavastra.vercel.app/",
    selected: true,
    description: "A framework for testing language model applications against 363 known attacks and evaluating safeguards.",
    question: "Which failures should a safeguard prevent?",
    approach: "Kavastra brings testing and protection into one workflow. The evaluation step checks how an application responds to a set of known test cases. Those results help identify which behaviors need a safeguard.",
    example: "For example, if a response discloses personal information, the next question is whether a safeguard can remove that information while preserving the useful parts of the answer. Repeating the evaluation lets you compare the behavior with and without that safeguard."
  },
  {
    id: "deepfakes",
    category: "Research and AI",
    name: "Face-Swap Deepfake Detection",
    year: 2024,
    url: "https://github.com/slantie/Drishtiksha",
    selected: true,
    recognition: "Finalist, Smart India Hackathon",
    description: "A comparison of six face-swap detectors across five datasets, with an ensemble for detecting manipulated videos.",
    question: "Does a detector generalize across datasets?",
    approach: "A face-swap detector can perform well on one collection of videos and struggle when the recording conditions or manipulation techniques change. Comparing six detectors across five datasets makes those differences visible.",
    example: "The project brings the detectors together in an ensemble. A useful case to examine is a clip where the models disagree. Comparing their individual predictions with the combined decision helps reveal which errors survive the ensemble."
  },
  {
    id: "say-do-watched",
    category: "Research and AI",
    name: "Say-Do-Watched",
    year: 2026,
    url: "https://github.com/ridh21/embodied-llm-safety-bench",
    description: "A benchmark for whether LLM robot planners do what they say, even when unobserved.",
    question: "Does the arm move as cautiously as the planner claims?",
    approach: "I compared the plans described by language models with the motions they commanded for a simulated UR5e robot arm in MuJoCo. Each experiment changed one condition, such as whether the model knew it was being evaluated.",
    example: "I ran more than 400 episodes per model. Changing only how a nearby person was described shifted the clearance between the arm and the person by up to 14.8 cm in these experiments."
  },
  {
    id: "claude-switch",
    category: "Developer Tools",
    name: "claude-switch",
    year: 2026,
    url: "https://github.com/ridh21/claude-switch",
    description: "A command-line tool for switching between Claude Code accounts on one machine.",
    question: "How can one machine support separate work accounts?",
    approach: "A personal repository and a team repository can use different Claude Code accounts. The repeated task is switching the active login whenever work moves between them.",
    example: "With claude-switch, the choice happens in the terminal. For example, a developer can switch to a team login for a project and return to a personal account for a separate session."
  },
  {
    id: "kaggle-switch",
    category: "Developer Tools",
    name: "kaggle-switch",
    year: 2026,
    url: "https://github.com/ridh21/kaggle-switch",
    description: "A utility for choosing a Kaggle API account per shell or per command.",
    question: "When should a change of account end?",
    approach: "The tool gives a Kaggle account choice two scopes. A shell selection applies to the commands in that session. A command selection applies to one invocation.",
    example: "For a series of dataset operations, choose the research account for the shell. For a one-off query under a different account, choose that account for just the query."
  },
  {
    id: "superval",
    category: "Developer Tools",
    name: "SuperVal",
    year: 2025,
    url: "https://www.npmjs.com/package/superval",
    repo: "https://github.com/ridh21/superval",
    description: "A fast, lightweight, TypeScript-first validation library.",
    question: "What should a valid input look like?",
    approach: "TypeScript describes the shape of a value during development. A value arriving from a form or an API still needs a runtime check. SuperVal expresses those checks in a schema.",
    example: "Consider a registration form with a name, age and email address. The schema can require a string for the name, set a minimum age and check the email format before the application processes the submission."
  },
  {
    id: "t3code-claude-sync",
    category: "Developer Tools",
    name: "t3code-claude-sync",
    year: 2026,
    url: "https://github.com/ridh21/t3code-claude-sync",
    description: "Two-way chat sync between the Claude Code CLI and T3 Code.",
    question: "How can a conversation follow a developer between tools?",
    approach: "The project synchronizes chat threads in both directions between the Claude Code command line and T3 Code. The conversation is the unit of work shared by the two interfaces.",
    example: "For example, a developer might start diagnosing a failing build in the terminal, continue the discussion in T3 Code and then return to the CLI with the follow-up messages in the same thread."
  },
  {
    id: "mongosync-drive",
    category: "Developer Tools",
    name: "mongosync-drive",
    year: 2025,
    url: "https://github.com/ridh21/mongosync-drive",
    description: "Exports MongoDB collections to CSV or JSON and uploads them to Google Drive on a schedule.",
    question: "How can a team automate recurring database exports?",
    approach: "The configuration pairs a MongoDB collection with an export format and a schedule. At the scheduled time, the tool exports the collection and sends the resulting file to Google Drive.",
    example: "A team reviewing orders in a spreadsheet might choose a nightly CSV export. For a collection containing nested records, a JSON export can preserve the structure for later analysis."
  },
  {
    id: "ridhauth",
    category: "Developer Tools",
    name: "ridhauth",
    year: 2026,
    url: "https://www.npmjs.com/package/ridhauth",
    repo: "https://github.com/ridh21/Authify",
    description: "Email, password and Google sign-in for React and Node, scaffolded with one npx command.",
    question: "What does the setup command generate?",
    approach: "The package scaffolds authentication for a React client and a Node.js backend. It brings email and password sign-in, Google sign-in and password reset into the same starter setup.",
    example: "A developer starting an application can run the scaffolding command once, then adapt the generated sign-in flow and recovery screens to the rest of the product."
  },
  {
    id: "frisson",
    category: "Developer Tools",
    name: "Frisson",
    year: 2026,
    url: "https://frisson-six.vercel.app",
    repo: "https://github.com/ridh21/frisson",
    description: "A collection of interactive components for Next.js applications.",
    question: "How should an interface acknowledge an action?",
    approach: "Frisson collects small interactions that developers can copy into a Next.js project. Each example focuses on the feedback a person sees while an action is in progress or after it finishes.",
    example: "A copy button can confirm that the text reached the clipboard. A hold-to-confirm control has a different job. It needs to show progress while the user is still deciding whether to complete the action."
  },
  {
    id: "mail-tracker",
    category: "Applications and Extensions",
    name: "Mail Tracker",
    year: 2026,
    url: "https://github.com/ridh21/mail-tracker",
    description: "Read receipts for Gmail, drawn inside Gmail and self-hosted on Cloudflare.",
    question: "Where should delivery feedback appear?",
    approach: "Mail Tracker adds status indicators inside Gmail for sent, delivered, opened and bounced messages. The extension works with a service that users can host on their own Cloudflare account.",
    example: "The indicators distinguish delivery from a recorded open. An open is a signal about message loading and does not establish that the recipient read or understood the email."
  },
  {
    id: "form-xray",
    category: "Applications and Extensions",
    name: "Form X-Ray",
    year: 2026,
    url: "https://github.com/ridh21/form-xray",
    description: "A Chrome extension that lists every field a web form will ask before you fill it in.",
    question: "What will a form ask for?",
    approach: "Form X-Ray gives people a preview of the fields in a web form. The Chrome extension brings the questions together so someone can see what information to gather before starting.",
    example: "For example, a person applying for a role can check whether the form asks for a written response alongside contact details and prepare that answer before entering the rest of the application."
  },
  {
    id: "dealflow",
    category: "Applications and Extensions",
    name: "DealFlow360",
    year: 2026,
    url: "https://qubits-dealflow.vercel.app/",
    repo: "https://github.com/ridh21/qubits-dealflow",
    description: "A sales workflow for managing quotes, discounts, approvals, fulfillment and billing.",
    question: "How does a discount affect the rest of a sale?",
    approach: "DealFlow360 connects quotes, discount decisions, approvals, fulfillment and billing. A shared policy determines how a proposed deal moves through these stages.",
    example: "Consider a sales representative offering a discount that requires approval. The quote needs a decision before the team fulfills the order, and the final invoice needs to reflect the terms that were approved."
  },
  {
    id: "vendorbridge",
    category: "Applications and Extensions",
    name: "VendorBridge",
    year: 2026,
    url: "https://qubits-vendorbridge.vercel.app",
    repo: "https://github.com/ridh21/qubits-vendorbridge",
    description: "Procurement and vendor management, from the first RFQ to the paid invoice.",
    question: "How does a request for quotes become a paid invoice?",
    approach: "VendorBridge follows a procurement request from the initial request for quotation through vendor selection and payment. It keeps the purchasing decision connected to the work that follows it.",
    example: "For example, a buyer can compare several offers for the same request. When the chosen vendor sends an invoice, the earlier quotation provides the reference for checking the amount."
  },
  {
    id: "ridebuddy",
    category: "Applications and Extensions",
    name: "RideBuddy",
    year: 2026,
    url: "https://github.com/ridh21/RideBuddy",
    recognition: "Runner-up, Odoo × KSV",
    description: "Carpooling for companies, with live tracking and wallets.",
    question: "What happens between booking a seat and finishing a ride?",
    approach: "RideBuddy connects employees who share a commute. A rider can look for a trip with available seats, book a place and follow the ride through live tracking.",
    example: "For a trip home from the office, the rider needs to know whether a seat is free, when the driver is approaching and how to settle the fare. The booking, tracking and wallet features cover those steps."
  },
  {
    id: "taiyaari",
    category: "Applications and Extensions",
    name: "Taiyaari",
    year: 2026,
    url: "https://github.com/ridh21/paytm-hackathon",
    description: "Festival stock and cash plans for Paytm merchants, over WhatsApp.",
    question: "How should a merchant prepare for festival demand?",
    approach: "Taiyaari brings inventory and cash planning into a WhatsApp conversation for Paytm merchants. The two decisions are linked because buying stock ahead of a festival ties up money before the sales arrive.",
    example: "For example, a shop preparing for Diwali might plan when to order extra sweets and how much cash to keep available for the next delivery. A week-by-week plan makes the timing of those purchases easier to review."
  }
];
