"use client";
import { motion } from "framer-motion";

const areas = [
  {
    tag: "backend",
    title: "Backend Engineering",
    text: "Design and maintain APIs and services that serve news platforms at scale. Knows the codebase from PHP monolith to modular Rust services.",
    items: ["Rust", "Actix Web", "Laravel", "PHP", "Node.js", "REST API"],
  },
  {
    tag: "data",
    title: "Search & Data",
    text: "Indexing strategies, query optimization, and caching across relational and document databases in production.",
    items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"],
  },
  {
    tag: "ai",
    title: "AI & Messaging",
    text: "AI-powered services wired into real products — automated translation and document comparison — backed by async message pipelines.",
    items: ["Python", "RabbitMQ", "Ollama", "AI Integration", "Microservices"],
  },
  {
    tag: "web",
    title: "Web & Platform",
    text: "Fullstack delivery: multilingual CMS architectures, Next.js frontends, and the technical SEO that makes content actually findable.",
    items: ["Next.js", "Multilingual CMS", "Technical SEO", "Caching"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">0x01 // expertise</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            What I work with
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {areas.map((area, i) => (
            <motion.div
              key={area.tag}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
              className="group rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">{area.title}</h3>
                <span className="font-mono text-xs text-[var(--text-tertiary)]">
                  [ {area.tag} ]
                </span>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {area.text}
              </p>
              <div className="flex flex-wrap gap-2">
                {area.items.map((item) => (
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