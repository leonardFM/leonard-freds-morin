"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 7, suffix: "+", label: "years in engineering, backend to AI" },
  { value: 3, suffix: "", label: "production platforms — ERA.id, VOI.id, VODIA" },
  { value: 2, suffix: "", label: "database engines in production — PostgreSQL · MongoDB" },
  { value: 1, suffix: "", label: "production Laravel → Rust API migration" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return;
        done.current = true;
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setCount(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Trust() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="section-padding mx-auto max-w-6xl">
        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="px-2 py-8 sm:px-6 lg:px-8"
            >
              <div className="font-mono text-3xl text-[var(--text)] md:text-4xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm leading-snug text-[var(--text-tertiary)]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}