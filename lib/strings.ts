export const en = {
  nav: {
    expertise: "Expertise",
    projects: "Projects",
    experience: "Experience",
    services: "Services",
    contact: "Contact",
  },
  hero: {
    whoami: "whoami",
    title: "Backend Engineer — Rust · Laravel · Elasticsearch · AI",
    bio: "Backend & fullstack engineer in Jakarta with 7+ years of experience. I built and maintain Indonesia's ERA.id and VOI.id news platforms, migrated their production APIs from Laravel to Rust, and build AI services — from an automated translation microservice to an enterprise document-comparison system for Pertamina.",
    viewProjects: "view projects",
    getInTouch: "get in touch",
    workingWith: "Currently working with:",
    chips: ["Rust", "Actix Web", "Laravel", "Python", "RabbitMQ"],
  },
  trust: {
    stats: [
      { value: 7, suffix: "+", label: "years in engineering, backend to AI" },
      { value: 3, suffix: "", label: "production platforms — ERA.id, VOI.id, VODIA" },
      { value: 2, suffix: "", label: "database engines in production — PostgreSQL · MongoDB" },
      { value: 1, suffix: "", label: "production Laravel → Rust API migration" },
    ],
  },
  expertise: {
    label: "0x01 // expertise",
    title: "What I work with",
    areas: [
      {
        tag: "backend",
        title: "Backend Engineering",
        text: "Design and maintain APIs and services that serve news platforms at scale. Knows the codebase from PHP monolith to modular Rust services.",
        items: ["Rust", "Actix Web", "Laravel", "PHP", "Node.js", "REST API"],
      },
      {
        tag: "data",
        title: "Search & Data",
        text: "Indexing strategies, query optimization, and caching across relational and document databases in production.",
        items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"],
      },
      {
        tag: "ai",
        title: "AI & Messaging",
        text: "AI-powered services wired into real products — automated translation and document comparison — backed by async message pipelines.",
        items: ["Python", "RabbitMQ", "Ollama", "AI Integration", "Microservices"],
      },
      {
        tag: "web",
        title: "Web & Platform",
        text: "Fullstack delivery: multilingual CMS architectures, Next.js frontends, and the technical SEO that makes content actually findable.",
        items: ["Next.js", "Multilingual CMS", "Technical SEO", "Caching"],
      },
    ],
  },
  projects: {
    label: "0x02 // projects",
    title: "Selected work",
    internal: "internal project",
    items: [
      {
        tag: "lms",
        company: "Lexicon English Academy · Independent",
        name: "El's Corner — Learning Platform",
        description:
          "Full-stack LMS and real-time online learning platform for an English academy — courses, student management, scheduling, assignments, and live interactive classes with audio/video.",
        stack: ["Next.js 16", "React 19", "PostgreSQL 17", "LiveKit", "JWT", "Server Actions"],
        highlights: [
          "role-based auth for Admin & Student with JWT, HTTP-only cookies, jose, bcrypt",
          "real-time classroom interactions via LiveKit Data Channels — low-latency app-level events without HTTP request/response",
          "LMS business logic separated from the real-time layer (LiveKit/WebRTC)",
          "PostgreSQL 17 schema + bilingual JSON content + parameterized queries against SQL injection",
        ],
        diagram: [
          { label: "Next.js app", sub: "LMS · portals" },
          { label: "Server Actions", sub: "DB mutations" },
          { label: "PostgreSQL 17", sub: "domain data" },
          { label: "LiveKit", sub: "real-time class" },
        ],
        screenshots: [
          { src: "/img/les online (1).png", label: "online class" },
          { src: "/img/les online (2).png", label: "classroom" },
        ],
        feature: true,
      },
      {
        tag: "migration",
        company: "VOI & VODIA apps",
        name: "Laravel → Rust API Migration",
        description:
          "Migrated production API services from a monolithic Laravel (PHP) service into lightweight, modular Rust services while keeping the platforms live.",
        stack: ["Rust", "Actix Web", "PostgreSQL", "MongoDB"],
        highlights: [
          "redesigned monolith into modular Actix-Web services",
          "optimized query paths across PostgreSQL and MongoDB",
          "kept API and backward compatibility throughout",
        ],
        diagram: [
          { label: "Laravel monolith", sub: "existing PHP service" },
          { label: "Rust / Actix API", sub: "modular services" },
          { label: "PostgreSQL", sub: "VOI · relational" },
          { label: "MongoDB", sub: "VODIA · document" },
        ],
      },
      {
        tag: "ai",
        company: "Translate VOI.ID",
        name: "AI Translation Microservice",
        description:
          "AI-powered translation service that fully automates news content translation for a major Indonesian news platform.",
        stack: ["Python", "RabbitMQ", "AI Integration"],
        highlights: [
          "async pipeline: enqueue → AI processing → translate → publish to CMS",
          "fault-tolerant retries and structured logging",
          "removed dependency on manual translation workflows",
        ],
        diagram: [
          { label: "CMS", sub: "content enqueue" },
          { label: "RabbitMQ", sub: "async queue" },
          { label: "AI Engine", sub: "translation" },
          { label: "CMS", sub: "result published" },
        ],
        screenshots: [
          { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
        ],
      },
      {
        tag: "ai",
        company: "PT Pertamina (Persero)",
        name: "AI Document Comparison System",
        description:
          "Enterprise document comparison platform: core Laravel backend with a dedicated Node.js AI processing service and local LLM inference.",
        stack: ["Laravel", "Node.js", "Ollama"],
        highlights: [
          "separated core backend from AI processing layer",
          "Ollama local inference for document analysis",
          "end-to-end flow from document input to result delivery",
        ],
        diagram: [
          { label: "Laravel core", sub: "backend service" },
          { label: "Node.js AI svc", sub: "processing layer" },
          { label: "Ollama LLM", sub: "local inference" },
          { label: "Comparison", sub: "result delivery" },
        ],
        screenshots: [
          { src: "/img/design system pertamina.png", label: "design system" },
          { src: "/img/pertamina1.jpg", label: "document comparison" },
          { src: "/img/pertamina2.jpg", label: "comparison analysis" },
          { src: "/img/pertamina3.jpg", label: "comparison result", tall: true },
        ],
      },
      {
        tag: "platform",
        company: "ERA.id, VOI.id & VODIA.id",
        name: "News Platform Fullstack",
        description:
          "Development and maintenance of a large-scale multilingual news platform across frontend and backend.",
        stack: ["Laravel", "Next.js", "Elasticsearch", "Redis"],
        highlights: [
          "multilingual architecture with API-callback translation",
          "Elasticsearch indexing and search optimization",
          "technical SEO for content discoverability",
        ],
        diagram: [
          { label: "Web / App", sub: "Laravel · Next.js" },
          { label: "API layer", sub: "REST" },
          { label: "Elasticsearch", sub: "search & index" },
          { label: "Redis", sub: "cache" },
        ],
        screenshots: [
          { src: "/img/era.id.png", label: "era.id" },
          { src: "/img/voi.id.png", label: "voi.id" },
          { src: "/img/vodia.png", label: "vodia.id" },
          { src: "/img/vodia 2.png", label: "vodia.id — article" },
        ],
        links: [
          { label: "era.id", href: "https://era.id" },
          { label: "voi.id", href: "https://voi.id" },
        ],
      },
    ],
  },
  experience: {
    label: "0x03 // history",
    title: "Experience",
    companies: [
      {
        name: "PT VOI Media Informasi",
        initial: "VOI",
        meta: "Jakarta · Contract · Fullstack, Backend & AI",
        period: "Nov 2020 — Sep 2026",
        emphasis: true,
        roles: [
          {
            period: "Nov 2020 — Sep 2026",
            role: "Fullstack Web Developer — ERA.id & VOI.id",
            description:
              "Full-stack development and maintenance of a large-scale news platform: multilingual architecture with third-party translation callbacks, technical SEO, and stability/performance work across production.",
            tags: ["Full Stack", "Multilingual", "Technical SEO", "Laravel", "PostgreSQL"],
            images: [
              { src: "/img/era.id.png", label: "era.id" },
              { src: "/img/voi.id.png", label: "voi.id" },
            ],
          },
          {
            period: "Aug 2025 — Aug 2026",
            role: "Rust API Developer — VOI & VODIA apps",
            description:
              "Designed and migrated production API services from a monolithic Laravel service to modular Rust / Actix-Web services. Optimized database access across PostgreSQL and MongoDB, and kept full backward compatibility through the migration.",
            tags: ["Rust", "Actix Web", "API Migration", "PostgreSQL", "MongoDB", "Performance"],
          },
          {
            period: "Jul 2025 — Aug 2026",
            role: "Laravel API Developer — VOI & VODIA apps",
            description:
              "Maintained Laravel API services for two production platforms with different data models — PostgreSQL (VOI) and MongoDB (VODIA) — optimizing queries, indexing, and caching to keep response times low.",
            tags: ["Laravel", "Redis", "PostgreSQL", "MongoDB", "Query Optimization"],
          },
          {
            period: "Aug 2025 — Dec 2025",
            role: "AI Translation Service Developer — Translate VOI.ID",
            description:
              "Designed and built an AI-powered translation microservice that automates news translation end-to-end: content enqueue → AI processing → translation → publish back to the CMS, using Python and RabbitMQ.",
            tags: ["Python", "RabbitMQ", "AI Integration", "Microservices", "Message Queuing"],
            images: [
              { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
            ],
          },
          {
            period: "Jul 2024 — Apr 2025",
            role: "Frontend Developer Lead — VODIA.id",
            description:
              "Led frontend development of VODIA.id end to end — technical planning, standards, code quality, and architecture — while mentoring the frontend team.",
            tags: ["Next.js", "Frontend Architecture", "Technical Planning", "Mentorship"],
            images: [
              { src: "/img/vodia.png", label: "vodia.id" },
              { src: "/img/vodia 2.png", label: "vodia.id — article" },
            ],
          },
        ],
      },
      {
        name: "PT Pertamina (Persero)",
        initial: "P",
        meta: "Remote · Freelance · AI Systems",
        period: "Jul 2025 — Okt 2025",
        roles: [
          {
            period: "Jul 2025 — Okt 2025",
            role: "AI System Developer",
            description:
              "Developed an enterprise AI document comparison system. Core backend in Laravel with a dedicated Node.js service for AI processing, and Ollama as local inference — from document input to comparison analysis and result delivery.",
            tags: ["Laravel", "Node.js", "Ollama", "AI Integration", "System Architecture"],
            images: [
              { src: "/img/design system pertamina.png", label: "Pertamina — design system" },
              { src: "/img/pertamina1.jpg", label: "document comparison" },
              { src: "/img/pertamina2.jpg", label: "comparison analysis" },
              { src: "/img/pertamina3.jpg", label: "comparison result", tall: true },
            ],
          },
        ],
      },
      {
        name: "Oversix Digital",
        initial: "O",
        meta: "Jakarta · Remote · Freelance",
        period: "Mei 2024 — Jul 2024",
        roles: [
          {
            period: "Mei 2024 — Jul 2024",
            role: "Web Developer — Company Profile & CMS",
            description:
              "Built a custom company profile site with a CMS for dynamic content — pages, articles, banners, media — including role-based access control and SEO fundamentals.",
            tags: ["CMS", "RBAC", "PHP", "SEO", "Deployment"],
            images: [{ src: "/img/oversix.png", label: "oversix.com" }],
          },
        ],
      },
      {
        name: "PT Sinergi Informatika Semen Indonesia (SISI)",
        initial: "SI",
        meta: "Jakarta · Freelance · Backend",
        period: "Agu 2019 — Feb 2020",
        roles: [
          {
            period: "Agu 2019 — Feb 2020",
            role: "Junior Backend Developer",
            description:
              "Supported backend development for the Citisy and Epoool applications — features, bug fixes, and testing in collaboration with frontend and QA teams.",
            tags: ["Backend", "PHP", "REST API", "Testing"],
          },
        ],
      },
    ],
  },
  techstack: {
    label: "0x04 // stack",
    title: "Technology",
    groups: [
      { category: "languages", items: ["Rust", "PHP", "TypeScript", "Python", "JavaScript"] },
      { category: "backend & web", items: ["Actix Web", "Laravel", "Node.js", "Next.js", "REST API"] },
      { category: "data", items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"] },
      { category: "ai & infra", items: ["Ollama", "RabbitMQ", "Docker", "Linux", "CI/CD"] },
    ],
  },
  services: {
    label: "0x05 // services",
    title: "What I can do for you",
    items: [
      {
        index: "01",
        title: "Backend & API Development",
        description:
          "REST APIs, service layers, and background jobs in Laravel, Rust, or Node.js — data modeling, caching, and clean architecture.",
      },
      {
        index: "02",
        title: "Laravel → Rust Migration",
        description:
          "Incremental, backwards-compatible migration of production PHP services to modular Rust / Actix-Web without downtime.",
      },
      {
        index: "03",
        title: "AI Integration",
        description:
          "AI-powered features wired into real products — automated translation, document comparison, local LLM inference with Ollama.",
      },
      {
        index: "04",
        title: "Async & Message-Driven Systems",
        description:
          "Reliable async processing with RabbitMQ: worker services, retry strategies, structured logging, and fault tolerance.",
      },
      {
        index: "05",
        title: "Search & Performance Optimization",
        description:
          "Elasticsearch indexing and query tuning, database optimization, and caching strategies measured before and after.",
      },
      {
        index: "06",
        title: "System Architecture Review",
        description:
          "A structured look at your backend — bottlenecks, data flow, and failure points — with prioritized recommendations.",
      },
    ],
  },
  contact: {
    label: "0x07 // contact",
    title: "Let's talk about your backend",
    body: "Currently available for freelance projects, architecture reviews, and technical advisory. I usually reply within a day.",
    emailLabel: "$ email me",
  },
  footer: {
    copyright: "© 2026 Leonard Freds Morin",
    credits: "Written in Rust, shipped with care.",
  },
};

export const id: typeof en = {
  nav: {
    expertise: "Keahlian",
    projects: "Proyek",
    experience: "Pengalaman",
    services: "Layanan",
    contact: "Kontak",
  },
  hero: {
    whoami: "whoami",
    title: "Backend Engineer — Rust · Laravel · Elasticsearch · AI",
    bio: "Backend & fullstack engineer di Jakarta dengan pengalaman 7+ tahun. Saya membangun dan memelihara platform berita ERA.id dan VOI.id Indonesia, memigrasikan API produksinya dari Laravel ke Rust, dan membangun layanan AI — dari mikroservis terjemahan otomatis hingga sistem perbandingan dokumen enterprise untuk Pertamina.",
    viewProjects: "lihat proyek",
    getInTouch: "hubungi saya",
    workingWith: "Saat ini mengerjakan:",
    chips: ["Rust", "Actix Web", "Laravel", "Python", "RabbitMQ"],
  },
  trust: {
    stats: [
      { value: 7, suffix: "+", label: "tahun di engineering, backend hingga AI" },
      { value: 3, suffix: "", label: "platform produksi — ERA.id, VOI.id, VODIA" },
      { value: 2, suffix: "", label: "mesin database di produksi — PostgreSQL · MongoDB" },
      { value: 1, suffix: "", label: "migrasi API Laravel → Rust di produksi" },
    ],
  },
  expertise: {
    label: "0x01 // keahlian",
    title: "Yang saya kerjakan",
    areas: [
      {
        tag: "backend",
        title: "Backend Engineering",
        text: "Merancang dan memelihara API serta service untuk platform berita berskala besar. Menguasai codebase dari monolit PHP hingga service Rust yang modular.",
        items: ["Rust", "Actix Web", "Laravel", "PHP", "Node.js", "REST API"],
      },
      {
        tag: "data",
        title: "Search & Data",
        text: "Strategi indexing, optimasi query, dan caching di database relasional serta dokumen yang berjalan di produksi.",
        items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"],
      },
      {
        tag: "ai",
        title: "AI & Messaging",
        text: "Service bertenaga AI yang tertanam di produk nyata — terjemahan otomatis dan perbandingan dokumen — didukung pipeline pesan asinkron.",
        items: ["Python", "RabbitMQ", "Ollama", "AI Integration", "Microservices"],
      },
      {
        tag: "web",
        title: "Web & Platform",
        text: "Pengiriman fullstack: arsitektur CMS multibahasa, frontend Next.js, dan SEO teknis agar konten benar-benar mudah ditemukan.",
        items: ["Next.js", "Multilingual CMS", "Technical SEO", "Caching"],
      },
    ],
  },
  projects: {
    label: "0x02 // proyek",
    title: "Proyek terpilih",
    internal: "proyek internal",
    items: [
      {
        tag: "lms",
        company: "Lexicon English Academy · Independen",
        name: "El's Corner — Platform Pembelajaran",
        description:
          "LMS full-stack dan platform belajar online real-time untuk akademi bahasa Inggris — kursus, manajemen siswa, penjadwalan, tugas, dan kelas interaktif langsung dengan audio/video.",
        stack: ["Next.js 16", "React 19", "PostgreSQL 17", "LiveKit", "JWT", "Server Actions"],
        highlights: [
          "autentikasi berbasis peran untuk Admin & Siswa dengan JWT, cookie HTTP-only, jose, bcrypt",
          "interaksi kelas real-time via LiveKit Data Channels — event level-aplikasi latensi rendah tanpa HTTP request/response",
          "logika bisnis LMS dipisahkan dari lapisan real-time (LiveKit/WebRTC)",
          "skema PostgreSQL 17 + konten JSON bilingual + query terparameterisasi untuk proteksi SQL injection",
        ],
        diagram: [
          { label: "Aplikasi Next.js", sub: "LMS · portal" },
          { label: "Server Actions", sub: "mutasi data" },
          { label: "PostgreSQL 17", sub: "data domain" },
          { label: "LiveKit", sub: "kelas real-time" },
        ],
        screenshots: [
          { src: "/img/les online (1).png", label: "kelas online" },
          { src: "/img/les online (2).png", label: "ruang kelas" },
        ],
        feature: true,
      },
      {
        tag: "migration",
        company: "VOI & VODIA apps",
        name: "Migrasi API Laravel → Rust",
        description:
          "Memindahkan service API produksi dari monolit Laravel (PHP) menjadi service Rust modular yang ringan tanpa menghentikan layanan yang berjalan.",
        stack: ["Rust", "Actix Web", "PostgreSQL", "MongoDB"],
        highlights: [
          "mendesain ulang monolit menjadi service Actix-Web modular",
          "mengoptimalkan jalur query di PostgreSQL dan MongoDB",
          "menjaga kompatibilitas API dan backward compatible sepanjang migrasi",
        ],
        diagram: [
          { label: "Monolit Laravel", sub: "service PHP lama" },
          { label: "API Rust / Actix", sub: "service modular" },
          { label: "PostgreSQL", sub: "VOI · relasional" },
          { label: "MongoDB", sub: "VODIA · dokumen" },
        ],
      },
      {
        tag: "ai",
        company: "Translate VOI.ID",
        name: "Mikroservis Terjemahan AI",
        description:
          "Service terjemahan bertenaga AI yang sepenuhnya mengotomatiskan terjemahan konten berita untuk platform berita berskala besar di Indonesia.",
        stack: ["Python", "RabbitMQ", "AI Integration"],
        highlights: [
          "pipeline asinkron: enqueue → pemrosesan AI → terjemahan → publish ke CMS",
          "retry fault-tolerant dan structured logging",
          "menghilangkan ketergantungan pada proses terjemahan manual",
        ],
        diagram: [
          { label: "CMS", sub: "enqueue konten" },
          { label: "RabbitMQ", sub: "antrean asinkron" },
          { label: "Mesin AI", sub: "terjemahan" },
          { label: "CMS", sub: "hasil dipublish" },
        ],
        screenshots: [
          { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
        ],
      },
      {
        tag: "ai",
        company: "PT Pertamina (Persero)",
        name: "Sistem Perbandingan Dokumen AI",
        description:
          "Platform perbandingan dokumen enterprise: backend inti Laravel dengan service pemrosesan AI khusus Node.js dan inference LLM lokal.",
        stack: ["Laravel", "Node.js", "Ollama"],
        highlights: [
          "memisahkan backend inti dari lapisan pemrosesan AI",
          "inference lokal Ollama untuk analisis dokumen",
          "alur end-to-end dari input dokumen hingga pengiriman hasil",
        ],
        diagram: [
          { label: "Inti Laravel", sub: "service backend" },
          { label: "Svc AI Node.js", sub: "lapisan pemrosesan" },
          { label: "LLM Ollama", sub: "inference lokal" },
          { label: "Perbandingan", sub: "kirim hasil" },
        ],
        screenshots: [
          { src: "/img/design system pertamina.png", label: "sistem desain" },
          { src: "/img/pertamina1.jpg", label: "perbandingan dokumen" },
          { src: "/img/pertamina2.jpg", label: "analisis perbandingan" },
          { src: "/img/pertamina3.jpg", label: "hasil perbandingan", tall: true },
        ],
      },
      {
        tag: "platform",
        company: "ERA.id, VOI.id & VODIA.id",
        name: "Platform Berita Fullstack",
        description:
          "Pengembangan dan pemeliharaan platform berita multibahasa berskala besar di sisi frontend dan backend.",
        stack: ["Laravel", "Next.js", "Elasticsearch", "Redis"],
        highlights: [
          "arsitektur multibahasa dengan terjemahan API-callback",
          "indexing Elasticsearch dan optimasi pencarian",
          "SEO teknis agar konten mudah ditemukan",
        ],
        diagram: [
          { label: "Web / Aplikasi", sub: "Laravel · Next.js" },
          { label: "Lapisan API", sub: "REST" },
          { label: "Elasticsearch", sub: "cari & index" },
          { label: "Redis", sub: "cache" },
        ],
        screenshots: [
          { src: "/img/era.id.png", label: "era.id" },
          { src: "/img/voi.id.png", label: "voi.id" },
          { src: "/img/vodia.png", label: "vodia.id" },
          { src: "/img/vodia 2.png", label: "vodia.id — artikel" },
        ],
        links: [
          { label: "era.id", href: "https://era.id" },
          { label: "voi.id", href: "https://voi.id" },
        ],
      },
    ],
  },
  experience: {
    label: "0x03 // riwayat",
    title: "Pengalaman",
    companies: [
      {
        name: "PT VOI Media Informasi",
        initial: "VOI",
        meta: "Jakarta · Kontrak · Fullstack, Backend & AI",
        period: "Nov 2020 — Sep 2026",
        emphasis: true,
        roles: [
          {
            period: "Nov 2020 — Sep 2026",
            role: "Fullstack Web Developer — ERA.id & VOI.id",
            description:
              "Pengembangan dan pemeliharaan full-stack platform berita berskala besar: arsitektur multibahasa dengan callback terjemahan pihak ketiga, SEO teknis, dan kerja stabilitas/performa di seluruh produksi.",
            tags: ["Full Stack", "Multilingual", "Technical SEO", "Laravel", "PostgreSQL"],
            images: [
              { src: "/img/era.id.png", label: "era.id" },
              { src: "/img/voi.id.png", label: "voi.id" },
            ],
          },
          {
            period: "Agu 2025 — Agu 2026",
            role: "Rust API Developer — VOI & VODIA apps",
            description:
              "Merancang dan memigrasikan service API produksi dari monolit Laravel menjadi service Rust / Actix-Web yang modular. Mengoptimalkan akses database di PostgreSQL dan MongoDB, serta menjaga kompatibilitas penuh sepanjang migrasi.",
            tags: ["Rust", "Actix Web", "API Migration", "PostgreSQL", "MongoDB", "Performance"],
          },
          {
            period: "Jul 2025 — Agu 2026",
            role: "Laravel API Developer — VOI & VODIA apps",
            description:
              "Memelihara service API Laravel untuk dua platform produksi dengan model data berbeda — PostgreSQL (VOI) dan MongoDB (VODIA) — dengan optimasi query, indexing, dan caching untuk menjaga respons tetap cepat.",
            tags: ["Laravel", "Redis", "PostgreSQL", "MongoDB", "Query Optimization"],
          },
          {
            period: "Agu 2025 — Des 2025",
            role: "AI Translation Service Developer — Translate VOI.ID",
            description:
              "Merancang dan membangun mikroservis terjemahan bertenaga AI yang mengotomatiskan terjemahan berita secara end-to-end: enqueue konten → pemrosesan AI → terjemahan → publish kembali ke CMS, menggunakan Python dan RabbitMQ.",
            tags: ["Python", "RabbitMQ", "AI Integration", "Microservices", "Message Queuing"],
            images: [
              { src: "/img/design system voi.id translate service.png", label: "Translate VOI.ID — design system" },
            ],
          },
          {
            period: "Jul 2024 — Apr 2025",
            role: "Frontend Developer Lead — VODIA.id",
            description:
              "Memimpin pengembangan frontend VODIA.id secara end-to-end — perencanaan teknis, standar, kualitas kode, dan arsitektur — sambil membimbing tim frontend.",
            tags: ["Next.js", "Frontend Architecture", "Technical Planning", "Mentorship"],
            images: [
              { src: "/img/vodia.png", label: "vodia.id" },
              { src: "/img/vodia 2.png", label: "vodia.id — artikel" },
            ],
          },
        ],
      },
      {
        name: "PT Pertamina (Persero)",
        initial: "P",
        meta: "Remote · Freelance · Sistem AI",
        period: "Jul 2025 — Okt 2025",
        roles: [
          {
            period: "Jul 2025 — Okt 2025",
            role: "AI System Developer",
            description:
              "Mengembangkan sistem perbandingan dokumen AI untuk enterprise. Backend inti di Laravel dengan service Node.js khusus untuk pemrosesan AI, dan Ollama sebagai inference lokal — dari input dokumen hingga analisis perbandingan dan pengiriman hasil.",
            tags: ["Laravel", "Node.js", "Ollama", "AI Integration", "System Architecture"],
            images: [
              { src: "/img/design system pertamina.png", label: "Pertamina — sistem desain" },
              { src: "/img/pertamina1.jpg", label: "perbandingan dokumen" },
              { src: "/img/pertamina2.jpg", label: "analisis perbandingan" },
              { src: "/img/pertamina3.jpg", label: "hasil perbandingan", tall: true },
            ],
          },
        ],
      },
      {
        name: "Oversix Digital",
        initial: "O",
        meta: "Jakarta · Remote · Freelance",
        period: "Mei 2024 — Jul 2024",
        roles: [
          {
            period: "Mei 2024 — Jul 2024",
            role: "Web Developer — Company Profile & CMS",
            description:
              "Membangun situs company profile custom dengan CMS untuk konten dinamis — halaman, artikel, banner, media — termasuk kontrol akses berbasis peran dan dasar-dasar SEO.",
            tags: ["CMS", "RBAC", "PHP", "SEO", "Deployment"],
            images: [{ src: "/img/oversix.png", label: "oversix.com" }],
          },
        ],
      },
      {
        name: "PT Sinergi Informatika Semen Indonesia (SISI)",
        initial: "SI",
        meta: "Jakarta · Freelance · Backend",
        period: "Agu 2019 — Feb 2020",
        roles: [
          {
            period: "Agu 2019 — Feb 2020",
            role: "Junior Backend Developer",
            description:
              "Mendukung pengembangan backend untuk aplikasi Citisy dan Epoool — fitur, perbaikan bug, dan testing bekerja sama dengan tim frontend dan QA.",
            tags: ["Backend", "PHP", "REST API", "Testing"],
          },
        ],
      },
    ],
  },
  techstack: {
    label: "0x04 // stack",
    title: "Teknologi",
    groups: [
      { category: "bahasa", items: ["Rust", "PHP", "TypeScript", "Python", "JavaScript"] },
      { category: "backend & web", items: ["Actix Web", "Laravel", "Node.js", "Next.js", "REST API"] },
      { category: "data", items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis"] },
      { category: "ai & infrastruktur", items: ["Ollama", "RabbitMQ", "Docker", "Linux", "CI/CD"] },
    ],
  },
  services: {
    label: "0x05 // layanan",
    title: "Yang bisa saya kerjakan untuk Anda",
    items: [
      {
        index: "01",
        title: "Pengembangan Backend & API",
        description:
          "REST API, service layer, dan background job di Laravel, Rust, atau Node.js — data modeling, caching, dan arsitektur yang bersih.",
      },
      {
        index: "02",
        title: "Migrasi Laravel → Rust",
        description:
          "Migrasi inkremental service PHP produksi ke Rust / Actix-Web yang modular dan backward-compatible tanpa downtime.",
      },
      {
        index: "03",
        title: "Integrasi AI",
        description:
          "Fitur bertenaga AI yang tertanam di produk nyata — terjemahan otomatis, perbandingan dokumen, inference LLM lokal dengan Ollama.",
      },
      {
        index: "04",
        title: "Sistem Async & Message-Driven",
        description:
          "Pemrosesan asinkron yang andal dengan RabbitMQ: worker service, strategi retry, structured logging, dan fault tolerance.",
      },
      {
        index: "05",
        title: "Optimasi Pencarian & Performa",
        description:
          "Indexing Elasticsearch dan tuning query, optimasi database, dan strategi caching yang diukur sebelum dan sesudah.",
      },
      {
        index: "06",
        title: "Review Arsitektur Sistem",
        description:
          "Tinjauan terstruktur pada backend Anda — bottleneck, alur data, dan titik kegagalan — dengan rekomendasi prioritas.",
      },
    ],
  },
  contact: {
    label: "0x07 // kontak",
    title: "Mari bahas backend Anda",
    body: "Saat ini tersedia untuk proyek freelance, review arsitektur, dan konsultasi teknis. Saya biasanya membalas dalam satu hari.",
    emailLabel: "$ kirim email",
  },
  footer: {
    copyright: "© 2026 Leonard Freds Morin",
    credits: "Ditulis dengan Rust, dikirim dengan sepenuh hati.",
  },
};

export type Dict = typeof en;