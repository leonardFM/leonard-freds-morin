"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Years Experience", value: 10, suffix: "+" },
  { label: "Enterprise Projects", value: 50, suffix: "+" },
  { label: "Client Satisfaction", value: 100, suffix: "%" },
  { label: "Technologies", value: 15, suffix: "+" },
];

function AnimatedNumber({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2200;
          const steps = 60;
          const increment = to / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= to) {
              setCount(to);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3, rootMargin: "0px" }
    );
    if (ref.current) observer.observe(ref.current);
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
    <section className="py-16 md:py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative group"
      >
        {/* Subtle border glow on hover */}
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-accent/0 via-purple-accent/5 to-blue-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative glass rounded-2xl p-8 md:p-16 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className="text-3xl md:text-5xl font-display text-gradient mb-3 tracking-tight">
                  <AnimatedNumber to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-gray-500/80 tracking-[0.08em] uppercase font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
