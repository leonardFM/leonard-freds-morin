"use client";
import { motion } from "framer-motion";
import { useLocalization } from "@/lib/i18n";

export default function Services() {
  const { t } = useLocalization();

  return (
    <section id="services" className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">{t.services.label}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {t.services.title}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {t.services.items.map((service, i) => (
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