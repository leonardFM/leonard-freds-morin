"use client";
import { motion } from "framer-motion";

type Role = {
  period: string;
  role: string;
  description: string;
  tags: string[];
  images?: { src: string; label: string; tall?: boolean }[];
};

type Company = {
  name: string;
  initial: string;
  meta: string;
  period: string;
  emphasis?: boolean;
  roles: Role[];
};

const companies: Company[] = [
  {
    name: "PT VOI Media Informasi",
    initial: "VOI",
    meta: "Jakarta · Contract · Fullstack, Backend & AI",
    period: "Nov 2020 — Sep 2026",
    emphasis: true,
    roles: [
      {
        period: "Nov 2020 — Sep 2026",
        role: "Fullstack Web Developer — ERA.id & VOI.id",
        description:
          "Full-stack development and maintenance of a large-scale news platform: multilingual architecture with third-party translation callbacks, technical SEO, and stability/performance work across production.",
        tags: ["Full Stack", "Multilingual", "Technical SEO", "Laravel", "PostgreSQL"],
        images: [
          { src: "/img/era.id.png", label: "era.id" },
          { src: "/img/voi.id.png", label: "voi.id" },
        ],
      },
      {
        period: "Aug 2025 — Aug 2026",
        role: "Rust API Developer — VOI & VODIA apps",
        description:
          "Designed and migrated production API services from a monolithic Laravel service to modular Rust / Actix-Web services. Optimized database access across PostgreSQL and MongoDB, and kept full backward compatibility through the migration.",
        tags: ["Rust", "Actix Web", "API Migration", "PostgreSQL", "MongoDB", "Performance"],
      },
      {
        period: "Jul 2025 — Aug 2026",
        role: "Laravel API Developer — VOI & VODIA apps",
        description:
          "Maintained Laravel API services for two production platforms with different data models — PostgreSQL (VOI) and MongoDB (VODIA) — optimizing queries, indexing, and caching to keep response times low.",
        tags: ["Laravel", "Redis", "PostgreSQL", "MongoDB", "Query Optimization"],
      },
      {
        period: "Aug 2025 — Dec 2025",
        role: "AI Translation Service Developer — Translate VOI.ID",
        description:
          "Designed and built an AI-powered translation microservice that automates news translation end-to-end: content enqueue → AI processing → translation → publish back to the CMS, using Python and RabbitMQ.",
        tags: ["Python", "RabbitMQ", "AI Integration", "Microservices", "Message Queuing"],
        images: [
          { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
        ],
      },
      {
        period: "Jul 2024 — Apr 2025",
        role: "Frontend Developer Lead — VODIA.id",
        description:
          "Led frontend development of VODIA.id end to end — technical planning, standards, code quality, and architecture — while mentoring the frontend team.",
        tags: ["Next.js", "Frontend Architecture", "Technical Planning", "Mentorship"],
        images: [
          { src: "/img/vodia.png", label: "vodia.id" },
          { src: "/img/vodia 2.png", label: "vodia.id — article" },
        ],
      },
    ],
  },
  {
    name: "PT Pertamina (Persero)",
    initial: "P",
    meta: "Remote · Freelance · AI Systems",
    period: "Jul 2025 — Okt 2025",
    roles: [
      {
        period: "Jul 2025 — Okt 2025",
        role: "AI System Developer",
        description:
          "Developed an enterprise AI document comparison system. Core backend in Laravel with a dedicated Node.js service for AI processing, and Ollama as local inference — from document input to comparison analysis and result delivery.",
        tags: ["Laravel", "Node.js", "Ollama", "AI Integration", "System Architecture"],
        images: [
          { src: "/img/design system pertamina.png", label: "Pertamina — design system" },
          { src: "/img/pertamina1.jpg", label: "document comparison" },
          { src: "/img/pertamina2.jpg", label: "comparison analysis" },
          { src: "/img/pertamina3.jpg", label: "comparison result", tall: true },
        ],
      },
    ],
  },
  {
    name: "Oversix Digital",
    initial: "O",
    meta: "Jakarta · Remote · Freelance",
    period: "Mei 2024 — Jul 2024",
    roles: [
      {
        period: "Mei 2024 — Jul 2024",
        role: "Web Developer — Company Profile & CMS",
        description:
          "Built a custom company profile site with a CMS for dynamic content — pages, articles, banners, media — including role-based access control and SEO fundamentals.",
        tags: ["CMS", "RBAC", "PHP", "SEO", "Deployment"],
        images: [{ src: "/img/oversix.png", label: "oversix.com" }],
      },
    ],
  },
  {
    name: "PT Sinergi Informatika Semen Indonesia (SISI)",
    initial: "SI",
    meta: "Jakarta · Freelance · Backend",
    period: "Agu 2019 — Feb 2020",
    roles: [
      {
        period: "Agu 2019 — Feb 2020",
        role: "Junior Backend Developer",
        description:
          "Supported backend development for the Citisy and Epoool applications — features, bug fixes, and testing in collaboration with frontend and QA teams.",
        tags: ["Backend", "PHP", "REST API", "Testing"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">0x03 // history</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Experience
          </h2>
        </div>

        <div className="space-y-6">
          {companies.map((company, ci) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: ci * 0.06, duration: 0.5, ease: "easeOut" }}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]"
            >
              <div className="flex flex-col gap-3 border-b border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-[13px] font-bold ${
                      company.emphasis
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border-strong)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {company.initial}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-tight">
                      {company.name}
                    </h3>
                    <p className="font-mono text-[12px] text-[var(--text-tertiary)]">
                      {company.meta}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-[var(--text-tertiary)]">
                  {company.period}
                </span>
              </div>

              <div className="px-5 sm:px-6">
                {company.roles.map((role, ri) => (
                  <div
                    key={role.period + role.role}
                    className="border-b border-[var(--border)] py-5 last:border-b-0"
                  >
                    <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="text-sm font-semibold text-[var(--text)]">
                        {role.role}
                      </h4>
                      <span className="font-mono text-[12px] text-[var(--text-tertiary)]">
                        {role.period}
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                      {role.description}
                    </p>

                    {role.images && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {role.images.map((img) => (
                          <figure
                            key={img.src}
                            className="overflow-hidden rounded-lg border border-[var(--border)]"
                          >
                            <img
                              src={img.src}
                              alt={`${img.label} — screenshot`}
                              loading="lazy"
                              className={`w-full object-cover object-top ${
                                img.tall ? "aspect-[3/4]" : "aspect-[2/1]"
                              }`}
                            />
                            <figcaption className="border-t border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-tertiary)]">
                              {img.label}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}