"use client";
import { motion } from "framer-motion";
import ProjectDiagram from "./ProjectDiagram";
import { useLocalization } from "@/lib/i18n";

export default function Projects() {
  const { t } = useLocalization();

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">{t.projects.label}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {t.projects.title}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {t.projects.items.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
              className={`flex flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--border-strong)] ${
                project.feature ? "md:col-span-2" : ""
              }`}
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
                  {project.screenshots.map((shot) => {
                    const tall = "tall" in shot ? shot.tall : false;
                    return (
                      <figure
                        key={shot.src}
                        className="overflow-hidden rounded-lg border border-[var(--border)]"
                      >
                        <img
                          src={shot.src}
                          alt={`${project.name} — ${shot.label}`}
                          loading="lazy"
                          className={`w-full object-cover object-top ${
                            tall ? "aspect-[3/4]" : "aspect-[2/1]"
                          }`}
                        />
                        <figcaption className="border-t border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-tertiary)]">
                          {shot.label}
                        </figcaption>
                      </figure>
                    );
                  })}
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
                  <span className="chip text-[var(--text-tertiary)]">{t.projects.internal}</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}