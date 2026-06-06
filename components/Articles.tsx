"use client";
import { motion } from "framer-motion";

const articles = [
  {
    category: "AI & Infrastructure",
    title: "Building RAG Systems at Scale",
    excerpt:
      "Lessons learned from deploying production RAG pipelines handling millions of documents with sub-50ms latency.",
    date: "Mar 2026",
    readTime: "8 min read",
  },
  {
    category: "Backend Engineering",
    title: "Why Rust is the Future of Backend",
    excerpt:
      "How Rust's memory safety and performance characteristics make it ideal for high-throughput backend systems.",
    date: "Jan 2026",
    readTime: "12 min read",
  },
  {
    category: "Search Architecture",
    title: "Search Infrastructure for Billions of Documents",
    excerpt:
      "Architecture patterns and trade-offs when building distributed search platforms at enterprise scale.",
    date: "Nov 2025",
    readTime: "10 min read",
  },
];

export default function Articles() {
  return (
    <section id="articles" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Writing
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Technical <span className="text-gradient">Articles</span>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
        {articles.map((article, i) => (
          <motion.article
            key={article.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="group relative h-full cursor-pointer">
              <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full glass rounded-xl p-6 md:p-7 glass-hover flex flex-col">
                {/* Category */}
                <span className="text-[11px] tracking-[0.1em] uppercase text-purple-glow/40 mb-4 font-medium">
                  {article.category}
                </span>

                {/* Meta */}
                <div className="flex items-center gap-3 text-[12px] text-gray-500/60 mb-4">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-600/50" />
                  <span>{article.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-[17px] font-semibold mb-3 tracking-tight leading-snug group-hover:text-white transition-colors duration-500">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-gray-400/60 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                {/* Read more */}
                <div className="mt-6 flex items-center gap-2 text-sm text-purple-glow/40 group-hover:text-purple-glow/70 transition-colors duration-500">
                  <span className="text-[13px] font-medium">Read article</span>
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
