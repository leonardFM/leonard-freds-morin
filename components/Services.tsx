"use client";
import { motion } from "framer-motion";

const services = [
  {
    index: "01",
    title: "Backend & API Development",
    description:
      "REST APIs, service layers, and background jobs in Laravel, Rust, or Node.js — data modeling, caching, and clean architecture.",
  },
  {
    index: "02",
    title: "Laravel → Rust Migration",
    description:
      "Incremental, backwards-compatible migration of production PHP services to modular Rust / Actix-Web without downtime.",
  },
  {
    index: "03",
    title: "AI Integration",
    description:
      "AI-powered features wired into real products — automated translation, document comparison, local LLM inference with Ollama.",
  },
  {
    index: "04",
    title: "Async & Message-Driven Systems",
    description:
      "Reliable async processing with RabbitMQ: worker services, retry strategies, structured logging, and fault tolerance.",
  },
  {
    index: "05",
    title: "Search & Performance Optimization",
    description:
      "Elasticsearch indexing and query tuning, database optimization, and caching strategies measured before and after.",
  },
  {
    index: "06",
    title: "System Architecture Review",
    description:
      "A structured look at your backend — bottlenecks, data flow, and failure points — with prioritized recommendations.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">0x05 // services</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            What I can do for you
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
              className="group rounded-lg border border-[var(--border)] bg-[var(--bg)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--text-tertiary)]">
                  {service.index}
                </span>
                <h3 className="text-[15px] font-semibold">{service.title}</h3>
              </div>
              <p className="mt-3 pl-7 text-sm leading-relaxed text-[var(--text-secondary)]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}