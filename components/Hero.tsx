"use client";
import { motion } from "framer-motion";

const code = `async fn main() -> Result<()> {
    let api = ApiService::builder("voi_api")
        .backend(Laravel)                  // inherited legacy routes
        .database(Postgres::pool()?)       // production data
        .index(Elasticsearch::new("articles"))
        .cache(Redis::default())
        .build()
        .await?;

    api.serve().await
}`;

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="section-padding mx-auto max-w-6xl pb-20 pt-16 md:pt-24">
        <div className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="mb-5 font-mono text-[13px] text-[var(--text-tertiary)]">
              <span className="text-[var(--text-secondary)]">$</span> whoami
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Leonard Freds Morin
            </h1>
            <p className="mt-3 font-mono text-sm text-[var(--accent)] md:text-[15px]">
              Backend Engineer — Rust · Laravel · Elasticsearch · AI
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-[var(--text-secondary)]">
              Backend &amp; fullstack engineer in Jakarta with 7+ years of
              experience. I built and maintain Indonesia&apos;s ERA.id and VOI.id
              news platforms, migrated their production APIs from Laravel to
              Rust, and build AI services — from an automated translation
              microservice to an enterprise document-comparison system for
              Pertamina.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-sm text-[var(--accent)] transition-colors hover:bg-transparent"
              >
                <span className="hidden text-[var(--text-tertiary)] sm:inline">$</span>
                view projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 font-mono text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--text-tertiary)] hover:text-[var(--text)]"
              >
                <span className="hidden text-[var(--text-tertiary)] sm:inline">$</span>
                get in touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                Currently working with:
              </span>
              {["Rust", "Actix Web", "Laravel", "Python", "RabbitMQ"].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
              <span className="font-mono text-xs text-[var(--text-tertiary)]">
                voiapi/src/main.rs
              </span>
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-[var(--text-secondary)]">
              <code>{code}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}