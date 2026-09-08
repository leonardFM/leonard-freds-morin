"use client";
import { motion } from "framer-motion";
import { useLocalization } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLocalization();

  return (
    <section className="relative overflow-hidden">
      <div className="section-padding mx-auto max-w-6xl pb-20 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-5 font-mono text-[13px] text-[var(--text-tertiary)]">
            <span className="text-[var(--text-secondary)]">$</span> {t.hero.whoami}
          </p>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Leonard Freds Morin
          </h1>
          <p className="mt-3 font-mono text-sm text-[var(--accent)] md:text-[15px]">
            {t.hero.title}
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-[var(--text-secondary)]">
            {t.hero.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-sm text-[var(--accent)] transition-colors hover:bg-transparent"
            >
              <span className="hidden text-[var(--text-tertiary)] sm:inline">$</span>
              {t.hero.viewProjects}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 font-mono text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--text-tertiary)] hover:text-[var(--text)]"
            >
              <span className="hidden text-[var(--text-tertiary)] sm:inline">$</span>
              {t.hero.getInTouch}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="w-full font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] sm:w-auto">
              {t.hero.workingWith}
            </span>
            {t.hero.chips.map((chip) => (
              <span key={chip} className="chip">{chip}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}