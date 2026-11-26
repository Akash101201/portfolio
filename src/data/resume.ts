// Single source of truth for all site content.
// Wrap text in **double asterisks** to render it bold (used for metrics).

export const profile = {
  name: "Akash Shankar",
  initials: "AS",
  role: "Software Engineer — Full-Stack",
  location: "Bengaluru, India",
  email: "s.akash101201@gmail.com",
  github: "https://github.com/Akash101201",
  linkedin: "https://www.linkedin.com/in/akash-shankar-450290212",
  resume: "/Akash_Shankar_Resume.pdf",
  avatar: "/avatar.jpg",
  siteUrl: "https://portfolio-green-chi-29.vercel.app",
  openToWork: true,
  heroTitle: "Software Engineer · Full-Stack",
  headline: "I build production web applications and AI tools for engineering teams.",
  tagline:
    "At Zebra Technologies, I build React and Angular interfaces, Node.js services, and internal LLM tooling. Exploring full-stack and front-end engineering opportunities in Bengaluru.",
  capabilities: {
    fullStack: ["React / Next.js", "Angular", "Node.js", "WebRTC", "GraphQL", "MongoDB / SQL"],
    ai: ["LLMs", "LangChain", "RAG", "On-Device AI", "Agents"],
  },
  seoDescription:
    "Akash Shankar is a Software Engineer at Zebra Technologies in Bengaluru, building production React and Angular applications, Node.js APIs, and AI developer tools.",
};

export const metrics = [
  { value: "4+", label: "B2B products at Zebra" },
  { value: "Full-stack", label: "Interfaces, APIs & data" },
  { value: "AI tools", label: "Engineering workflows" },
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
  summary: string;
  highlight: string;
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
    title: "Figma-to-Code Developer Tool",
    summary: "An internal tool that translates Figma designs into React and Angular interfaces for Zebra engineering teams.",
    highlight: "React + Angular output, with human review",
    category: "ai",
    featured: true,
    badge: "internal",
    star: {
      s: "Front-end teams at Zebra were hand-translating Figma designs into React and Angular UI across B2B products — slow, repetitive, and easy to drift from the design.",
      t: "Give those teams an internal tool that turns a Figma design into production TypeScript UI, with a human still reviewing the output.",
      a: "Built an LLM pipeline that reads a Figma design, generates React and Angular (TypeScript) interfaces, and recommends refactors so the code stays close to existing product patterns.",
      r: "Internal tool used to generate React and Angular UI from Figma designs, with engineers reviewing the output before use.",
    },
    tech: ["React", "Angular", "TypeScript", "LLMs", "Figma"],
  },
  {
    title: "RiderLink",
    summary: "A browser-based motorcycle group intercom with peer-to-peer voice and live pack radar.",
    highlight: "WebRTC voice and location sharing for up to 6 riders",
    category: "fullstack",
    badge: "open-source",
    star: {
      s: "Dedicated Bluetooth motorcycle intercoms are expensive and proprietary, leaving casual riding groups without hands-free voice or live pack awareness on highways.",
      t: "Build a zero-cost, serverless peer-to-peer intercom and live radar PWA that works with any phone and helmet headset for up to **6 riders**.",
      a: "Engineered a full-mesh WebRTC voice & DataChannel engine (DTLS-SRTP + SCTP) with a custom **185 Hz** Web Audio wind/exhaust filter, tuned **32 kbps** Opus FEC/DTX, Firebase signaling, Cloudflare TURN traversal, and Leaflet pack radar.",
      r: "Shipped an installable PWA with encrypted WebRTC voice, glove-friendly TTS road alerts, OLED Stealth HUD, GPX ride export, and automated Vitest + **6-rider Playwright E2E** suites.",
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
    title: "NutriLift India",
    summary: "A native iOS nutrition and strength tracker built around Indian food and on-device AI.",
    highlight: "Offline-first logging with SwiftUI and SwiftData",
    category: "ai",
    badge: "open-source",
    star: {
      s: "Most fitness apps struggle with Indian home-cooked meals, lock macro tracking behind paywalls, or upload private meal photos and health logs to cloud servers.",
      t: "Create an offline-first, privacy-preserving iOS nutrition and strength tracker tailored to Indian diets with **zero cloud uploads** or accounts.",
      a: "Built a native SwiftUI + SwiftData MVVM app integrating on-device **Apple Foundation Models** for nutrition assistance and coaching, backed by **1,023** INDB/IFCT Indian foods and **908** exercises.",
      r: "Delivered end-to-end Indian food logging, barcode scanning, adaptive BMR/TDEE targets, RPE workout tracking, Siri App Intents, and **15 XCTest** unit test suites.",
    },
    tech: ["Swift", "SwiftUI", "SwiftData", "Apple Foundation Models", "HealthKit", "App Intents", "XCTest"],
    github: "https://github.com/Akash101201/nutrilift-india",
  },
  {
    title: "VS Code Defect Assistant",
    summary: "An internal editor extension that connects JIRA bug reports to relevant code and proposed fixes.",
    highlight: "JIRA-to-code workflow inside VS Code",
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
    title: "RabbitMQ Microservices",
    summary: "A distributed-systems project exploring asynchronous communication between independent services.",
    highlight: "Queue-based communication between services",
    category: "systems",
    badge: "open-source",
    star: {
      s: "Services in a distributed system needed to communicate reliably without being tightly coupled.",
      t: "Design asynchronous communication between single-responsibility microservices.",
      a: "Architected queue-based messaging with RabbitMQ using established design patterns, with each service owning one responsibility.",
      r: "Implemented asynchronous messaging between loosely coupled services using RabbitMQ.",
    },
    tech: ["Microservices", "RabbitMQ", "Message Queues", "Design Patterns"],
    github:
      "https://github.com/Akash101201/UE20CS351-Cloud-Computing-Project-2-Microservice-communication-with-RabbitMQ",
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
      "Built React and Angular interfaces in TypeScript across **4+ B2B products**, working with product and design from requirements through delivery.",
      "Developed Node.js services and REST and GraphQL APIs backed by MongoDB and SQL, delivering features across the stack.",
      "Expanded a shared UI library and Jest test coverage; contributed to code reviews, Docker builds, and CI/CD on Google Cloud.",
      "Built internal LLM tools for Figma-to-code generation and JIRA defect diagnosis, including a LangChain-based VS Code extension.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Zebra Technologies",
    period: "Jan 2024 - Jun 2024",
    bullets: [
      "Built LLM-powered support applications with React and Node.js, integrating REST APIs and data retrieval.",
      "Developed Python analytics over Google BigQuery datasets with **10M+ rows** and tooling for unit-test generation and refactoring suggestions.",
      "Converted to full-time Software Engineer after a **6-month internship**.",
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
    icon: "monitor",
    title: "Front-End & Mobile",
    skills: ["TypeScript", "React", "Angular", "Next.js", "SwiftUI", "WebRTC"],
  },
  {
    icon: "server",
    title: "Backend & Delivery",
    skills: ["Node.js", "REST", "GraphQL", "MongoDB", "SQL", "RabbitMQ", "Docker", "Google Cloud", "CI/CD"],
  },
  {
    icon: "bot",
    title: "AI Tooling & Testing",
    skills: ["LangChain", "RAG", "Apple Foundation Models", "Jest", "Vitest", "Playwright", "XCTest"],
  },
];

export const spokenLanguages = ["English", "Hindi", "Kannada", "Tamil"];

export const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
