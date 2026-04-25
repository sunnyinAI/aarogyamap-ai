import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AarogyaMap AI — Agentic Healthcare Intelligence for India",
  description:
    "Turn messy facility records into trusted healthcare maps. AI-powered capability extraction, trust scoring, and medical desert intelligence for 1.4 billion lives.",
  keywords:
    "healthcare India, medical facilities, ICU, dialysis, oncology, Bihar, rural health",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0e1a] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
