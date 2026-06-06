import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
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
  title: "Leonard Morin — Senior Software Engineer & Architect",
  description:
    "Senior Software Engineer with 10+ years of experience building scalable backend systems, AI-powered applications, and modern digital platforms.",
  openGraph: {
    title: "Leonard Morin — Senior Software Engineer & Architect",
    description:
      "Building Scalable Backend Systems, AI Solutions, and Modern Digital Platforms",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${cal.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
