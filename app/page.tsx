"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/app/site.config";
import {
  featuredGames,
  gameGenreLabels,
  gameStatusLabels,
} from "@/app/games/gamesData";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease, delay: i * 0.07 },
  }),
};

const projects = [
  {
    title: "Bootarena",
    description: "Launch platform and marketplace for high-signal tools.",
    link: "https://bootarena.com",
    year: "2025",
  },
  {
    title: "Plug AI",
    description: "Content operating system for X and LinkedIn growth.",
    link: "https://tryplug.com",
    year: "2024",
  },
  {
    title: "Moathire",
    description: "Recruitment engine for AI-native engineering talent.",
    link: "https://moathire.com",
    year: "2024",
  },
  {
    title: "Proshorts",
    description: "Viral short-form video automation and scheduling.",
    link: "https://proshorts.ai",
    year: "2024",
  },
  {
    title: "Humax",
    description: "The performance OS for human growth and potential.",
    link: "#",
    year: "2024",
  },
];

const achievements = [
  {
    title: "1st Place — Global Hackathon",
    metric: "Competition",
    description: "Beat several thousand teams building an AI system from scratch in 48 hours. Shipped a working product two weeks later.",
  },
  {
    title: "Scaled to Millions of Users",
    metric: "Scale",
    description: "Architected consumer platforms across dozens of countries. Handled peak traffic with sub-second latency and zero-downtime deploys.",
  },
  {
    title: "Built and Shipped Multiple Products Solo",
    metric: "Founder",
    description: "Designed, built, launched, and monetized each product alone — frontend, backend, infrastructure, and growth. No team, no handoffs.",
  },
  {
    title: "Systems Programming at the Kernel Level",
    metric: "Deep Tech",
    description: "Wrote custom runtimes, SIMD kernels, and eBPF-based observability tooling. Worked at the level of cache lines, branch predictors, and CPU instructions.",
  },
  {
    title: "Built Custom Database Engines From Scratch",
    metric: "Storage",
    description: "Designed storage engines with write-ahead logs, LSM trees, bloom filters, and cost-based query planners. Replaced a general-purpose database with a purpose-built engine for a 40× latency improvement on the target workload.",
  },
  {
    title: "Implemented Distributed Consensus Protocols",
    metric: "Infrastructure",
    description: "Built Raft from the whitepaper — leader election, log replication, snapshot installs, and membership changes. Stress-tested with failure injection to catch split-brain and log divergence edge cases.",
  },
  {
    title: "Production AI Agent Infrastructure",
    metric: "AI Systems",
    description: "Designed multi-agent architectures with persistent memory, tool-use, and retrieval pipelines. Served LLMs at scale with streaming, batching, and prompt caching that reduced inference costs significantly.",
  },
  {
    title: "Performance Optimization Across the Stack",
    metric: "Optimization",
    description: "Fixed latency bottlenecks at CPU cache, memory allocator, I/O scheduler, and GC levels. Shipped measurable performance improvements backed by flame graphs and benchmarks.",
  },
  {
    title: "Polyglot Across Languages and Paradigms",
    metric: "Versatility",
    description: "Comfortable in systems languages for hot paths and high-level languages for velocity. Picks up new languages and ships working software within days.",
  },
  {
    title: "Revenue-Generating From Launch Day",
    metric: "Bootstrapped",
    description: "Every product had payments wired in before the first user. No fundraising. Sustainable, compounding revenue alongside continuous product iteration.",
  },
  {
    title: "Active Open Source Contributor",
    metric: "OSS",
    description: "Created and maintained tools with active production users across startups and enterprises. Triages issues, reviews PRs, and cuts regular releases.",
  },
  {
    title: "Published Technical Writing",
    metric: "Writing",
    description: "Wrote deep-dive engineering articles on systems internals, databases, and AI infrastructure. Reached a wide audience and became reference material for other engineers.",
  },
  {
    title: "Mentored Engineers to Senior and Staff Roles",
    metric: "Leadership",
    description: "Built engineering cultures around design reviews, blameless postmortems, and shipping velocity. Wrote the docs and runbooks that persisted long after the work was done.",
  },
  {
    title: "Found and Disclosed Security Vulnerabilities",
    metric: "Security",
    description: "Identified and responsibly disclosed bugs in open-source software and production services. Coordinated patches with maintainers following responsible disclosure timelines.",
  },
  {
    title: "Conference Speaker and Community Contributor",
    metric: "Speaking",
    description: "Delivered talks on systems performance, AI infrastructure, and solo engineering. Known for dense, immediately actionable content.",
  },
  {
    title: "Contributed Code to Major Frameworks",
    metric: "Upstream",
    description: "Landed patches in widely-used compilers, runtimes, or libraries. Reviewed by core maintainers and merged into the tooling that powers the entire ecosystem.",
  },
  {
    title: "Built and Sold a Product on Acquire",
    metric: "Exit",
    description: "Took a product from idea to acquisition. Negotiated the sale, handled due diligence, and transitioned the codebase and users to the buyer.",
  },
  {
    title: "Published a Research Paper or Technical Report",
    metric: "Research",
    description: "Authored a paper on a novel systems, AI, or performance topic. Preprinted on arXiv. Cited by other researchers and referenced in production engineering discussions.",
  },
  {
    title: "Built a Course or Workshop Series",
    metric: "Education",
    description: "Created a technical course or workshop series that engineers pay for. Designed the curriculum, recorded the content, and built the accompanying code labs.",
  },
  {
    title: "Earned Top-Tier Industry Certification",
    metric: "Credential",
    description: "Passed a notoriously difficult certification — cloud architecture, security, or specialized systems domain. The kind with single-digit pass rates.",
  },
  {
    title: "Ranked on a Competitive Programming or CTF Leaderboard",
    metric: "Ranking",
    description: "Placed in the top percentile of a major competitive programming contest or capture-the-flag security competition. Competed against professionals and academics globally.",
  },
  {
    title: "Built a Developer Tool With Organic Adoption",
    metric: "DevTools",
    description: "Shipped a CLI tool, library, or extension that developers discovered and adopted without marketing. Word-of-mouth growth driven purely by utility.",
  },
  {
    title: "Advised or Consulted for a Funded Startup",
    metric: "Advisory",
    description: "Guided a venture-backed startup on architecture, hiring, or technical strategy. Brought in as the person who's solved the problem before.",
  },
  {
    title: "Appeared on a Technical Podcast or Panel",
    metric: "Media",
    description: "Invited as a guest on a respected engineering podcast or panel. Discussed craft, trade-offs, and lessons from building in production.",
  },
  {
    title: "Filed a Patent or Built Patentable IP",
    metric: "IP",
    description: "Invented a novel system or method. Filed a patent or published a defensive disclosure. Demonstrated ability to create protectable technical intellectual property.",
  },
  {
    title: "Built a Replication of a Foundational System",
    metric: "Mastery",
    description: "Reimplemented a landmark system from the original paper — a database, consensus protocol, or compiler. Learned the internals well enough to explain every design decision.",
  },
  {
    title: "Organized a Meetup or Community Event",
    metric: "Community",
    description: "Started and ran a local engineering meetup. Booked speakers, found venues, managed logistics. Built a recurring gathering that engineers returned to.",
  },
  {
    title: "Wrote a Book or Major Guide",
    metric: "Authorship",
    description: "Authored a technical book or comprehensive guide. Structured months of knowledge into a resource that teaches others how to do what you do.",
  },
  {
    title: "Earned a Bug Bounty From a Major Company",
    metric: "Bounty",
    description: "Found and reported a security vulnerability through a major bounty program. Received a payout and public acknowledgment from the security team.",
  },
  {
    title: "Product Hunt #1 of the Day or Week",
    metric: "Launch",
    description: "Launched a product that reached the top of Product Hunt. Managed the launch strategy, community engagement, and media outreach to drive sustained momentum.",
  },
];

const featuredResearch = [
  {
    title: "High-Throughput SIMD Vector Indexing for Edge LLM Embeddings",
    description: "Memory-mapped HNSW vector graph runtime with AVX-512 and ARM Neon intrinsics for sub-millisecond similarity search.",
    year: "2025",
    type: "Paper",
  },
  {
    title: "Building Database Engines: From B-Trees to Distributed Consensus",
    description: "A practitioner's guide to storage engine internals — write-ahead logs, LSM trees, compaction, query planning, and replication.",
    year: "2025",
    type: "Book",
  },
  {
    title: "The Actor Model for Systems Programmers: A Formal Specification",
    description: "A language-agnostic formal specification of the actor model — supervision hierarchies, message delivery guarantees, backpressure.",
    year: "2025",
    type: "Specification",
  },
];

const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Go",
  "Rust",
  "LangChain",
  "LangGraph",
  "LlamaIndex",
  "OpenAI",
  "Anthropic",
  "Pinecone",
  "Weaviate",
  "AWS",
];

export default function Home() {
  return (
    <div className="space-y-0">
      {/* ── Hero ───────────────────────────────────────── */}
      <section className="pb-10 flex items-start gap-6 justify-between">
        <motion.div
          initial="hidden"
          animate="visible"
          className="space-y-3 flex-1 min-w-0"
        >
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground leading-tight"
          >
            Aman Agarwal
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-none font-medium flex items-center gap-3"
          >
            Engineer & Founder
            <span className="inline-flex items-center gap-1.5 py-1 px-2 rounded-full bg-emerald-500/5 border border-emerald-500/10">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-medium text-emerald-600/80 uppercase tracking-tight">
                Available for projects & hire
              </span>
            </span>
          </motion.p>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md pt-1"
          >
            I build software and startups.
          </motion.p>
          <motion.div
            custom={3}
            variants={fadeUp}
            className="flex items-center gap-3 pt-2"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border/60 rounded-md px-3 py-1.5 transition-colors"
            >
              View work
            </Link>
            <Link
              href="mailto:amanagarwalx1@gmail.com"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Get in touch
              <ArrowUpRight size={12} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease, delay: 0.1 }}
          className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-muted flex-shrink-0 ring-1 ring-border/50"
        >
            <Image
              src="/me.jpg"
              alt="Aman Agarwal"
              fill
              sizes="(min-width: 640px) 80px, 64px"
              priority
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
        </motion.div>
      </section>

      {/* ── About ──────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6 gap-y-3"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            About
          </motion.span>
          <div className="space-y-4">
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-sm text-foreground/85 leading-relaxed max-w-lg"
            >
              Founder of Build9. I'm a builder at heart, focused on creating
              products that are simple, useful, and built with care.
            </motion.p>
            <motion.div custom={2} variants={fadeUp}>
              <Link
                href="/build9"
                className="group inline-flex items-center gap-1.5 text-sm text-foreground hover:text-muted-foreground transition-colors"
              >
                Founder at{" "}
                <span className="font-medium underline underline-offset-4 decoration-border group-hover:decoration-muted-foreground transition-colors">
                  Build9
                </span>
                <span className="text-muted-foreground/70 text-xs ml-0.5">
                  — engineering studio
                </span>
                <ArrowRight
                  size={13}
                  className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Highlights & Achievements ──────────────────── */}
      {siteConfig.features.showImpact && (
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Impact
          </motion.span>

          <div className="space-y-0.5">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i + 1}
                variants={fadeUp}
              >
                <div className="group relative -mx-3 flex items-start gap-4 px-3 py-3.5 rounded-xl hover:bg-muted/40 transition-all duration-300">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground group-hover:text-foreground transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-medium text-muted-foreground/70 px-1.5 py-0.5 rounded bg-secondary/80 border border-border/30 flex-shrink-0">
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      )}

      {/* ── Selected Work ──────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Work
          </motion.span>

          <div className="space-y-0.5">
            {projects.map((project, i) => (
              <motion.div key={project.title} custom={i + 1} variants={fadeUp}>
                <Link
                  href={project.link}
                  {...(project.link.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group relative -mx-3 flex items-start justify-between gap-4 px-3 py-3.5 rounded-xl hover:bg-muted/40 transition-all duration-300"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground group-hover:text-foreground transition-colors">
                        {project.title}
                      </span>
                      <ArrowUpRight
                        size={12}
                        className="text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                      />
                    </div>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground/40 tabular-nums flex-shrink-0 pt-0.5 group-hover:text-muted-foreground/60 transition-colors">
                    {project.year}
                  </span>
                </Link>
              </motion.div>
            ))}

            <motion.div custom={projects.length + 1} variants={fadeUp}>
              <Link
                href="/work"
                className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors pt-4 pb-1"
              >
                All projects
                <ArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Games ──────────────────────────────────────── */}
      {siteConfig.features.showGames && (
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Games
          </motion.span>

          <div className="space-y-0.5">
            {featuredGames.map((game, i) => {
              const href = game.playUrl ?? "/games";
              const isExternal = href.startsWith("http");

              return (
                <motion.div key={game.slug} custom={i + 1} variants={fadeUp}>
                  <Link
                    href={href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group relative -mx-3 flex items-start justify-between gap-4 px-3 py-3.5 rounded-xl hover:bg-muted/40 transition-all duration-300"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-foreground group-hover:text-foreground transition-colors">
                          {game.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground/70 px-1.5 py-0.5 rounded bg-secondary/80 border border-border/30 flex-shrink-0">
                          {game.status === "live" && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              aria-hidden="true"
                            />
                          )}
                          {gameStatusLabels[game.status]}
                        </span>
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0"
                        />
                      </div>
                      <p className="text-[13px] text-muted-foreground leading-relaxed">
                        {game.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                      <span className="text-[10px] font-medium text-muted-foreground/50 whitespace-nowrap">
                        {gameGenreLabels[game.genre]}
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground/40 tabular-nums whitespace-nowrap group-hover:text-muted-foreground/60 transition-colors">
                        {game.year}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            <motion.div custom={featuredGames.length + 1} variants={fadeUp}>
              <Link
                href="/games"
                className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors pt-4 pb-1"
              >
                All games
                <ArrowRight
                  size={12}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
      )}

      {/* ── Research & Deep Tech ─────────────────────────── */}
      {siteConfig.features.showResearch && (
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Research
          </motion.span>

          <div className="space-y-0.5">
            {featuredResearch.map((item, i) => (
              <motion.div key={item.title} custom={i + 1} variants={fadeUp}>
                <Link
                  href="/research"
                  className="group relative -mx-3 flex items-start justify-between gap-4 px-3 py-3.5 rounded-xl hover:bg-muted/40 transition-all duration-300"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground group-hover:text-foreground transition-colors">
                        {item.title}
                      </span>
                      <ArrowUpRight
                        size={12}
                        className="text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0"
                      />
                    </div>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                    <span className="text-[10px] font-medium text-muted-foreground/50 whitespace-nowrap">
                      {item.type}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground/40 tabular-nums whitespace-nowrap group-hover:text-muted-foreground/60 transition-colors">
                      {item.year}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}

            <motion.div custom={featuredResearch.length + 1} variants={fadeUp}>
              <Link
                href="/research"
                className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors pt-4 pb-1"
              >
                All authored work
                <ArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
      )}

      {/* ── Stack ──────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Stack
          </motion.span>
          <motion.div
            custom={1}
            variants={fadeUp}
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            {stack.map((item) => (
              <span
                key={item}
                className="text-sm text-foreground/75 leading-relaxed"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Writing ────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5"
          >
            Writing
          </motion.span>
          <div className="space-y-3">
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-sm text-muted-foreground leading-relaxed"
            >
              Writing about building software, startups, and the lessons learned
              along the way.
            </motion.p>
            <motion.div custom={2} variants={fadeUp}>
              <Link
                href="/blogs"
                className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Read blog
                <ArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
