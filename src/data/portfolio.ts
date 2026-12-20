/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text in this file only — components read from it.
 *
 *  Placeholders are strings wrapped in [SQUARE_BRACKETS].
 *  Search this file for "[" to find every one of them.
 *  Any link still set to a placeholder is rendered as a
 *  disabled "coming soon" item, so nothing on the site breaks.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

export type FeaturedProject = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  problem: string;
  built: string[];
  stack: string[];
  live: string;
  liveNote?: string;
  repo: string | null; // null => private repo badge
  screenshots: { src: string; alt: string }[];
  /** width / height of the screenshots, so the browser frame matches them */
  shotAspect?: number;
  /** "documind" renders a coded mock chat UI until screenshots exist */
  mock?: "documind";
  /** ask the browser frame to show this URL */
  frameUrl: string;
  similarity: string;
};

export type MinorProject = {
  id: string;
  title: string;
  year: string;
  kind: string;
  stack: string[];
  summary: string;
  details: string[];
  links: Link[];
  preview: string; // image path in /public — falls back to a generated tile
};

export type TimelineItem = {
  id: string;
  kind: "leadership" | "experience" | "education";
  title: string;
  org: string;
  place?: string;
  period: string;
  meta?: string;
  points: string[];
  /** "YYYY-MM" start date: the timeline is sorted by this, newest first. */
  start: string;
  /** Keep the entry in data but leave it off the timeline. */
  hideFromTimeline?: boolean;
};

export type SkillGroup = { id: string; label: string; skills: string[] };

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  instructor?: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  imageAlt: string;
  pdf?: string; // original certificate file in /public
  imageAspect?: number; // width / height of the image, so it isn't cropped
};

/* ───────────────────────── identity ───────────────────────── */

export const identity = {
  name: "Shatakshi Saha",
  firstName: "Shatakshi",
  monogram: "SS",
  role: "Full-stack & AI engineer",
  tagline: "Full-stack & AI engineer · B.Tech CSE '27 · Kalyani Government Engineering College",
  email: "shatakshisaha41@gmail.com",
  resume: "/ShatakshiSaha_Resume_AI-ML.pdf",
  siteUrl: "https://shatakshi-portfolio-ashy.vercel.app", // used for SEO / OG
  location: "West Bengal, India",
  socials: {
    github: "https://github.com/ShatakshiSaha19", // [GITHUB_URL] — pre-filled from username, verify
    linkedin: "https://www.linkedin.com/in/shatakshisaha",
    leetcode: "https://leetcode.com/u/ShatakshiSaha/",
  },
  photo: "/me.jpg", // 1200×1500 portrait; replace public/me.jpg to change it
};

/* ───────────────────────── hero ───────────────────────── */

export const heroQueries: { q: string; a: string; sources: string[] }[] = [
  {
    q: "who is shatakshi?",
    a: "A final-year Computer Science student at KGEC who builds full-stack web apps and adds AI features to them.",
    sources: ["about.md", "timeline.md"],
  },
  {
    q: "show me her best work",
    a: "DocuMind, a chatbot that answers questions from your PDFs, and InterviewPilot, an AI mock-interview platform.",
    sources: ["projects.md#documind"],
  },
  {
    q: "what can she build?",
    a: "React and Next.js frontends, Node and Express APIs, PostgreSQL and MongoDB databases, and AI features built on LLMs and RAG.",
    sources: ["skills.vec", "projects.md"],
  },
  {
    q: "is she available?",
    a: "Yes — open to work. The fastest route is email. Scroll to the end.",
    sources: ["contact.md"],
  },
];

/* ───────────────────────── about ───────────────────────── */

export const about = {
  bio: [
    "I'm Shatakshi, a final-year Computer Science student at Kalyani Government Engineering College. I mostly build full-stack web apps with React and Next.js, and lately I've been adding AI features to them, like chatting with documents and mock interviews.",
    "The project I'm proudest of is DocuMind, a chatbot that answers questions using only what's in your PDFs. I'm open to work.",
  ],
  facts: [
    { key: "CGPA", value: "8.95 / 10" },
    { key: "Based in", value: "West Bengal, India" },
    { key: "Graduating", value: "June 2027" },
    { key: "Focus", value: "Full-stack · AI · ML" },
  ],
};

export const education: TimelineItem[] = [
  {
    id: "kgec",
    kind: "education",
    title: "B.Tech, Computer Science & Engineering",
    org: "Kalyani Government Engineering College",
    place: "Kalyani, WB",
    period: "Sept 2023 – June 2027",
    start: "2023-09",
    hideFromTimeline: true, // B.Tech already shows in the hero line and About facts
    meta: "CGPA 8.95 (till 6th sem)",
    points: [],
  },
  {
    id: "rkmvv",
    kind: "education",
    title: "Higher Secondary",
    org: "Ramakrishna Vivekananda Mission Vidyabhawan",
    place: "Barrackpore",
    period: "2021 – 2023",
    start: "2021-04",
    meta: "93.6%",
    points: [],
  },
  {
    id: "nv",
    kind: "education",
    title: "Secondary",
    org: "Nivedita Vidyapith",
    place: "Barrackpore",
    period: "2011 – 2021",
    start: "2011-04",
    meta: "90.7%",
    points: [],
  },
];

/* ───────────────────────── featured projects ───────────────────────── */

export const featuredProjects: FeaturedProject[] = [
  {
    id: "documind",
    index: "01",
    title: "DocuMind",
    tagline: "Chat with your PDFs — answers come only from your documents.",
    problem:
      "Finding one answer in a long PDF means scrolling or keyword search, and general chatbots guess when they don't have the source. DocuMind answers from the uploaded documents, and says so when the answer isn't there.",
    built: [
      "Sign-in with Clerk and role-based access: admins upload documents, everyone else goes straight to chat.",
      "PDF ingestion: text is extracted, split into ~1,000-character chunks with overlap, embedded with Gemini (3,072 dimensions) and stored in Neon Postgres with pgvector. Re-uploading a file replaces its old version.",
      "Chat with all documents or one selected PDF. Gemini works as an agent with two tools — semantic search over the top 8 chunks, or reading the whole document for summaries — and answers only from what it retrieves.",
      "Streaming Markdown answers, batched embeddings with retries on rate limits, and automatic fallback across Gemini models when one is overloaded.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Vercel AI SDK",
      "Google Gemini",
      "Neon Postgres + pgvector",
      "Drizzle ORM",
      "Clerk",
    ],
    live: "https://documind-sigma-pearl.vercel.app/",
    repo: null,
    screenshots: [
      {
        src: "/projects/documind-1.png",
        alt: "DocuMind landing page: 'AI Powered RAG Chatbot' headline over a retro sunset with palm trees, with Sign In and Sign Up buttons",
      },
      {
        src: "/projects/documind-2.png",
        alt: "DocuMind upload page after uploading a resume PDF: 'Upload complete — created 3 searchable chunks', with a 'Chat with this PDF' button",
      },
      {
        src: "/projects/documind-3.png",
        alt: "DocuMind chat answering questions about the uploaded resume, listing the college name and technical skills",
      },
    ],
    shotAspect: 1600 / 755,
    mock: "documind",
    frameUrl: "documind-sigma-pearl.vercel.app",
    similarity: "0.98",
  },
  {
    id: "interviewpilot",
    index: "02",
    title: "InterviewPilot",
    tagline: "Mock interviews built from your resume, with AI feedback on every answer.",
    problem:
      "Interview prep is usually a fixed question bank or an expensive mock with a person. Neither looks at your resume, and neither adapts to how you actually answer.",
    built: [
      "Upload a resume and pick a technical or HR interview. The PDF is parsed and analysed with GPT-4o mini (via OpenRouter), which writes five questions about your own projects and skills that get harder as you go.",
      "Questions are read aloud with text-to-speech, and you answer by voice or typing against a 60, 90 or 120-second timer.",
      "Every answer is scored for confidence, communication and correctness, then rolled into a report with skill bars, score trends, per-question feedback and a downloadable PDF. Past interviews stay in your history.",
      "Google sign-in through Firebase with JWT cookies, a credit system (100 free credits, 50 per interview) and Razorpay payments with server-side signature verification.",
    ],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Firebase Auth",
      "OpenRouter (GPT-4o mini)",
      "Razorpay",
      "Recharts",
      "Render",
    ],
    live: "https://interviewiq-client-49r3.onrender.com",
    liveNote: "hosted on Render, may take a few seconds to wake up",
    repo: "https://github.com/ShatakshiSaha19/interviewIQ",
    screenshots: [
      {
        src: "/projects/interviewpilot-1.png",
        alt: "InterviewPilot landing page: 'Ace Your Next Interview with AI Practice', with Start Mock Interview and My Interviews buttons",
      },
      {
        src: "/projects/interviewpilot-2.png",
        alt: "InterviewPilot interview screen with an AI interviewer avatar, a 60-second timer, question 1 of 5, and a box to type or speak the answer",
      },
      {
        src: "/projects/interviewpilot-3.png",
        alt: "InterviewPilot analytics dashboard with an overall score, confidence, communication and correctness bars, and a performance trend chart",
      },
      {
        src: "/projects/interviewpilot-4.png",
        alt: "InterviewPilot pricing page with Free, Starter and Pro credit packs",
      },
    ],
    shotAspect: 1600 / 755,
    frameUrl: "interviewiq-client-49r3.onrender.com",
    similarity: "0.96",
  },
];

/* ───────────────────────── more projects ───────────────────────── */

export const minorProjects: MinorProject[] = [
  {
    id: "zephyr",
    title: "Zephyr'26 Website",
    year: "2026",
    kind: "frontend lead",
    stack: ["React", "Tailwind CSS"],
    summary: "Led the frontend of the hostel's official website for Hall Day.",
    details: [
      "Built the frontend with React and Tailwind CSS as frontend lead.",
      "Deployed and maintained the production site on Vercel + Hostinger, including domain configuration.",
    ],
    links: [{ label: "Live", href: "https://zephyr26.com/" }],
    preview: "/projects/zephyr.png",
  },
  {
    id: "fraud",
    title: "Credit Card Fraud Detection",
    year: "2024",
    kind: "ML · CodSoft",
    stack: ["Python", "Scikit-learn", "Pandas"],
    summary: "Flagging fraudulent transactions in heavily imbalanced data.",
    details: ["EDA and preprocessing on 15,600+ transactions where only 0.4% are fraud, then a Logistic Regression classifier to flag them."],
    links: [{ label: "Repo", href: "https://github.com/ShatakshiSaha19/CODSOFT/blob/main/CreditCardFraudDetection.ipynb" }],
    preview: "/projects/fraud.png",
  },
  {
    id: "spam",
    title: "Spam SMS Detection",
    year: "2024",
    kind: "NLP · CodSoft",
    stack: ["Python", "Scikit-learn", "TF-IDF"],
    summary: "Classifies SMS messages as spam or not spam.",
    details: ["Naive Bayes classifier trained on 5,572 SMS messages, reaching 98.6% accuracy."],
    links: [{ label: "Repo", href: "https://github.com/ShatakshiSaha19/CODSOFT/blob/main/Spam_SMS_Detection.ipynb" }],
    preview: "/projects/spam.png",
  },
  {
    id: "automl",
    title: "AutoML Data Explorer",
    year: "2025",
    kind: "ML · web app",
    stack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Plotly", "pytest"],
    summary: "No-code AutoML: drop in a CSV, get a trained model and predictions.",
    details: [
      "Upload a CSV or pick a sample dataset. The app detects whether it's a classification or regression problem, then fills missing values, scales and encodes inside scikit-learn pipelines fitted only on training data.",
      "Trains 5 models and ranks them with k-fold cross-validation, then checks the winner against a simple baseline, flags overfitting and shows which features matter most.",
      "Predicts a single row or a whole CSV, and exports the trained model. Covered by 13 automated tests and deployed on Streamlit Cloud.",
    ],
    links: [
      { label: "Live", href: "https://automl-data-explorer-n4cyw2hmtjcgkzho6xalgs.streamlit.app/" },
      { label: "Repo", href: "https://github.com/ShatakshiSaha19/automl-data-explorer" },
    ],
    preview: "/projects/automl-results.png",
  },
];

/* ───────────────────────── experience ───────────────────────── */

export const experience: TimelineItem[] = [
  {
    id: "kgec-dev-community",
    kind: "leadership",
    title: "Convenor",
    org: "Developers' Community, KGEC",
    place: "Kalyani, WB",
    period: "July 2026 – Present",
    start: "2026-07",
    points: [
      "Co-organise Binary, the community's hackathon, with the rest of the core team.",
      "Plan and run technical events and sessions for students throughout the year.",
    ],
  },
  {
    id: "codsoft",
    kind: "experience",
    title: "Machine Learning Trainee",
    org: "CodSoft",
    period: "Oct 2024",
    start: "2024-10",
    points: [
      "Spam SMS detection: Naive Bayes classifier on 5,572 messages, 98.6% accuracy.",
      "Credit card fraud detection: EDA and preprocessing on 15,600+ transactions (0.4% fraud), then a Logistic Regression classifier.",
    ],
  },
  {
    id: "gssoc",
    kind: "experience",
    title: "Open Source Contributor",
    org: "GirlScript Summer of Code (GSSoC)",
    period: "Sept 2024",
    start: "2024-09",
    points: ["Contributed to several open-source projects during GSSoC 2024."],
  },
];

/** Everything on the timeline, newest first by start date. */
export const timeline: TimelineItem[] = [...experience, ...education]
  .filter((t) => !t.hideFromTimeline)
  .sort((a, b) => b.start.localeCompare(a.start));

/* ───────────────────────── skills ───────────────────────── */

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Python", "C/C++", "JavaScript", "TypeScript"],
  },
  {
    id: "ml",
    label: "Machine Learning",
    skills: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Classification", "NLP", "EDA"],
  },
  {
    id: "genai",
    label: "Generative AI",
    skills: [
      "LLMs",
      "RAG",
      "Vector Embeddings",
      "Semantic Search",
      "AI Agents",
      "Prompt Engineering",
      "Gemini API",
      "Vercel AI SDK",
    ],
  },
  {
    id: "web",
    label: "Web & Databases",
    skills: ["React", "Next.js", "Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    id: "tools",
    label: "Tools",
    skills: ["Git", "GitHub", "Streamlit", "Vercel", "Render", "Google Colab", "VS Code"],
  },
];

/* ───────────────────────── certifications ───────────────────────── */

export const certifications: Certification[] = [
  {
    id: "coursera-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford University (Coursera)",
    instructor: "Andrew Ng",
    date: "Aug 17, 2025",
    verifyUrl: "https://coursera.org/verify/SAFFPZR8U7G4",
    image: "/certs/coursera-supervised-ml.png",
    pdf: "/certs/coursera-supervised-ml.pdf",
    imageAspect: 1600 / 1236,
    imageAlt:
      "Coursera certificate for Supervised Machine Learning: Regression and Classification, awarded to Shatakshi Saha",
  },
  {
    id: "ibm-ai-agent",
    title: "Applied Artificial Intelligence: Learn, Build and Create an AI Agent (2025–26)",
    issuer: "IBM SkillsBuild",
    date: "Dec 23, 2025",
    credentialId: "PLAN-EC2A0C27B7E2",
    image: "/certs/ibm-skillsbuild-ai-agent.png",
    pdf: "/certs/ibm-skillsbuild-ai-agent.pdf",
    imageAspect: 1600 / 989,
    imageAlt:
      "IBM SkillsBuild certificate for Applied Artificial Intelligence: Learn, Build and Create an AI Agent, awarded to Shatakshi Saha",
  },
];

/* ───────────────────────── navigation ───────────────────────── */

export const sections = [
  { id: "about", label: "About", file: "about.md", similarity: "0.99" },
  { id: "work", label: "Work", file: "projects.md", similarity: "0.97" },
  { id: "more", label: "More", file: "archive.md", similarity: "0.91" },
  { id: "experience", label: "Experience", file: "timeline.md", similarity: "0.94" },
  { id: "skills", label: "Skills", file: "skills.vec", similarity: "0.93" },
  { id: "certifications", label: "Certificates & Certifications", file: "credentials.json", similarity: "0.90" },
  { id: "contact", label: "Contact", file: "contact.md", similarity: "1.00" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/* ───────────────────────── helpers ───────────────────────── */

export const isPlaceholder = (v?: string | null) => !v || /^\[.*\]$/.test(v.trim());
