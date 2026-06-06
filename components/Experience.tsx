"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    period: "2022 — Present",
    role: "Senior Backend Engineer & AI Architect",
    company: "Leading Enterprise Tech",
    description:
      "Architecting AI-powered backend systems serving millions of users. Leading RAG implementation and vector search infrastructure.",
  },
  {
    period: "2019 — 2022",
    role: "Backend Engineer",
    company: "High-growth SaaS Company",
    description:
      "Built scalable microservices handling 10M+ daily requests. Migrated monolithic architecture to event-driven system.",
  },
  {
    period: "2017 — 2019",
    role: "Full Stack Developer",
    company: "Digital Agency",
    description:
      "Delivered end-to-end solutions for enterprise clients. Specialized in API design, database optimization, and cloud infrastructure.",
  },
  {
    period: "2015 — 2017",
    role: "Software Engineer",
    company: "Startup",
    description:
      "Early engineer building core platform features. Contributed to system design, database architecture, and deployment pipelines.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Career
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Experience <span className="text-gradient">Timeline</span>
        </h2>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.period}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-10 md:pl-14 pb-12 last:pb-0"
          >
            {/* Timeline line */}
            {i < experiences.length - 1 && (
              <div className="absolute left-[13px] md:left-[17px] top-3 bottom-0 w-px bg-gradient-to-b from-purple-accent/30 via-purple-accent/10 to-transparent" />
            )}

            {/* Timeline dot with glow */}
            <div className="absolute left-0 top-1.5">
              <div className="relative">
                <div className="w-[26px] md:w-[34px] h-[26px] md:h-[34px] rounded-full bg-dark-800 border border-purple-accent/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-purple-accent/80" />
                </div>
                <div className="absolute inset-0 rounded-full bg-purple-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            {/* Content */}
            <div className="group">
              <span className="inline-block px-3 py-1 text-[11px] tracking-wider text-purple-glow/60 bg-purple-accent/5 border border-purple-accent/10 rounded-full mb-4 font-medium">
                {exp.period}
              </span>
              <h3 className="text-xl md:text-2xl font-semibold mb-1.5 tracking-tight">{exp.role}</h3>
              <p className="text-sm text-purple-glow/50 mb-3 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-400/60 leading-relaxed max-w-xl">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
