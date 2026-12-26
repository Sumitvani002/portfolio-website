export type Decision = { title: string; why: string; tradeoff: string };

export type Project = {
  slug: string;
  name: string;
  /** Featured projects are shown large, with their screenshot. The rest are listed below them. */
  featured: boolean;
  status: "In progress" | "Planned" | "Live";
  oneLiner: string;
  /** Two or three points for someone who only scans the homepage. */
  highlights: string[];
  problem: string;
  stack: string[];
  features: string[];
  decisions: Decision[];
  /** What does not work well yet. Say it before an interviewer finds it. */
  limits: string[];
  next: string[];
  /** Interactive demo to show on the project page. */
  demo?: "answer-sheet";
  image?: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
};

/** Planned projects have nothing to read yet, so they get no page. */
export const hasPage = (p: Project) => p.status !== "Planned";

export const projects: Project[] = [
  {
    slug: "sumit-vani-english",
    name: "Sumit Vani English",
    featured: true,
    status: "Live",
    oneLiner:
      "A free adaptive English test for bank exam aspirants that places each student in Tier 1, 2 or 3 and points out the weakest section. No login.",
    highlights: [
      "Adaptive engine written as plain TypeScript functions and covered by unit tests",
      "Answers are graded on the server and never reach the browser during the test",
      "285 test questions and 2,544 practice questions, explained in English and Hinglish",
    ],
    problem:
      "Aspirants do not know whether to practice or relearn basics, so they waste months on the wrong material. A short adaptive diagnostic gives a clear starting point, per section, with explanations in English and Hinglish.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Vitest", "Vercel"],
    features: [
      "A 20-question test that gets harder after a right answer and easier after a wrong one",
      "Balanced coverage across grammar, vocabulary and sentence correction",
      "A tier based on how the student did at each level, plus a score for each section",
      "Server-side grading, the browser never receives the correct answer mid-test",
      "Explanations in English and Hinglish after the test",
      "2,544 practice questions, grouped by the same three tiers",
    ],
    decisions: [
      {
        title: "Next.js over separate React and Express",
        why: "One codebase and one deploy for a solo builder, with server rendering for the SEO landing page.",
        tradeoff:
          "Tighter coupling and the backend cannot scale alone. Mitigated by keeping all logic in framework-free modules.",
      },
      {
        title: "Pure engine layer with unit tests",
        why: "Adaptive selection, scoring and tiering are plain functions. They are testable in milliseconds and independent of storage.",
        tradeoff: "A little more structure up front than putting logic inside route handlers.",
      },
      {
        title: "Stateless test sessions",
        why: "The client sends its answers each step and the server rebuilds the level by replay. No session store or cleanup jobs.",
        tradeoff:
          "Payload grows with test length and answers are validated on every call (unknown, duplicate and out-of-range answers are rejected).",
      },
      {
        title: "Subjects as data, not code",
        why: "Adding Computer Awareness later means adding questions, not rewriting the engine.",
        tradeoff: "Needs a consistent question schema and tagging discipline.",
      },
      {
        title: "Plain code for grading, no AI",
        why: "Grading must be free, instant and give the same result every time.",
        tradeoff: "Only multiple choice works. Written answers would need a different approach.",
      },
    ],
    limits: [
      "Most questions were drafted with AI and still need a full proofread.",
      "Difficulty labels and tier cut-offs are estimates. They have only been tested on simulated students.",
      "Progress is saved in the browser, so clearing its data or changing phone loses it.",
    ],
    next: [
      "Calibrate difficulty and tiers with real test takers",
      "Accounts, saved results and a shareable result card",
      "Computer Awareness as a second subject",
    ],
    demo: "answer-sheet",
    links: [{ label: "Open the live site", href: "https://sumit-vani.vercel.app" }],
    image: {
      src: "/work/english-home.png",
      alt: "Home page of the Sumit Vani English site",
      width: 1920,
      height: 1200,
    },
  },
  {
    slug: "job-tracker",
    name: "AI Job Application Tracker",
    featured: false,
    status: "Planned",
    oneLiner:
      "Paste a job description, get a resume fit score, and track every application through its pipeline.",
    highlights: [],
    problem: "Planned next project. Details will be added once the build starts.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    features: [],
    decisions: [],
    limits: [],
    next: [],
    links: [],
  },
];
