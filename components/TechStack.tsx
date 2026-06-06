"use client";
import { motion } from "framer-motion";

const techs = [
  { name: "Rust", icon: "🦀" },
  { name: "Laravel", icon: "⚡" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Redis", icon: "🔴" },
  { name: "Elasticsearch", icon: "🔍" },
  { name: "Docker", icon: "🐳" },
  { name: "Linux", icon: "🐧" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "TS" },
  { name: "OpenAI", icon: "🤖" },
  { name: "ChromaDB", icon: "🎨" },
];

export default function TechStack() {
  return (
    <section id="techstack" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Technology
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Tech <span className="text-gradient">Stack</span>
        </h2>
        <p className="text-[var(--text-tertiary)] mt-4 max-w-md mx-auto text-sm">
          Technologies I work with on a daily basis
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="group"
            >
              <div className="glass rounded-xl px-5 py-3.5 glass-hover cursor-default">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{tech.icon}</span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">{tech.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
