"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Mail,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/app/site.config";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

type ServiceCategory = "all" | "ai" | "software" | "mvp";

interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, "all">;
  title: string;
  tagline: string;
  badge: string;
  description: string;
  capabilities: {
    name: string;
    detail: string;
  }[];
  deliverables: string[];
  tech: string[];
}

const serviceFilters: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & LLMs" },
  { id: "software", label: "Software" },
  { id: "mvp", label: "MVPs" },
];

const services: ServiceItem[] = [
  {
    id: "ai-integrations",
    category: "ai",
    title: "Applied AI & LLM Integrations",
    tagline: "Production-grade intelligence beyond prototype chatbots.",
    badge: "Applied AI",
    description:
      "End-to-end integration of frontier and open-source models into existing products and workflows, built for low latency, predictable outputs, and controlled inference cost.",
    capabilities: [
      {
        name: "Production RAG Pipelines",
        detail:
          "Hybrid lexical and dense retrieval (BM25 + pgvector/Qdrant), semantic reranking, contextual chunking, and retrieval benchmarks.",
      },
      {
        name: "AI Agents & Tool-Use",
        detail:
          "Structured function calling, deterministic state machines, multi-turn workflows, and human-in-the-loop checkpoints.",
      },
      {
        name: "Fine-Tuning & Distillation",
        detail:
          "Adapting smaller open models (Llama, Mistral, Qwen) with LoRA/QLoRA to cut API cost and latency on narrow tasks.",
      },
      {
        name: "Evals & Guardrails",
        detail:
          "Prompt regression suites, schema validation via Zod/Pydantic, token budgets, and tracing with Langfuse or OpenTelemetry.",
      },
    ],
    deliverables: [
      "Hybrid vector retrieval and semantic search service",
      "Fault-tolerant tool-calling agent workflows",
      "Automated prompt eval and regression test suite",
      "Streaming API endpoints (SSE) ready for production",
    ],
    tech: [
      "OpenAI",
      "Anthropic",
      "Gemini",
      "DeepSeek",
      "pgvector",
      "Qdrant",
      "Langfuse",
    ],
  },
  {
    id: "fullstack-software",
    category: "software",
    title: "Custom Software & Systems",
    tagline: "Fast web platforms, resilient APIs, and clean data architecture.",
    badge: "Engineering",
    description:
      "Full-stack engineering with modern primitives. Systems designed for sub-second latency, data integrity, and maintainability without unnecessary complexity.",
    capabilities: [
      {
        name: "Web Applications",
        detail:
          "Next.js App Router, React, TypeScript, and Tailwind CSS focused on speed, accessibility, and clean interaction design.",
      },
      {
        name: "Backend APIs & Services",
        detail:
          "Node.js, Python (FastAPI), or Go backed by PostgreSQL, Redis caching, and background queues.",
      },
      {
        name: "Real-Time Streaming",
        detail:
          "SSE for streaming AI outputs, WebSockets for collaborative apps, and event-driven processing for bursty traffic.",
      },
      {
        name: "Internal Tooling",
        detail:
          "Operational dashboards, ETL pipelines, and custom admin tools built around your team's actual workflows.",
      },
    ],
    deliverables: [
      "Production Next.js application",
      "Type-safe REST / tRPC API with clear contracts",
      "PostgreSQL schema migrations and indexing",
      "Automated CI/CD and deployment setup",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Python",
      "Go",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
  },
  {
    id: "mvp-incubation",
    category: "mvp",
    title: "0-to-1 Product MVPs",
    tagline: "From idea to shipped, revenue-ready software in weeks.",
    badge: "0-to-1",
    description:
      "Partnering with founders and lean teams to turn product ideas into market-ready software without bloat, delay, or throwaway code.",
    capabilities: [
      {
        name: "Product Scoping",
        detail:
          "Trimming scope to the core workflow that validates demand and converts early users first.",
      },
      {
        name: "Production Foundations",
        detail:
          "Authentication, billing (Stripe/LemonSqueezy), transactional email, analytics, and rate limits wired in from day one.",
      },
      {
        name: "Interface Design",
        detail:
          "Minimal, responsive UI with strong typography and interaction polish that earns immediate trust.",
      },
      {
        name: "Clean Handoff",
        detail:
          "Strict typing, clear project structure, and concise docs so your team can extend the codebase directly.",
      },
    ],
    deliverables: [
      "Live MVP deployed on your custom domain",
      "Subscription or one-time billing integration",
      "Auth, accounts, and role-based access",
      "Repository transfer and setup documentation",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Stripe",
      "Supabase",
      "Vercel",
      "PostHog",
      "Resend",
    ],
  },
  {
    id: "architecture-audit",
    category: "software",
    title: "Audits & Optimization",
    tagline: "Find bottlenecks, cut compute costs, and harden systems.",
    badge: "Audit",
    description:
      "Focused reviews of existing applications and AI pipelines to fix slow queries, reduce token spend, and address security gaps.",
    capabilities: [
      {
        name: "Latency Profiling",
        detail:
          "Database query plans, caching strategy, cold starts, and bundle size optimization targeting snappy P99 performance.",
      },
      {
        name: "AI Cost Reduction",
        detail:
          "Eliminating redundant prompts, adding semantic caching, trimming context, and routing simpler tasks to smaller models.",
      },
      {
        name: "Security Review",
        detail:
          "Key management, prompt injection boundaries, multi-tenant isolation, and safe data handling.",
      },
      {
        name: "Modernization Plan",
        detail:
          "A pragmatic roadmap for incremental upgrades without risky full rewrites.",
      },
    ],
    deliverables: [
      "Prioritized audit report with benchmarks",
      "Pull requests for quick, high-leverage fixes",
      "Token and infrastructure cost roadmap",
      "Phased refactoring blueprint",
    ],
    tech: [
      "PostgreSQL",
      "Langfuse",
      "OpenTelemetry",
      "Redis",
      "Docker",
      "AWS",
      "Cloudflare",
    ],
  },
];

const principles = [
  {
    icon: Code2,
    title: "Direct senior execution",
    description:
      "You work directly with Aman on architecture, code, and delivery—no account layers or handoffs.",
  },
  {
    icon: Zap,
    title: "Speed without shortcuts",
    description:
      "Proven primitives and clean abstractions keep velocity high while maintaining type safety and reliability.",
  },
  {
    icon: Workflow,
    title: "Continuous visibility",
    description:
      "Live preview URLs on pull requests and weekly shippable milestones so you test real software throughout.",
  },
  {
    icon: ShieldCheck,
    title: "Full IP ownership",
    description:
      "Everything lives in your private repository with clean documentation and zero vendor lock-in.",
  },
];

const engagementModels = [
  {
    name: "Sprint Delivery",
    duration: "2–4 weeks",
    description:
      "Fixed-scope build for shipping an MVP, RAG pipeline, agent workflow, or major feature.",
    points: [
      "Fixed scope, timeline, and flat fee",
      "Preview environments and weekly milestones",
      "Full handoff and 2-week post-launch support",
    ],
  },
  {
    name: "Technical Partner",
    duration: "Monthly",
    description:
      "Ongoing senior engineering capacity for startups that need steady shipping velocity and AI expertise.",
    points: [
      "Direct async communication in Slack or Discord",
      "Feature delivery, code reviews, and architecture",
      "Priorities adjusted week by week",
    ],
  },
  {
    name: "Audit & Roadmap",
    duration: "1–2 weeks",
    description:
      "Focused codebase and AI pipeline review to cut latency, reduce model spend, and plan next steps.",
    points: [
      "Database, backend, and prompt cost deep-dive",
      "Benchmarked recommendations and quick-win PRs",
      "1:1 walkthrough with your team",
    ],
  },
];

const processSteps = [
  {
    title: "Discovery",
    detail: "A 30-minute call to align on goals, constraints, and existing systems.",
  },
  {
    title: "Scope & Architecture",
    detail: "Clear technical plan, milestones, deliverables, and timeline.",
  },
  {
    title: "Build & Ship",
    detail: "Regular commits, live preview deploys, and weekly working demos.",
  },
  {
    title: "Handoff",
    detail: "Production launch, repo transfer, documentation, and post-launch support.",
  },
];

const techStack = [
  {
    category: "AI",
    items: "OpenAI, Anthropic, Gemini, DeepSeek, Llama, Qwen, pgvector, Qdrant, Langfuse",
  },
  {
    category: "Frontend",
    items: "Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Radix UI",
  },
  {
    category: "Backend",
    items: "Node.js, Python (FastAPI), Go, PostgreSQL, Redis, Supabase, Drizzle",
  },
  {
    category: "Infra",
    items: "AWS, Vercel, Cloudflare, Docker, GitHub Actions, Stripe",
  },
];

const faqs = [
  {
    q: "Who works on my project?",
    a: "Aman Agarwal directly—architecture, implementation, and integrations are handled hands-on from start to finish.",
  },
  {
    q: "How do we stay in sync?",
    a: "Daily async updates in a shared Slack, Discord, or Telegram channel, preview links on every PR, and weekly demos.",
  },
  {
    q: "How do you keep AI outputs reliable?",
    a: "Structured schema validation (Zod/Pydantic), deterministic workflow guardrails, automated evals via Langfuse, and human-in-the-loop fallbacks.",
  },
  {
    q: "Do I own the code and IP?",
    a: "Yes. Everything is committed to your repository with full ownership and no lock-in.",
  },
  {
    q: "How soon can we start?",
    a: "Most projects kick off within 1–2 weeks after an initial discovery call and scope alignment.",
  },
];

const emailHref = (subject: string) =>
  `mailto:${siteConfig.profile.email}?subject=${encodeURIComponent(subject)}`;

const handle = siteConfig.socials.twitter.split("/").filter(Boolean).pop();

export default function Build9Studio() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("all");
  const [openServiceId, setOpenServiceId] = useState<string | null>(
    services[0].id
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredServices = services.filter((s) =>
    selectedCategory === "all" ? true : s.category === selectedCategory
  );

  const handleCategoryChange = (category: ServiceCategory) => {
    setSelectedCategory(category);
    const firstMatch = services.find((s) =>
      category === "all" ? true : s.category === category
    );
    setOpenServiceId(firstMatch?.id ?? null);
  };

  return (
    <div className="space-y-0">
      {/* ── Hero ───────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        animate="visible"
        className="pb-10 space-y-5"
      >
        <div className="space-y-3">
          <motion.div
            custom={0}
            variants={fadeUp}
            className="flex items-center gap-2.5 flex-wrap"
          >
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Build9 Labs
            </h1>
            <span className="inline-flex items-center gap-1.5 py-1 px-2 rounded-full bg-emerald-500/5 border border-emerald-500/15">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-medium text-emerald-500/90 uppercase tracking-tight">
                Available for projects
              </span>
            </span>
          </motion.div>

          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-foreground/85 leading-relaxed max-w-xl"
          >
            Applied AI and software engineering studio led by{" "}
            <Link
              href="/"
              className="underline underline-offset-4 decoration-border hover:decoration-foreground/60 transition-colors"
            >
              {siteConfig.profile.name}
            </Link>
            . Designing and shipping custom products, AI agents, and production
            LLM systems—directly, without agency overhead.
          </motion.p>
        </div>

        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <a
            href={emailHref("Build9 Labs Project Inquiry")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md px-3.5 py-2 transition-colors"
          >
            <Mail size={13} aria-hidden="true" />
            Start a project
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border/60 rounded-md px-3 py-2 transition-colors"
          >
            Services
            <ArrowRight size={12} aria-hidden="true" />
          </a>
          <Link
            href="/work"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-1 py-2"
          >
            Past work
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.section>

      {/* ── Principles ─────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
            Approach
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {principles.map((item, idx) => (
              <motion.div
                key={item.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={fadeUp}
                className="space-y-1"
              >
                <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <item.icon
                    size={14}
                    className="text-muted-foreground shrink-0"
                    aria-hidden="true"
                  />
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────── */}
      <section id="services" className="py-8 border-t border-border/40 scroll-mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-1">
            Services
          </h2>

          <div className="space-y-5">
            {/* Filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {serviceFilters.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={[
                    "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                    selectedCategory === cat.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
                  ].join(" ")}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Accordion list */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease }}
                className="divide-y divide-border/40 border-t border-b border-border/40"
              >
                {filteredServices.map((service) => {
                  const isOpen = openServiceId === service.id;
                  return (
                    <div key={service.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`service-panel-${service.id}`}
                        onClick={() =>
                          setOpenServiceId(isOpen ? null : service.id)
                        }
                        className="group w-full py-4 flex items-start justify-between gap-4 text-left"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-semibold text-foreground group-hover:text-foreground/90">
                              {service.title}
                            </h3>
                            <span className="text-[10px] font-medium text-muted-foreground/75 px-1.5 py-0.5 rounded bg-secondary/80 border border-border/30">
                              {service.badge}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {service.tagline}
                          </p>
                        </div>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`text-muted-foreground shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-foreground" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`service-panel-${service.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease }}
                            className="overflow-hidden"
                          >
                            <div className="pb-5 space-y-5">
                              <p className="text-[13px] text-foreground/80 leading-relaxed max-w-xl">
                                {service.description}
                              </p>

                              {/* Capabilities */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3.5">
                                {service.capabilities.map((cap) => (
                                  <div key={cap.name} className="space-y-0.5">
                                    <p className="text-xs font-medium text-foreground">
                                      {cap.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                      {cap.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              {/* Deliverables & Stack */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-3 border-t border-border/25">
                                <div className="space-y-2">
                                  <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/70">
                                    Deliverables
                                  </p>
                                  <ul className="space-y-1.5">
                                    {service.deliverables.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-2 text-xs text-muted-foreground leading-snug"
                                      >
                                        <Check
                                          size={12}
                                          className="text-foreground/60 shrink-0 mt-0.5"
                                          aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-2 flex flex-col justify-between gap-4">
                                  <div className="space-y-2">
                                    <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/70">
                                      Stack
                                    </p>
                                    <p className="text-xs text-foreground/75 leading-relaxed">
                                      {service.tech.join(" · ")}
                                    </p>
                                  </div>

                                  <a
                                    href={emailHref(
                                      `Build9 Labs — ${service.title}`
                                    )}
                                    className="group inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground transition-colors w-fit"
                                  >
                                    Inquire about this
                                    <ArrowRight
                                      size={12}
                                      aria-hidden="true"
                                      className="transition-transform group-hover:translate-x-0.5"
                                    />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Engagement ─────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
            Models
          </h2>
          <div className="divide-y divide-border/35">
            {engagementModels.map((model, idx) => (
              <motion.div
                key={model.name}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={fadeUp}
                className="py-5 first:pt-0 last:pb-0 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <h3 className="text-sm font-semibold text-foreground">
                    {model.name}
                  </h3>
                  <span className="text-[11px] font-medium text-muted-foreground/70 tabular-nums">
                    {model.duration}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">
                  {model.description}
                </p>
                <ul className="space-y-1 pt-0.5">
                  {model.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-foreground/75 leading-snug"
                    >
                      <Check
                        size={12}
                        className="text-muted-foreground shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <a
                    href={emailHref(`Build9 Labs — ${model.name}`)}
                    className="group inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Discuss {model.name.toLowerCase()}
                    <ArrowRight
                      size={12}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
            Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={fadeUp}
                className="space-y-1 border-l border-border/60 pl-3.5"
              >
                <h3 className="text-sm font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ──────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
            Stack
          </h2>
          <div className="divide-y divide-border/30">
            {techStack.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 sm:grid-cols-[88px_1fr] gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0"
              >
                <span className="text-xs font-medium text-foreground/85">
                  {group.category}
                </span>
                <span className="text-xs text-muted-foreground leading-relaxed">
                  {group.items}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-1">
            FAQ
          </h2>
          <div className="divide-y divide-border/35 border-t border-b border-border/35">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left"
                  >
                    <h3 className="text-sm font-medium text-foreground">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className={`text-muted-foreground shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-foreground" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-xs text-muted-foreground leading-relaxed max-w-xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────── */}
      <section className="py-8 border-t border-border/40">
        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-x-6 gap-y-4">
          <h2 className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
            Contact
          </h2>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-foreground">
                Have a project in mind?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">
                Send a short note on what you&apos;re building, your target
                timeline, and whether you have an existing codebase. I reply
                directly within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={emailHref("Build9 Labs Project Inquiry")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md px-3.5 py-2 transition-colors"
              >
                <Mail size={13} aria-hidden="true" />
                {siteConfig.profile.email}
              </a>
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>DM @{handle} on X</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
