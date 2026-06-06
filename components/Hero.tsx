"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const glowVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const floatingParticles = [
    { id: 0, x: 12, y: 18, size: 4, duration: 8, delay: 0, color: "rgba(139,92,246," },
    { id: 1, x: 78, y: 12, size: 3, duration: 10, delay: 1, color: "rgba(59,130,246," },
    { id: 2, x: 82, y: 72, size: 5, duration: 7, delay: 2, color: "rgba(139,92,246," },
    { id: 3, x: 22, y: 82, size: 3, duration: 9, delay: 0.5, color: "rgba(59,130,246," },
    { id: 4, x: 52, y: 8, size: 4, duration: 11, delay: 1.5, color: "rgba(139,92,246," },
    { id: 5, x: 62, y: 88, size: 3, duration: 6, delay: 2.5, color: "rgba(59,130,246," },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900">
      {/* Base ambient glow */}
      <motion.div
        variants={glowVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-accent/8 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-accent/6 blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-purple-accent/4 blur-[180px]" />
      </motion.div>

      {/* Floating orbs */}
      {floatingParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size * 3,
            height: p.size * 3,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `${p.color}0.15)`,
            filter: "blur(8px)",
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-dark-900)_70%)]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-6xl mx-auto section-padding"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-10 inline-flex justify-center">
          <span className="group relative px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase font-medium text-purple-glow/70">
            {/* Glass background */}
            <span className="absolute inset-0 rounded-full glass opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="absolute inset-0 rounded-full border border-purple-accent/15" />
            {/* Subtle glow on hover */}
            <span className="absolute inset-0 rounded-full bg-purple-accent/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
            <span className="relative">Senior Software Engineer — Available for Projects</span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          variants={itemVariants}
          style={{ rotateX, rotateY, perspective: 1000 }}
          className="mb-8"
        >
          <h1 className="text-[clamp(2.5rem,8vw,7rem)] font-display leading-[0.95] tracking-[-0.03em]">
            <span className="block">Building{" "}
              <span className="text-gradient">Scalable</span>
            </span>
            <span className="block">
              <span className="text-gradient">Backend</span> Systems,
            </span>
            <span className="block">
              <span className="text-gradient">AI</span> Solutions,
            </span>
            <span className="block">
              and Modern Digital Platforms
            </span>
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400/80 max-w-2xl mx-auto leading-relaxed mb-12 font-light tracking-wide"
        >
          Senior Software Engineer with 10+ years of experience building APIs,
          media platforms, AI-powered applications, and high-performance systems.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#contact"
            className="group relative px-9 py-4 rounded-full overflow-hidden"
          >
            {/* Gradient background with animated overlay */}
            <span className="absolute inset-0 bg-gradient-to-r from-purple-accent to-blue-accent" />
            <span className="absolute inset-0 bg-gradient-to-r from-purple-subtle to-purple-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="absolute inset-0 rounded-full">
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]" />
            </span>
            {/* Shimmer */}
            <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.15)_50%,transparent_70%)] bg-[length:200%_100%] bg-[position:-200%_0] group-hover:bg-[position:200%_0] transition-[background-position] duration-1000 ease-in-out" />
            <span className="relative z-10 text-white font-medium tracking-wide">
              Schedule Consultation
            </span>
          </a>
          <a
            href="#projects"
            className="group relative px-9 py-4 rounded-full glass overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 text-gray-300 font-medium tracking-wide flex items-center gap-2.5">
              View Projects
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/15">Scroll</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
