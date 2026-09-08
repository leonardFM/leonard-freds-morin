"use client";
import { motion } from "framer-motion";
import { useLocalization } from "@/lib/i18n";

export default function Expertise() {
  const { t } = useLocalization();

  return (
    <section id="expertise" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">{t.expertise.label}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {t.expertise.title}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {t.expertise.areas.map((area, i) => (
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