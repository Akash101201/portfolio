// Single source of truth for all site content.
// Wrap text in **double asterisks** to render it bold (used for metrics).

export const profile = {
  name: "Akash Shankar",
  initials: "AS",
  role: "Full-Stack & AI Engineer",
  location: "Bengaluru, India",
  email: "s.akash101201@gmail.com",
  github: "https://github.com/Akash101201",
  linkedin: "https://www.linkedin.com/in/akash-shankar-450290212",
  resume: "/Akash_Shankar_Resume.pdf",
  avatar: "/avatar.jpg",
  siteUrl: "https://portfolio-green-chi-29.vercel.app",
  openToWork: true,
  heroTitle: "Full-Stack & AI Engineer",
  headline: "From pixel-perfect UIs to scalable APIs to LLM-powered tools, I build the whole stack.",
  tagline:
    "Software Engineer at Zebra Technologies, shipping React, Angular, Node.js, and GraphQL products alongside internal LLM tools built with LangChain and RAG.",
  capabilities: {
    fullStack: ["React / Next.js", "Angular", "Node.js", "WebRTC", "GraphQL", "MongoDB / SQL"],
    ai: ["LLMs", "LangChain", "RAG", "On-Device AI", "Agents"],
  },
  seoDescription:
    "Akash Shankar is a Full-Stack & AI Engineer in Bengaluru building React and Angular front-ends, Node.js and GraphQL services, and LLM tools with LangChain and RAG.",
};

export const metrics = [
  { value: "30%", label: "faster page loads (96 Lighthouse)" },
  { value: "80%", label: "Jest test coverage" },
  { value: "25+", label: "reusable UI components" },
  { value: "6 mo", label: "intern to full-time SWE" },
];

export const about = {
  bio: [
    "I'm a Full-Stack Engineer who loves building responsive, elegant interfaces for mobile and desktop, and the Node.js services that power them. At Zebra Technologies, I've shipped production code across 4+ B2B products in React, Angular, and TypeScript, backed by REST and GraphQL APIs over MongoDB and SQL.",
    "I care about craft you can measure: faster pages, fewer regressions, and well-tested code shipped through CI/CD on Google Cloud. I've architected RabbitMQ-based microservice messaging that handles thousands of messages per second, and I enjoy working closely with product and design to turn a vision into reliable software.",
  ],
  strengths: [
    {
      icon: "monitor",
      title: "Front-End Craft",
      text: "Responsive React and Angular UIs with a focus on performance, accessibility, and reusable components.",
    },
    {
      icon: "server",
      title: "Scalable Backends",
      text: "Node.js services, REST and GraphQL APIs, and event-driven microservices with RabbitMQ.",
    },
    {
      icon: "shield",
      title: "Quality & Testing",
      text: "Production-ready code with Jest unit and integration tests, peer reviews, and CI/CD.",
    },
    {
      icon: "sparkles",
      title: "AI / LLM Tooling",
      text: "LLM-powered tools with LangChain, LlamaIndex, and RAG that save developers real hours.",
    },
  ],
  softSkills: [
    "Cross-functional collaboration",
    "Data-driven decisions",
    "Agile / Scrum",
    "Code reviews & mentoring",
    "Ownership end to end",
  ],
};

export const ai = {
  intro:
    "I bring AI into the engineering workflow itself: tools that turn designs into code, diagnose defects straight from JIRA tickets, and write tests, all shipped to real teams at Zebra.",
  highlights: [
    {
      value: "60%",
      label: "of routine customer queries automated",
      context: "LLM-powered chatbots and web apps (React + Node.js)",
    },
    {
      value: "30%",
      label: "faster development",
      context: "AI-generated unit tests and refactoring suggestions",
    },
    {
      value: "In editor",
      label: "defect diagnosis from JIRA",
      context: "LangChain agents inside a VS Code extension",
    },
    {
      value: "Figma",
      label: "to production UI",
      context: "React and Angular generation — measured result is in the case study",
    },
  ],
  stack: [
    "LLMs",
    "LangChain",
    "LlamaIndex",
    "Apple Foundation Models",
    "RAG",
    "Agentic workflows",
    "Prompt Engineering",
  ],
};

export type ProjectCategory = "all" | "ai" | "fullstack" | "systems";

export type Project = {
  title: string;
  category: "ai" | "fullstack" | "systems";
  featured?: boolean;
  badge: "internal" | "open-source" | "on-request";
  star: { s: string; t: string; a: string; r: string };
  tech: string[];
  github?: string;
  demo?: string;
};

export const projectCategories = [
  { id: "all" as const, label: "All Projects" },
  { id: "ai" as const, label: "AI & LLM Tools" },
  { id: "fullstack" as const, label: "Full-Stack Web" },
  { id: "systems" as const, label: "Distributed Systems" },
];

export const projects: Project[] = [
  {
    title: "Figma-to-Code Generation Tool",
    category: "ai",
    featured: true,
    badge: "internal",
    star: {
      s: "Front-end teams at Zebra were hand-translating Figma designs into React and Angular UI across B2B products — slow, repetitive, and easy to drift from the design.",
      t: "Give those teams an internal tool that turns a Figma design into production TypeScript UI, with a human still reviewing the output.",
      a: "Built an LLM pipeline that reads a Figma design, generates React and Angular (TypeScript) interfaces, and recommends refactors so the code stays close to existing product patterns.",
      r: "Measured a **35%** cut in UI build time. The tool is part of an internal LLM suite that saves developers **6 hours every week**.",
    },
    tech: ["React", "Angular", "TypeScript", "LLMs", "Figma"],
  },
  {
    title: "RiderLink — P2P Group Intercom & Pack Radar PWA",
    category: "fullstack",
    badge: "open-source",
    star: {
      s: "Dedicated Bluetooth motorcycle intercoms are expensive and proprietary, leaving casual riding groups without hands-free voice or live pack awareness on highways.",
      t: "Build a zero-cost, serverless peer-to-peer intercom and live radar PWA that works with any phone and helmet headset for up to **6 riders**.",
      a: "Engineered a full-mesh WebRTC voice & DataChannel engine (DTLS-SRTP + SCTP) with a custom **185 Hz** Web Audio wind/exhaust filter, tuned **32 kbps** Opus FEC/DTX, Firebase signaling, Cloudflare TURN traversal, and Leaflet pack radar.",
      r: "Shipped an installable PWA with **100% P2P encrypted** voice, glove-friendly TTS road alerts, OLED Stealth HUD, GPX ride export, and automated Vitest + **6-rider Playwright E2E** suites.",
    },
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "WebRTC",
      "Web Audio API",
      "Firebase",
      "Cloudflare TURN",
      "Leaflet",
      "Playwright",
    ],
    github: "https://github.com/Akash101201/Rider-Link",
    demo: "https://rider-link.vercel.app",
  },
  {
    title: "NutriLift India — On-Device AI Fitness & Nutrition iOS App",
    category: "ai",
    badge: "open-source",
    star: {
      s: "Most fitness apps struggle with Indian home-cooked meals, lock macro tracking behind paywalls, or upload private meal photos and health logs to cloud servers.",
      t: "Create an offline-first, privacy-preserving iOS nutrition and strength tracker tailored to Indian diets with **zero cloud uploads** or accounts.",
      a: "Built a native SwiftUI + SwiftData MVVM app integrating on-device **Apple Foundation Models** for multimodal meal-photo macro estimation and fact-grounded coaching, backed by **1,023** INDB/IFCT Indian foods and **908** exercises.",
      r: "Delivered end-to-end Indian food logging, barcode scanning, adaptive BMR/TDEE targets, RPE workout tracking, Siri App Intents, and **15 XCTest** unit test suites running **100% on-device**.",
    },
    tech: ["Swift", "SwiftUI", "SwiftData", "Apple Foundation Models", "HealthKit", "App Intents", "XCTest"],
    github: "https://github.com/Akash101201/nutrilift-india",
  },
  {
    title: "Agentic VS Code Defect-Resolution Extension",
    category: "ai",
    badge: "internal",
    star: {
      s: "Developers lost time switching between JIRA tickets and the codebase to track down defects.",
      t: "Shorten the path from bug report to fix, right inside the editor.",
      a: "Built a VS Code extension where LangChain-based LLM agents read JIRA tickets, localize the faulty code, and propose fixes in place.",
      r: "Shipped an in-editor flow: a LangChain agent reads the JIRA ticket, points at the likely code, and proposes a fix without leaving VS Code.",
    },
    tech: ["TypeScript", "VS Code Extension API", "LLMs", "LangChain"],
  },
  {
    title: "Microservice Communication with RabbitMQ",
    category: "systems",
    badge: "open-source",
    star: {
      s: "Services in a distributed system needed to communicate reliably without being tightly coupled.",
      t: "Design asynchronous communication between single-responsibility microservices.",
      a: "Architected queue-based messaging with RabbitMQ using established design patterns, with each service owning one responsibility.",
      r: "Sustains **thousands of messages per second** with loosely coupled services.",
    },
    tech: ["Microservices", "RabbitMQ", "Message Queues", "Design Patterns"],
    github:
      "https://github.com/Akash101201/UE20CS351-Cloud-Computing-Project-2-Microservice-communication-with-RabbitMQ",
  },
  {
    title: "Interactive Developer Portfolio & Case-Study Platform",
    category: "fullstack",
    badge: "open-source",
    star: {
      s: "Static resumes flatten complex engineering trade-offs and can't demonstrate interactive UI craft or live system workflows.",
      t: "Design and engineer a fast, accessible personal site that pairs recruiter-scannable STAR case studies with interactive product showcases.",
      a: "Built a statically pre-rendered Next.js App Router site in TypeScript and Tailwind CSS v4 with an interactive Figma-to-Code simulator, **Cmd+K** command palette, fluid motion, dynamic OG images, and JSON-LD schema.",
      r: "Shipped with **zero runtime layout shift**, full keyboard/screen-reader accessibility, light/dark themes, and automated Vercel CI/CD deployments.",
    },
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Vercel"],
    github: "https://github.com/Akash101201/portfolio",
    demo: "https://portfolio-green-chi-29.vercel.app",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Zebra Technologies",
    period: "Jul 2024 - Present",
    current: true,
    bullets: [
      "Built responsive mobile and desktop web UIs in React and Angular (TypeScript) across **4+ B2B products**.",
      "Developed Node.js services and REST and GraphQL APIs backed by MongoDB and SQL data stores, delivering full-stack features end to end.",
      "Grew a shared UI library and Jest coverage, cutting production regressions by **40%**.",
      "Scaled backend throughput with asynchronous, queue-based microservices and automated builds via Git-based CI/CD and Docker on Google Cloud Platform.",
      "Built internal LLM tools that generate UI from Figma designs and auto-diagnose defects from JIRA tickets.",
      "Collaborated with product, design, and engineering in Agile/Scrum, averaging **20 pull requests a month**.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Zebra Technologies",
    period: "Jan 2024 - Jun 2024",
    bullets: [
      "Built full-stack LLM-powered web apps and chatbots with React and Node.js for routine customer support.",
      "Integrated REST APIs and data layers to retrieve, process, and present data, cutting manual data-retrieval effort by **45%**.",
      "Delivered analytics over Google BigQuery (**10M+ rows**) with Python, surfacing results through user-facing interfaces.",
      "Built tooling that auto-generated unit tests and refactoring suggestions for the team.",
      "Promoted to full-time Software Engineer.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "PES University",
    period: "2020 - 2024",
    detail: "Minor in Machine Learning & Data Science · CGPA 8.46/10",
  },
];

export const certifications = [
  "Java Programming (NPTEL)",
  "SwiftUI Masterclass: iOS Development (Udemy)",
  "Flutter and Dart for App Development (Udemy)",
  "Blockchain A-Z: Build Your First Blockchain (Udemy)",
];

export const skillGroups = [
  {
    icon: "braces",
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Swift", "Java", "SQL", "HTML5", "CSS3", "SCSS/Sass"],
  },
  {
    icon: "monitor",
    title: "Front-End & Mobile",
    skills: ["React", "Next.js", "Angular", "Tailwind CSS", "SwiftUI", "PWA", "Responsive Design", "Web Performance", "Figma"],
  },
  {
    icon: "server",
    title: "Backend, Real-Time & APIs",
    skills: [
      "Node.js",
      "REST APIs",
      "GraphQL",
      "WebRTC (P2P)",
      "Web Audio API",
      "Microservices",
      "RabbitMQ",
      "Event-driven Messaging",
      "Socket Programming",
    ],
  },
  {
    icon: "database",
    title: "Databases & Storage",
    skills: ["MongoDB", "MySQL", "SQL / Relational", "Firebase Realtime DB", "SwiftData", "Google BigQuery", "Data Modeling"],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    skills: ["Google Cloud Platform", "Vercel", "Cloudflare TURN", "Docker", "Git", "CI/CD", "Agile/Scrum", "JIRA"],
  },
  {
    icon: "test",
    title: "Testing & Quality",
    skills: ["Jest", "Vitest", "Playwright (E2E)", "XCTest", "Unit & Integration Testing", "QA", "Debugging", "Code Reviews"],
  },
  {
    icon: "bot",
    title: "AI / LLM",
    skills: [
      "LLMs",
      "LangChain",
      "LlamaIndex",
      "Apple Foundation Models",
      "RAG",
      "Agentic Workflows",
      "Prompt Engineering",
    ],
  },
];

export const spokenLanguages = ["English", "Hindi", "Kannada", "Tamil"];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
