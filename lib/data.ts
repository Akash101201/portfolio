export const EMAIL = "s.akash101201@gmail.com";
export const PHONE = "+91 9148766296";
export const PHONE_DISPLAY = "+91 91487 66296";
export const LINKEDIN = "https://linkedin.com/in/akash-shankar-450290212";
export const LINKEDIN_LABEL = "in/akash-shankar";
export const RESUME_URL = "/akash-shankar-resume.pdf";
export const LOCATION = "Bengaluru, India";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const heroStats = [
  { value: "30%", label: "faster page loads" },
  { value: "96", label: "avg. Lighthouse score" },
  { value: "80%", label: "Jest test coverage" },
  { value: "25+", label: "reusable components" },
];

export const achievements = [
  {
    title: "Promoted in 6 months",
    description:
      "Intern to full-time Software Engineer on the strength of measurable full-stack delivery.",
  },
  {
    title: "30% faster page loads",
    description:
      "Cut average page-load time by 30% with a 96 average Lighthouse score, and production regressions by 40% through reusable, well-tested UI components.",
  },
  {
    title: "High-throughput messaging",
    description:
      "Architected RabbitMQ-based microservice messaging that sustains thousands of messages per second.",
  },
  {
    title: "AI-powered developer tools",
    description:
      "Built internal LLM tools that generate UI from Figma designs and auto-diagnose defects, saving developers 6 hours every week.",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Java",
      "SQL",
      "HTML5",
      "CSS3",
      "SCSS / Sass",
    ],
  },
  {
    category: "Front-End",
    skills: [
      "React",
      "Angular",
      "Responsive Web Design",
      "Web Performance",
      "Cross-Browser Compatibility",
      "jQuery",
      "Figma",
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      "Node.js",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "RabbitMQ",
      "Socket Programming",
    ],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "Google BigQuery", "Data Modeling"],
  },
  {
    category: "Architecture & Cloud",
    skills: [
      "Design Patterns",
      "Event-driven Messaging",
      "Scalability",
      "Google Cloud Platform",
      "Docker",
      "CI/CD",
      "Git",
      "Agile / Scrum",
    ],
  },
  {
    category: "Testing & Quality",
    skills: [
      "Jest",
      "Unit & Integration Testing",
      "QA",
      "Debugging",
      "Peer Code Reviews",
    ],
  },
  {
    category: "AI / LLM",
    skills: [
      "Large Language Models",
      "LangChain",
      "LlamaIndex",
      "RAG",
      "Prompt Engineering",
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Zebra Technologies",
    location: "Bengaluru",
    period: "Jul 2024 – Present",
    highlight: "Promoted from intern within 6 months",
    bullets: [
      "Built responsive mobile and desktop web UIs in React and Angular (TypeScript) across 4+ B2B products, cutting average page-load time by 30% (96 Lighthouse).",
      "Developed Node.js services and REST/GraphQL APIs backed by MongoDB and SQL data stores, delivering full-stack features end to end.",
      "Applied design patterns and built 25+ reusable UI components, raising Jest coverage to 80% and reducing production regressions by 40%.",
      "Scaled backend throughput with asynchronous, queue-based microservices and automated builds via Git-based CI/CD and Docker on GCP.",
      "Built LLM-powered internal tools that generate UI from Figma designs and auto-diagnose defects, saving developers 6 hours each week.",
      "Took a data-driven approach to features and collaborated across Agile/Scrum (~20 pull requests/month).",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Zebra Technologies",
    location: "Bengaluru",
    period: "Jan 2024 – Jun 2024",
    bullets: [
      "Built full-stack LLM-powered web applications and chatbots with React front-ends and Node.js services that automated 60% of routine customer queries.",
      "Integrated REST APIs and data layers, cutting manual data-retrieval effort by 45%.",
      "Delivered analytics over Google BigQuery (10 million+ rows) with Python, surfaced through user-facing interfaces.",
      "Built tooling that auto-generated unit tests and refactoring suggestions, accelerating development by 30%.",
    ],
  },
];

export const projects = [
  {
    title: "Figma-to-Code Generation Tool",
    org: "Zebra Technologies",
    description:
      "Internal tool that converts Figma designs into production React and Angular interfaces and recommends refactors, reducing UI build time by 35%.",
    tech: ["React", "Angular", "TypeScript", "LLMs"],
  },
  {
    title: "Microservice Communication with RabbitMQ",
    description:
      "Architected asynchronous, queue-based messaging between single-responsibility services using established design patterns, sustaining thousands of messages per second.",
    tech: ["Microservices", "RabbitMQ", "Message Queues", "Design Patterns"],
  },
  {
    title: "Yet Another Kafka",
    description:
      "Re-implemented Kafka's core publish/subscribe streaming in Python socket programming, supporting multiple concurrent producers and consumers.",
    tech: ["Python", "Socket Programming", "Distributed Systems"],
  },
  {
    title: "Agentic VS Code Defect-Resolution Extension",
    org: "Zebra Technologies",
    description:
      "LLM-powered agents read JIRA tickets to localize and fix bugs directly in the editor, streamlining issue resolution.",
    tech: ["TypeScript", "VS Code Extension API", "LangChain", "LLMs"],
  },
  {
    title: "3D Environment Generation from 2D Floor Plans",
    description:
      "Interactive web application that converts a user's 2D floor plan into a mutable 3D model and applies different architectural styles on demand.",
    tech: ["JavaScript", "3D Rendering", "Web UI"],
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "PES University",
    period: "2020 – 2024",
    detail:
      "Minor in Machine Learning & Data Science · CGPA 8.46/10",
  },
  {
    degree: "Class 12 (Karnataka PUC)",
    school: "Base PU College",
    period: "2018 – 2020",
    detail: "88.13%",
  },
  {
    degree: "Class 10 (CISCE)",
    school: "Presidency School",
    period: "2018",
    detail: "92.33%",
  },
];

export const certifications = [
  "Java Programming — NPTEL",
  "Blockchain A-Z: Build Your First Blockchain — Udemy",
  "SwiftUI Masterclass 2023: iOS App Development — Udemy",
  "Flutter and Dart for App Development — Udemy",
];

export const spokenLanguages = ["English", "Hindi", "Kannada", "Tamil"];
