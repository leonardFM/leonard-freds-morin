"use client";
import { motion } from "framer-motion";
import ProjectDiagram from "./ProjectDiagram";

type Project = {
  tag: string;
  name: string;
  company: string;
  stack: string[];
  description: string;
  highlights: string[];
  diagram: { label: string; sub: string }[];
  screenshots?: { src: string; label: string; tall?: boolean }[];
  links?: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    tag: "migration",
    name: "Laravel → Rust API Migration",
    company: "VOI & VODIA apps",
    stack: ["Rust", "Actix Web", "PostgreSQL", "MongoDB"],
    description:
      "Migrated production API services from a monolithic Laravel (PHP) service into lightweight, modular Rust services while keeping the platforms live.",
    highlights: [
      "redesigned monolith into modular Actix-Web services",
      "optimized query paths across PostgreSQL and MongoDB",
      "kept API and backward compatibility throughout",
    ],
    diagram: [
      { label: "Laravel monolith", sub: "existing PHP service" },
      { label: "Rust / Actix API", sub: "modular services" },
      { label: "PostgreSQL", sub: "VOI · relational" },
      { label: "MongoDB", sub: "VODIA · document" },
    ],
  },
  {
    tag: "ai",
    name: "AI Translation Microservice",
    company: "Translate VOI.ID",
    stack: ["Python", "RabbitMQ", "AI Integration"],
    description:
      "AI-powered translation service that fully automates news content translation for a major Indonesian news platform.",
    highlights: [
      "async pipeline: enqueue → AI processing → translate → publish to CMS",
      "fault-tolerant retries and structured logging",
      "removed dependency on manual translation workflows",
    ],
    diagram: [
      { label: "CMS", sub: "content enqueue" },
      { label: "RabbitMQ", sub: "async queue" },
      { label: "AI Engine", sub: "translation" },
      { label: "CMS", sub: "result published" },
    ],
    screenshots: [
      { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
    ],
  },
  {
    tag: "ai",
    name: "AI Document Comparison System",
    company: "PT Pertamina (Persero)",
    stack: ["Laravel", "Node.js", "Ollama"],
    description:
      "Enterprise document comparison platform: core Laravel backend with a dedicated Node.js AI processing service and local LLM inference.",
    highlights: [
      "separated core backend from AI processing layer",
      "Ollama local inference for document analysis",
      "end-to-end flow from document input to result delivery",
    ],
    diagram: [
      { label: "Laravel core", sub: "backend service" },
      { label: "Node.js AI svc", sub: "processing layer" },
      { label: "Ollama LLM", sub: "local inference" },
      { label: "Comparison", sub: "result delivery" },
    ],
    screenshots: [
      { src: "/img/design system pertamina.png", label: "design system" },
      { src: "/img/pertamina1.jpg", label: "document comparison" },
      { src: "/img/pertamina2.jpg", label: "comparison analysis" },
      { src: "/img/pertamina3.jpg", label: "comparison result", tall: true },
    ],
  },
  {
    tag: "platform",
    name: "News Platform Fullstack",
    company: "ERA.id, VOI.id & VODIA.id",
    stack: ["Laravel", "Next.js", "Elasticsearch", "Redis"],
    description:
      "Development and maintenance of a large-scale multilingual news platform across frontend and backend.",
    highlights: [
      "multilingual architecture with API-callback translation",
      "Elasticsearch indexing and search optimization",
      "technical SEO for content discoverability",
    ],
    diagram: [
      { label: "Web / App", sub: "Laravel · Next.js" },
      { label: "API layer", sub: "REST" },
      { label: "Elasticsearch", sub: "search & index" },
      { label: "Redis", sub: "cache" },
    ],
    screenshots: [
      { src: "/img/era.id.png", label: "era.id" },
      { src: "/img/voi.id.png", label: "voi.id" },
      { src: "/img/vodia.png", label: "vodia.id" },
      { src: "/img/vodia 2.png", label: "vodia.id — article" },
    ],
    links: [
      { label: "era.id", href: "https://era.id" },
      { label: "voi.id", href: "https://voi.id" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">0x02 // projects</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Selected work
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
              className="flex flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--text-tertiary)]">
                  {project.tag}
                </span>
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                </span>
              </div>
              <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {project.company}
              </p>

              <h3 className="mb-3 text-lg font-semibold tracking-tight">
                {project.name}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              {project.screenshots ? (
                <div className="mb-5 grid gap-2 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className={`overflow-hidden rounded-lg border border-[var(--border)] ${
                        shot.tall ? "sm:col-span-1" : ""
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={`${project.name} — ${shot.label}`}
                        loading="lazy"
                        className={`w-full object-cover object-top ${
                          shot.tall ? "aspect-[3/4]" : "aspect-[2/1]"
                        }`}
                      />
                      <figcaption className="border-t border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-tertiary)]">
                        {shot.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="mb-5">
                  <ProjectDiagram stages={project.diagram} />
                </div>
              )}

              <ul className="mb-6 space-y-1.5 font-mono text-[13px] leading-relaxed text-[var(--text-tertiary)]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-[var(--accent)]">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
                {project.links ? (
                  project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="chip cursor-pointer transition-colors hover:text-[var(--accent)]"
                    >
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                      {link.label}
                    </a>
                  ))
                ) : (
                  <span className="chip text-[var(--text-tertiary)]">internal project</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}