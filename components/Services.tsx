"use client";
import { motion } from "framer-motion";

const services = [
  { number: "01", title: "Backend API Development", description: "High-performance RESTful and GraphQL APIs using Rust, Laravel, and Node.js with comprehensive documentation and monitoring." },
  { number: "02", title: "Rust Development", description: "Systems programming, high-throughput services, and performance-critical backend components built with Rust and Actix-Web." },
  { number: "03", title: "Laravel Development", description: "Full-featured Laravel applications with clean architecture, advanced query optimization, and scalable service layers." },
  { number: "04", title: "AI Integration", description: "LLM integration, RAG pipelines, ChromaDB vector search, and custom AI-powered features tailored to your business needs." },
  { number: "05", title: "Search Infrastructure", description: "Elasticsearch implementation, indexing strategy, search optimization, and distributed search architecture at scale." },
  { number: "06", title: "System Architecture Review", description: "Deep-dive analysis of your system architecture with actionable recommendations for scalability and performance." },
  { number: "07", title: "Performance Optimization", description: "Identify and eliminate bottlenecks. Database query optimization, caching strategies, and latency reduction across the stack." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Services
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Consulting & <span className="text-gradient">Development</span>
        </h2>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="group relative border-b border-[var(--border-color)] last:border-b-0">
              <div className="py-6 md:py-8 flex items-start gap-5 md:gap-8 cursor-pointer">
                <span className="hidden md:block text-[13px] font-mono text-[var(--text-tertiary)] w-8 pt-1">
                  {service.number}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 tracking-tight group-hover:text-[var(--text-primary)] transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                </div>
                <div className="pt-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  <svg className="w-5 h-5 text-purple-glow/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
