"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl mx-auto"
      >
        {/* Outer glow */}
        <div className="absolute -inset-20">
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-purple-accent/10 via-transparent to-blue-accent/10 blur-[100px] opacity-60" />
        </div>

        <div className="relative glass rounded-2xl md:rounded-3xl p-8 md:p-20 overflow-hidden text-center">
          {/* Background orbs */}
          <div className="absolute -top-60 -right-60 w-96 h-96 rounded-full bg-purple-accent/8 blur-[120px]" />
          <div className="absolute -bottom-60 -left-60 w-96 h-96 rounded-full bg-blue-accent/8 blur-[120px]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-6 block font-medium"
            >
              Let&apos;s Work Together
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1] mb-6"
            >
              Ready to Build Something
              <br />
              <span className="text-gradient">Extraordinary?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-gray-400/60 max-w-lg mx-auto mb-12 leading-relaxed text-sm md:text-base"
            >
              I&apos;m currently available for freelance projects, architecture
              consulting, and technical advisory roles. Let&apos;s discuss how I
              can help your team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="mailto:hello@leonardmorin.com"
                className="group relative px-9 py-4 rounded-full overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-accent to-blue-accent" />
                <span className="absolute inset-0 bg-gradient-to-r from-purple-subtle to-purple-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute inset-0 rounded-full">
                  <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]" />
                </span>
                <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.12)_50%,transparent_70%)] bg-[length:200%_100%] bg-[position:-200%_0] group-hover:bg-[position:200%_0] transition-[background-position] duration-1000 ease-in-out" />
                <span className="relative z-10 text-white font-medium tracking-wide">
                  Start a Conversation
                </span>
              </a>
              <a
                href="#"
                className="group relative px-9 py-4 rounded-full glass overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 text-gray-300 font-medium tracking-wide flex items-center gap-2.5">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
