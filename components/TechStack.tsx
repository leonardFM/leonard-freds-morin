"use client";
import { motion } from "framer-motion";

const groups = [
  {
    category: "languages",
    items: ["Rust", "PHP", "TypeScript", "Python", "JavaScript"],
  },
  {
    category: "backend & web",
    items: ["Actix Web", "Laravel", "Node.js", "Next.js", "REST API"],
  },
  {
    category: "data",
    items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"],
  },
  {
    category: "ai & infra",
    items: ["Ollama", "RabbitMQ", "Docker", "Linux", "CI/CD"],
  },
];

export default function TechStack() {
  return (
    <section id="techstack" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">0x04 // stack</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Technology
          </h2>
        </div>

        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {groups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
            >
              <h3 className="mb-4 font-mono text-[13px] text-[var(--text-secondary)]">
                <span className="text-[var(--text-tertiary)]">$</span> {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}