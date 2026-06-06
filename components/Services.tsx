"use client";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Backend Development",
    description:
      "High-performance backend systems in Rust, Laravel, and Node.js. Built for scale, reliability, and maintainability.",
    accent: "border-l-purple-accent/50",
  },
  {
    number: "02",
    title: "API Development",
    description:
      "RESTful and GraphQL APIs with comprehensive documentation, rate limiting, caching, and monitoring built-in.",
    accent: "border-l-blue-accent/50",
  },
  {
    number: "03",
    title: "AI Integration",
    description:
      "LLM integration, RAG pipelines, vector search, and AI-powered features tailored to your specific use case.",
    accent: "border-l-purple-accent/40",
  },
  {
    number: "04",
    title: "Architecture Review",
    description:
      "Deep-dive analysis of your system architecture with actionable recommendations for scalability and performance.",
    accent: "border-l-blue-accent/40",
  },
  {
    number: "05",
    title: "Performance Optimization",
    description:
      "Identify and eliminate bottlenecks. Database query optimization, caching strategies, and latency reduction.",
    accent: "border-l-purple-accent/30",
  },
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
          Freelance
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Services & <span className="text-gradient">Consulting</span>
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
            <div className="group relative border-b border-white/[0.03] last:border-b-0">
              <div className="py-6 md:py-8 flex items-start gap-5 md:gap-8 cursor-pointer">
                {/* Number */}
                <span className="hidden md:block text-[13px] font-mono text-gray-500/30 w-8 pt-1">
                  {service.number}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 tracking-tight group-hover:text-white transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400/60 leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                </div>

                {/* Arrow */}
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
