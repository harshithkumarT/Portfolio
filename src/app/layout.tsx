import type { Metadata } from "next";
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

const title = "Harshithkumar T | AI Engineer";
const description =
  "AI Engineer building LLM agents and retrieval systems with measured results. Software Engineer Intern at BOOMO. Projects: AgentFlow and an Advanced RAG Pipeline with Hybrid Search.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Harshithkumar T" }],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
