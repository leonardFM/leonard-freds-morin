import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Leonard Freds Morin — Backend Engineer",
  description:
    "Backend engineer with 7+ years of experience building news platforms, migrating Laravel to Rust, and integrating AI services at ERA.id and VOI.id.",
  keywords: [
    "backend engineer",
    "rust",
    "laravel",
    "actix web",
    "elasticsearch",
    "ai integration",
    "rabbitmq",
    "indonesia",
  ],
  openGraph: {
    title: "Leonard Freds Morin — Backend Engineer",
    description:
      "Scalable APIs, search infrastructure, and AI systems in Rust, Laravel, and Elasticsearch.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}