"use client";
import { motion } from "framer-motion";
import { useLocalization } from "@/lib/i18n";

export default function Experience() {
  const { t } = useLocalization();

  return (
    <section id="experience" className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">{t.experience.label}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {t.experience.title}
          </h2>
        </div>

        <div className="space-y-6">
          {t.experience.companies.map((company, ci) => (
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

                    {("images" in role && role.images) && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {role.images.map((img) => {
                          const tall = "tall" in img ? img.tall : false;
                          return (
                            <figure
                              key={img.src}
                              className="overflow-hidden rounded-lg border border-[var(--border)]"
                            >
                              <img
                                src={img.src}
                                alt={`${img.label} — screenshot`}
                                loading="lazy"
                                className={`w-full object-cover object-top ${
                                  tall ? "aspect-[3/4]" : "aspect-[2/1]"
                                }`}
                              />
                              <figcaption className="border-t border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-tertiary)]">
                                {img.label}
                              </figcaption>
                            </figure>
                          );
                        })}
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