import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rythamo — Vishnu Vardhan | AI Systems & Fullstack Engineer (2027 CSE)",
  description: "M Vishnu Vardhan (Rythamo) — Final-Year CSE (2027 Batch), Core Contributor to sktime (7 merged PRs). Building eval-gated AI agents, hybrid RAG search, voice AI, and fullstack systems with Python, FastAPI, Next.js, and Rust.",
  keywords: ["Rythamo", "Vishnu Vardhan", "AI Engineer", "AI Agents", "LLM Evals", "LangGraph", "FastAPI", "Python", "Next.js", "Rust", "sktime", "portfolio"],
  authors: [{ name: "M Vishnu Vardhan", url: "https://vishnuvardhanm.vercel.app" }],
  creator: "Rythamo",
  metadataBase: new URL("https://vishnuvardhanm.vercel.app"),
  other: {
    "google-site-verification": "zOOj--hb4C2SawK-7BPeqrCavYMLjEHaIXc7wpvULZ8",
  },
  openGraph: {
    title: "Rythamo — M Vishnu Vardhan | AI Systems & Fullstack Engineer",
    description: "Final-Year CSE (2027 Batch) & sktime Core Contributor. Building eval-gated AI agents, hybrid RAG search, voice AI, and fullstack systems.",
    url: "https://vishnuvardhanm.vercel.app",
    siteName: "Rythamo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo — M Vishnu Vardhan | AI Systems & Fullstack Engineer",
    description: "Final-Year CSE (2027 Batch) & sktime Core Contributor. Building eval-gated AI agents, hybrid RAG search, voice AI, and fullstack systems.",
    creator: "@Rythamo8055",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "M Vishnu Vardhan",
    "alternateName": "Rythamo",
    "url": "https://vishnuvardhanm.vercel.app",
    "sameAs": [
      "https://github.com/Rythamo8055",
      "https://linkedin.com/in/vishnu-vardhan8055"
    ],
    "jobTitle": "AI Systems & Fullstack Engineer (Final-Year CSE, 2027 Batch)",
    "knowsAbout": ["Python", "AI Agents", "LangGraph", "LLM Evals", "FastAPI", "Next.js", "Rust", "Tauri", "Flutter", "sktime"]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Script
          src="https://unpkg.com/gsap@3/dist/MorphSVGPlugin.min.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
