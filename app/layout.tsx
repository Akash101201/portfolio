import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://akash-shankar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Akash Shankar — Full-Stack Engineer | Bengaluru, India",
  description:
    "Full-Stack Engineer in Bengaluru building fast React and Angular UIs with scalable Node.js, REST/GraphQL microservices on GCP. Open to full-time roles in Bangalore — hybrid or remote.",
  keywords: [
    "Akash Shankar",
    "Full-Stack Engineer",
    "Full Stack Developer Bangalore",
    "React Developer Bengaluru",
    "Node.js Developer",
    "TypeScript",
    "Angular",
    "Software Engineer Bangalore",
    "Hire Full-Stack Engineer India",
  ],
  authors: [{ name: "Akash Shankar" }],
  creator: "Akash Shankar",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Akash Shankar — Full-Stack Engineer | Bengaluru, India",
    description:
      "Fast, tested, production-ready full-stack features: React, Angular, Node.js, GraphQL, microservices, GCP. Open to roles in Bengaluru — hybrid or remote.",
    url: SITE_URL,
    siteName: "Akash Shankar",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Akash Shankar — Full-Stack Engineer | Bengaluru, India",
    description:
      "Full-Stack Engineer in Bengaluru. React, Angular, Node.js, GraphQL, GCP. Open to full-time roles — hybrid or remote.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akash Shankar",
  jobTitle: "Full-Stack Engineer",
  email: "mailto:s.akash101201@gmail.com",
  telephone: "+91 9148766296",
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: ["https://linkedin.com/in/akash-shankar-450290212"],
  worksFor: { "@type": "Organization", name: "Zebra Technologies" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "PES University" },
  knowsAbout: [
    "React",
    "Angular",
    "Node.js",
    "TypeScript",
    "GraphQL",
    "MongoDB",
    "Google Cloud Platform",
    "Microservices",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
