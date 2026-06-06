import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cal = Calistoga({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cal",
});

export const metadata: Metadata = {
  title: "Leonard Freds Morin — Senior Backend Engineer & AI Systems Consultant",
  description:
    "Backend engineer with nearly 10 years of experience building backend services, media platforms, search systems, and AI-powered applications using Rust, Laravel, Elasticsearch, PostgreSQL, MongoDB, and modern AI technologies.",
  openGraph: {
    title: "Leonard Freds Morin — Senior Backend Engineer & AI Systems Consultant",
    description:
      "Building Scalable APIs, Search Platforms, AI Solutions, and High-Performance Backend Systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.variable} ${cal.variable} font-sans`}>
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
