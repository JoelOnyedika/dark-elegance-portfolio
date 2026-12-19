export const NAME = "Joel Onyedika";
export const EMAIL = "joelonyedikaepic@gmail.com";
export const GITHUB = "https://github.com/joelonyedika";
export const TWITTER = "https://twitter.com/highoctane0000";

export const mailto = (subject = "Let's work together") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  description: string;
  tech: string[];
  cover: string;
  live?: string;
  github?: string;
  /** Cover is a UI screenshot: shown uncropped, no parallax zoom. */
  shot?: boolean;
  status: "Live" | "Open source" | "In development";
};

export const PROJECTS: Project[] = [
  {
    slug: "commentary-engine",
    title: "Commentary Engine",
    kind: "AI · Local-first video tool",
    year: "2026",
    status: "Open source",
    description:
      "A local-first AI that watches a video and decides, often, not to interrupt. When something is worth saying, the source freezes, a voiced commentary plays and the video resumes. Whisper transcribes, a local LLM proposes structured intent, and deterministic code enforces the rules and builds the FFmpeg timeline. No paid APIs.",
    tech: ["Python", "Whisper", "Local LLM (GGUF)", "Pocket TTS", "FFmpeg", "pytest"],
    cover: "/projects/commentary-engine.webp",
    shot: true,
    github: "https://github.com/JoelOnyedika/commentary-engine",
  },
  {
    slug: "videoclipper",
    title: "Clipper",
    kind: "AI · Video automation",
    year: "2026",
    status: "Open source",
    description:
      "Paste a YouTube link or a video file and get vertical 9:16 shorts back. Faster-Whisper transcribes, a local LLM finds and judges the best moments in two passes, then FFmpeg renders with burned-in captions, face tracking, B-roll and music. A local web UI handles the queue, titles and one-click YouTube upload.",
    tech: ["Python", "Faster-Whisper", "Local LLM", "FFmpeg", "SQLite", "YouTube API"],
    cover: "/projects/videoclipper.webp",
    shot: true,
    github: "https://github.com/JoelOnyedika/VideoClipper",
  },
  {
    slug: "nexus",
    title: "Nexus",
    kind: "SaaS · Multi-tenant business OS",
    year: "2026",
    status: "In development",
    description:
      "A business operating system where a company signs up, invites its team and runs CRM, projects, approvals and automations in one place. There is no custom API server: tenant isolation, role-based access and the audit log are enforced by Postgres itself, backed by a 150-assertion SQL test suite.",
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security", "Tailwind"],
    cover: "/projects/nexus.webp",
    shot: true,
    github: "https://github.com/JoelOnyedika/Nexus",
  },
  {
    slug: "collecto",
    title: "Collecto",
    kind: "SaaS · Payments",
    year: "2025",
    status: "Live",
    description:
      "A full-stack invoicing platform for freelancers: Stripe payments, automated reminders, payment tracking and PDF generation in one place.",
    tech: ["React", "TypeScript", "FastAPI", "Stripe", "PostgreSQL"],
    cover: "/projects/collecto.webp",
    shot: true,
    live: "https://collecto-one.vercel.app/",
  },
  {
    slug: "figma-clone",
    title: "Real-time design canvas",
    kind: "Real-time · Collaboration",
    year: "2025",
    status: "Live",
    description:
      "A Figma-style multiplayer canvas with live cursors and shared editing, built on a Supabase real-time backend.",
    tech: ["React", "TypeScript", "Supabase", "Framer Motion"],
    cover: "/projects/figma-clone.webp",
    shot: true,
    live: "https://fig-pro-clone.vercel.app/",
  },
  {
    slug: "velga",
    title: "Velga Store",
    kind: "Concept storefront · Client work",
    year: "2026",
    status: "Live",
    description:
      "A cinematic concept storefront for a performance-apparel brand: a full-bleed campaign hero, an editorial product rail and an interactive \u201cRunway\u201d outfit builder with a saved styling bag.",
    tech: ["Concept", "E-commerce UI", "Interactive", "Responsive"],
    cover: "/projects/velga.webp",
    shot: true,
    live: "https://ilovenike-ofxl.vercel.app/",
  },
  {
    slug: "life-sim",
    title: "Life simulation game",
    kind: "Game · In development",
    year: "2026",
    status: "In development",
    description: "A simulation game about everyday life, currently in development.",
    tech: ["Game design", "Simulation"],
    cover: "/projects/life-sim.webp",
    shot: true,
  },
];

export const COVERS = PROJECTS.map((p) => p.cover).concat("/projects/your-project.webp");

export const SERVICES = [
  {
    n: "01",
    title: "Web Design",
    text: "Cinematic, conversion-focused websites and 3D experiences. Scroll stories, motion-rich interfaces and pages that make people stop, look and get in touch.",
    chips: ["Landing pages", "Brand sites", "3D & motion", "Design systems"],
  },
  {
    n: "02",
    title: "Development",
    text: "Complete products from first screen to database. Dashboards, SaaS platforms, marketplaces and real-time tools that are fast, tested and built to last.",
    chips: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    n: "03",
    title: "Growth",
    text: "Payments, billing and the plumbing that turns a good idea into a working business. Stripe, webhooks, analytics and performance work that moves the numbers.",
    chips: ["Stripe", "Invoicing", "Webhooks", "Performance", "SEO"],
  },
  {
    n: "04",
    title: "AI Integration",
    text: "RAG apps that answer from your own documents, and LLM agents that use your tools and clear the repetitive work off your team's plate.",
    chips: ["RAG", "LangChain", "OpenAI", "LLM agents"],
  },
];

export const DELIVERABLES = [
  "Landing pages", "Marketing websites", "Web apps & dashboards", "SaaS platforms", "3D experiences",
  "Stripe payments", "AI assistants", "RAG apps", "AI agents", "Custom platforms",
];

export const STEPS = [
  { n: "01", title: "Strategy", text: "We define the goal, the audience and the scope. You get a clear plan and an honest timeline before a line of code." },
  { n: "02", title: "Build", text: "Architecture, interface and code, built in the open with regular previews so nothing surprises you." },
  { n: "03", title: "Launch", text: "Tested, fast and deployed. Analytics, payments and the details that make launch day boring in the best way." },
  { n: "04", title: "Grow", text: "I stay close after launch: iterating on what the data says and shipping the next improvement." },
];

export const STACK = [
  "React", "TypeScript", "Next.js", "Three.js", "GSAP", "Python", "FastAPI", "Node.js", "PostgreSQL",
  "Supabase", "Stripe", "LangChain", "OpenAI", "RAG", "LLM agents", "Whisper", "llama.cpp", "FFmpeg", "PyTorch", "Docker", "AWS",
];

export const REASONS = [
  { title: "One person, whole product", text: "Design, front-end, back-end and AI under one roof. No hand-offs, no lost context, no agency overhead." },
  { title: "Fast by default", text: "Performance is designed in from the first commit, not patched on at the end." },
  { title: "Built to last", text: "Readable, tested code with clear structure, so it's easy to extend and hand over." },
  { title: "Direct line", text: "You talk to the person writing the code. Questions get answers, not ticket numbers." },
];

export const STATS = [
  { value: 7, suffix: "", label: "Products built" },
  { value: 3, suffix: "", label: "AI systems, open source" },
  { value: 100, suffix: "%", label: "Hands-on, start to finish" },
];

export const NAV = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
];
