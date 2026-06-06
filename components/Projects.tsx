"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Document Similarity Platform",
    description:
      "RAG-based document similarity engine using ChromaDB, OpenAI embeddings, and Rust for high-performance vector search at scale.",
    tags: ["Rust", "ChromaDB", "RAG", "Vector Search"],
    gradient: "from-purple-accent/10 via-purple-accent/5 to-transparent",
  },
  {
    title: "Multi-language Publisher Platform",
    description:
      "Enterprise publishing system supporting multi-language content distribution with real-time sync and automated workflows.",
    tags: ["Laravel", "Node.js", "PostgreSQL", "Redis"],
    gradient: "from-blue-accent/10 via-blue-accent/5 to-transparent",
  },
  {
    title: "Netflix-style Streaming API",
    description:
      "High-throughput media streaming API serving millions of users with adaptive bitrate, DRM, and real-time analytics.",
    tags: ["Actix-Web", "Elasticsearch", "MongoDB", "Microservices"],
    gradient: "from-purple-accent/10 via-blue-accent/5 to-transparent",
  },
  {
    title: "Search Platform with Elasticsearch",
    description:
      "Distributed search platform handling billions of documents with faceted search, fuzzy matching, and real-time indexing.",
    tags: ["Elasticsearch", "Node.js", "Redis", "System Design"],
    gradient: "from-blue-accent/10 via-purple-accent/5 to-transparent",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-purple-glow/50 mb-5 block font-medium">
          Selected Work
        </span>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display tracking-[-0.02em] leading-[1.1]">
          Featured <span className="text-gradient">Projects</span>
        </h2>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto"
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            variants={cardVariants}
            className="group relative cursor-pointer"
          >
            {/* Background glow on hover */}
            <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative glass rounded-xl p-7 md:p-8 overflow-hidden glass-hover">
              {/* Hover gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Decorative dots */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-purple-accent/40" />
                  <span className="w-2 h-2 rounded-full bg-blue-accent/40" />
                  <span className="w-2 h-2 rounded-full bg-purple-accent/40" />
                </div>

                <h3 className="text-xl md:text-2xl font-semibold mb-3 tracking-tight group-hover:text-white transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400/70 leading-relaxed mb-7 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-[12px] rounded-lg bg-dark-650/50 text-gray-500/80 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="absolute bottom-7 right-7 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                <svg className="w-5 h-5 text-purple-glow/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
