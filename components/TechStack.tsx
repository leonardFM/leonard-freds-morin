"use client";
import { motion } from "framer-motion";
import { useLocalization } from "@/lib/i18n";

export default function TechStack() {
  const { t } = useLocalization();

  return (
    <section id="techstack" className="scroll-mt-20">
      <div className="section-padding mx-auto max-w-6xl py-20 md:py-28">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[13px] text-[var(--accent)]">{t.techstack.label}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {t.techstack.title}
          </h2>
        </div>

        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {t.techstack.groups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
            >
              <h3 className="mb-4 font-mono text-[13px] text-[var(--text-secondary)]">
                <span className="text-[var(--text-tertiary)]">$</span> {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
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