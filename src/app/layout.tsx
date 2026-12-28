import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, skills } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Harshithkumar T | AI & Python Full-Stack Engineer";
const description =
  "AI and Python full-stack engineer in Bengaluru building LLM agents, RAG pipelines and AI applications with measured results. Open to AI, generative AI, agentic AI, Python full-stack and forward deployed engineer roles. Software Engineer Intern at BOOMO. Projects: AgentFlow, Advanced RAG Pipeline, AI Interview Simulator and AI Code Review System.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  keywords: [
    "AI Engineer",
    "Generative AI Engineer",
    "Agentic AI Engineer",
    "AI Application Engineer",
    "Python Full-Stack Developer",
    "Forward Deployed Engineer",
    "Generative AI",
    "LLM",
    "RAG",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "Python",
    "Bengaluru",
  ],
  openGraph: { title, description, type: "profile" },
  twitter: { card: "summary", title, description },
};

// Structured data so search engines and recruiter tools read the profile correctly.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  image: profile.photo,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "BOOMO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Shri Institute of Engineering College" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: skills.flatMap((row) => row.items),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Without JavaScript the entrance animations never run, so show everything. */}
        <noscript>
          <style>{`[style*="opacity"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
