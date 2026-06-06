"use client";
import { motion } from "framer-motion";

const expertise = [
  {
    title: "Backend Engineering",
    items: ["Rust", "Actix-Web", "Laravel", "Node.js"],
    gradient: "from-purple-accent/20 to-purple-accent/5",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: "Search & Data",
    items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"],
    gradient: "from-blue-accent/20 to-blue-accent/5",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
  {
    title: "AI Systems",
    items: ["RAG", "ChromaDB", "Vector Search", "LLMs"],
    gradient: "from-purple-accent/20 to-blue-accent/5",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Architecture",
    items: ["System Design", "Scalability", "Performance", "Microservices"],
    gradient: "from-blue-accent/20 to-purple-accent/5",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Core Competencies
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Featured <span className="text-gradient">Expertise</span>
        </h2>
        <p className="text-gray-500/60 mt-4 max-w-md mx-auto text-sm">
          Deep technical specialization across the full engineering stack
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
        {expertise.map((exp, i) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="group relative h-full">
              {/* Border gradient on hover */}
              <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full glass rounded-xl p-7 md:p-8 glass-hover">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-dark-650/80 text-purple-glow/70 group-hover:text-purple-glow transition-colors duration-500">
                    {exp.icon}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{exp.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-[13px] rounded-lg bg-dark-650/50 text-gray-400/80 border border-white/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
