"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease, delay: i * 0.05 },
  }),
};

type ServiceCategory = "all" | "ai" | "software" | "mvp";

interface ServiceItem {
  id: string;
  category: "ai" | "software" | "mvp";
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

const services: ServiceItem[] = [
  {
    id: "ai-integrations",
    category: "ai",
    title: "Applied AI & LLM Integrations",
    tagline: "Moving beyond toy chatbots into robust, production-grade intelligence.",
    badge: "Applied AI",
    description:
      "End-to-end integration of frontier models (OpenAI, Anthropic Claude, Gemini, DeepSeek) and open-source models into your existing applications and workflows. Designed for low latency, deterministic output guarantees, and strict cost controls.",
    capabilities: [
      {
        name: "Production RAG Pipelines",
        detail:
          "Hybrid lexical + dense vector search (BM25 + pgvector/Qdrant), semantic reranking (Cohere/BGE), contextual chunking, metadata filters, and retrieval accuracy benchmark suites.",
      },
      {
        name: "Autonomous AI Agents & Tool-Use",
        detail:
          "Deterministic state machines, structured tool calling (function calling), multi-turn reasoning loops, self-correction heuristics, and human-in-the-loop review boundaries.",
      },
      {
        name: "Model Fine-Tuning & Distillation",
        detail:
          "Adapting small language models (Llama 3, Mistral, Qwen) for domain-specific tasks using LoRA/QLoRA, replacing expensive API calls with 80%+ cheaper, sub-100ms local or hosted inference.",
      },
      {
        name: "Evals, Observability & Guardrails",
        detail:
          "Automated regression test suites for prompt changes, structured output validation via Zod/Pydantic, real-time token spend limits, and full distributed tracing via Langfuse and OpenTelemetry.",
      },
    ],
    deliverables: [
      "Custom vector retrieval and semantic search engine",
      "Function-calling agent workflows with fault tolerance",
      "CI/CD prompt evaluation & regression testing suites",
      "Production-ready API endpoints with streaming (SSE) support",
    ],
    tech: [
      "OpenAI API",
      "Anthropic Claude",
      "Google Gemini",
      "DeepSeek",
      "pgvector",
      "Qdrant",
      "Langfuse",
      "Ollama",
    ],
  },
  {
    id: "fullstack-software",
    category: "software",
    title: "Custom Software & Systems Engineering",
    tagline: "High-performance web apps, resilient backend APIs, and data architecture.",
    badge: "Core Engineering",
    description:
      "Full-stack product engineering built with modern primitives. We architect systems that scale cleanly from day one, focusing on sub-second response times, rock-solid data integrity, and maintainable, clean codebases.",
    capabilities: [
      {
        name: "High-Performance Web Platforms",
        detail:
          "Next.js App Router, React 19, TypeScript, and modern CSS. Built for instant page transitions, accessible design, server-side rendering, and frictionless user experiences.",
      },
      {
        name: "Distributed Backends & REST / tRPC APIs",
        detail:
          "High-throughput backend services written in Node/Bun, Python (FastAPI), or Go. Rigorous schema design with PostgreSQL, caching with Redis, and message queues (BullMQ/Celery).",
      },
      {
        name: "Real-Time Streaming Systems",
        detail:
          "Server-Sent Events (SSE) for streaming LLM tokens, WebSockets for interactive collaboration, and event-driven architectures capable of handling bursty workloads.",
      },
      {
        name: "Internal Tooling & Operations Engines",
        detail:
          "Custom administrative portals, automated ETL pipelines, and specialized dashboards tailored directly to your team's operational and business bottlenecks.",
      },
    ],
    deliverables: [
      "Production-ready Next.js web application",
      "Type-safe backend API with automated OpenAPI / tRPC specs",
      "PostgreSQL schema migrations & index optimization",
      "Automated CI/CD workflows and deployment infrastructure",
    ],
    tech: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Python / FastAPI",
      "Go",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
  },
  {
    id: "mvp-incubation",
    category: "mvp",
    title: "0-to-1 Product Incubation & Rapid MVPs",
    tagline: "From concept to shipped, revenue-ready production software in weeks.",
    badge: "0-to-1 MVP",
    description:
      "Partnering with early-stage founders and high-conviction product teams to convert product concepts into fully functioning, market-ready web apps without the bloat, delay, or wasted engineering cycles.",
    capabilities: [
      {
        name: "High-Signal Product Scoping",
        detail:
          "Stripping away unnecessary features to isolate the core value mechanism. We build what validates market demand and converts paying users first.",
      },
      {
        name: "Turnkey Production Foundation",
        detail:
          "Full authentication (Clerk, Supabase, NextAuth), payment processing (Stripe, LemonSqueezy), transactional email, and rate-limiting wired in from launch.",
      },
      {
        name: "Modern UI/UX & Interaction Design",
        detail:
          "Crafted interfaces that look, feel, and function like products backed by top design teams, giving early products instant credibility with users and investors.",
      },
      {
        name: "Clean Handoff & Zero Technical Debt",
        detail:
          "Strict typing, clear directory structure, and thorough documentation ensure your internal engineers can take over the codebase seamlessly without rewriting.",
      },
    ],
    deliverables: [
      "Fully functional MVP live on custom domain with SSL",
      "Payment gateway integration with subscriptions / one-time checkouts",
      "Authentication, user management, and role-based permissions",
      "Complete documentation, environment configs, and repository transfer",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Stripe",
      "Supabase",
      "Tailwind CSS",
      "Vercel",
      "PostHog",
      "Resend",
    ],
  },
  {
    id: "architecture-audit",
    category: "software",
    title: "Systems Auditing & Latency Optimization",
    tagline: "Pinpointing bottlenecks, slashing compute costs, and hardening infrastructure.",
    badge: "Optimization",
    description:
      "Deep technical reviews of existing codebases and AI pipelines. We identify slow queries, memory leaks, high token expenses, and unoptimized rendering loops to dramatically improve performance and reduce overhead.",
    capabilities: [
      {
        name: "Performance & Cold-Start Profiling",
        detail:
          "Analyzing database execution plans, cache hit rates, serverless cold starts, and client bundle sizes to push P99 response times into sub-100ms ranges.",
      },
      {
        name: "AI Cost & Token Optimization",
        detail:
          "Auditing model usage to eliminate redundant prompts, implement semantic caching, optimize context windows, and route queries to smaller, cheaper models where suitable.",
      },
      {
        name: "Security & Data Isolation Review",
        detail:
          "Reviewing API key management, prompt injection vectors, tenant data isolation in vector databases, and ensuring compliance-conscious system architecture.",
      },
      {
        name: "Architecture Modernization Roadmap",
        detail:
          "Actionable technical blueprint outlining how to incrementally migrate legacy stacks or integrate modern AI capabilities without risky complete rewrites.",
      },
    ],
    deliverables: [
      "Comprehensive technical audit report with benchmarked metrics",
      "Pull requests with immediate high-impact performance patches",
      "AI token and infrastructure cost-reduction roadmap",
      "Architecture diagram and phased refactoring guide",
    ],
    tech: [
      "PostgreSQL Explain",
      "Langfuse",
      "OpenTelemetry",
      "Redis",
      "Docker",
      "AWS / GCP",
      "Node / Go",
    ],
  },
];

const operatingPrinciples = [
  {
    icon: Code2,
    title: "Direct 1:1 Senior Engineering",
    description:
      "No account managers, no layers of coordination, and no junior contractors learning on your dime. You work directly with a senior engineer and founder who writes the code, designs the architecture, and ships the software.",
  },
  {
    icon: Zap,
    title: "Velocity Without Shortcuts",
    description:
      "We ship fast by using proven, modern primitives and clean abstractions—not by cutting corners on typing, schema safety, or error handling. Every commit is production-ready.",
  },
  {
    icon: Workflow,
    title: "Continuous Visibility & Demos",
    description:
      "Live preview environments on every branch and weekly shippable releases. You test working software continuously rather than waiting months for a grand reveal.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Lock-In, 100% IP Ownership",
    description:
      "All code, configurations, database schemas, and documentation are committed to your private repository. You own 100% of the intellectual property from the first commit.",
  },
];

const engagementModels = [
  {
    name: "Sprint Delivery",
    duration: "2 to 4 Weeks",
    tagline: "Fixed-scope build for focused execution.",
    description:
      "Ideal for shipping a complete 0-to-1 MVP, implementing a production RAG system, building an agent workflow, or overhauling an existing core feature.",
    features: [
      "Fixed scope, fixed timeline, fixed flat rate",
      "Complete system architecture and schema design",
      "Continuous preview environments and weekly milestones",
      "Full code transfer, documentation, and 2-week warranty",
    ],
  },
  {
    name: "Embedded Technical Partner",
    duration: "Monthly Retainer",
    tagline: "High-bandwidth engineering capacity and leadership.",
    description:
      "For funded startups and ambitious teams that need ongoing senior engineering firepower, fractional AI leadership, and continuous shipping velocity.",
    features: [
      "Direct async collaboration via dedicated Slack or Discord",
      "Sprint planning, feature shipping, and code reviews",
      "Continuous model evaluation, prompt optimization, and iteration",
      "Flexible priorities adjusted on a weekly cadence",
    ],
  },
  {
    name: "Technical Audit & Roadmap",
    duration: "1 to 2 Weeks",
    tagline: "Deep-dive codebase review and AI readiness blueprint.",
    description:
      "For companies with existing products looking to eliminate performance bottlenecks, cut LLM API costs, or map out an AI integration plan.",
    features: [
      "Codebase, database, and infrastructure deep-dive",
      "AI feasibility analysis and architectural blueprint",
      "Benchmarked performance and cost-reduction recommendations",
      "1:1 walkthrough with engineering leadership",
    ],
  },
];

const techStack = [
  {
    category: "AI & Models",
    items: [
      "OpenAI (GPT-4o, o1, o3)",
      "Anthropic Claude 3.5 Sonnet",
      "Google Gemini 1.5/2.0",
      "DeepSeek V3 / R1",
      "Llama 3 & Mistral (Local / Hosted)",
      "Langfuse & Evals",
      "pgvector & Qdrant",
      "DSPy & Structured Outputs",
    ],
  },
  {
    category: "Full-Stack & Frontend",
    items: [
      "Next.js (App Router)",
      "React 19 & React Server Components",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
      "Zod Validation",
    ],
  },
  {
    category: "Backend & Systems",
    items: [
      "Node.js & Bun",
      "Python (FastAPI, LangGraph)",
      "Go (Systems & microservices)",
      "PostgreSQL",
      "Redis & Upstash",
      "ClickHouse (Analytics)",
      "Supabase",
      "Prisma & Drizzle ORM",
    ],
  },
  {
    category: "Infra & DevOps",
    items: [
      "Amazon Web Services (AWS)",
      "Vercel",
      "Cloudflare Workers & R2",
      "Docker & Containers",
      "GitHub Actions CI/CD",
      "Stripe Payments",
    ],
  },
];

const faqs = [
  {
    q: "Who actually works on my project?",
    a: "Aman Agarwal directly. Unlike traditional agencies that pitch with senior executives and hand the execution off to junior contractors, every line of code, architecture decision, and system integration is handled directly by me.",
  },
  {
    q: "How do we stay in sync during development?",
    a: "We set up a shared Slack, Discord, or Telegram channel for daily async updates and questions. Every pull request generates a live preview URL, and we do weekly milestone demos so you can test real software continuously.",
  },
  {
    q: "How do you ensure AI outputs are reliable for business use?",
    a: "We don't rely on raw prompts alone. We implement strict schema validation (Zod/Pydantic), deterministic state machine guardrails, automated regression test suites via Langfuse, and human-in-the-loop fallback hooks.",
  },
  {
    q: "Do I own the intellectual property and code?",
    a: "Yes, 100%. All repositories, code, infrastructure definitions, and documentation are transferred to you with full ownership and no vendor lock-in.",
  },
  {
    q: "How quickly can we kick off?",
    a: "Depending on current bandwidth, most projects kick off within 1 to 2 weeks following our initial technical discovery call and scope alignment.",
  },
];

export default function Build9Studio() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("all");

  const filteredServices = services.filter((s) =>
    selectedCategory === "all" ? true : s.category === selectedCategory
  );

  return (
    <div className="space-y-12">
      {/* ── Hero / Header ────────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        animate="visible"
        className="space-y-6 pb-6 border-b border-border/40"
      >
        <div className="space-y-3">
          <motion.div
            custom={0}
            variants={fadeUp}
            className="flex items-center gap-2 flex-wrap"
          >
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium tracking-tight">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
              </span>
              Available for Q1/Q2 Engagements
            </span>
            <span className="text-[11px] font-medium text-muted-foreground/80 px-2 py-0.5 rounded bg-secondary/60 border border-border/30">
              Direct Senior Engineering
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground"
          >
            Build9 Labs
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-base sm:text-lg text-foreground/85 font-medium leading-snug max-w-2xl"
          >
            Engineering studio and applied AI lab. We design, architect, and
            ship custom software, autonomous AI agents, and enterprise LLM
            integrations.
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-xl"
          >
            Founded and led by{" "}
            <Link
              href="/"
              className="text-foreground underline underline-offset-4 decoration-border hover:decoration-muted-foreground transition-colors"
            >
              Aman Agarwal
            </Link>
            . No account managers, no junior handoffs, no agency fluff. Direct,
            high-velocity technical execution from system architecture to
            shipped production software.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <motion.div
          custom={4}
          variants={fadeUp}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <a
            href="mailto:amanagarwalx1@gmail.com?subject=Build9%20Labs%20Project%20Inquiry"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md px-4 py-2 transition-all duration-200 active:scale-[0.98]"
          >
            <Mail size={13} />
            Start a project
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary border border-border/40 rounded-md px-3.5 py-2 transition-colors"
          >
            Explore services
            <ArrowRight size={12} />
          </a>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-2"
          >
            View past builds
            <ArrowUpRight size={13} />
          </Link>
        </motion.div>
      </motion.section>

      {/* ── Operating Model / No-BS Philosophy ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
            The Operating Model
          </span>
          <span className="text-xs text-muted-foreground/60 font-mono">
            ENGINEERING-FIRST
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {operatingPrinciples.map((principle, idx) => (
            <motion.div
              key={principle.title}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              className="p-4 rounded-xl border border-border/40 bg-secondary/15 hover:bg-secondary/25 transition-colors space-y-2"
            >
              <div className="flex items-center gap-2 text-foreground font-medium text-sm">
                <principle.icon size={15} className="text-muted-foreground" />
                <span>{principle.title}</span>
              </div>
              <p className="text-[12.5px] text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Services Umbrella ────────────────────────────────────── */}
      <section id="services" className="space-y-6 pt-4 border-t border-border/40">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Services Umbrella
            </span>
            <span className="text-xs text-muted-foreground/60 font-mono">
              APPLIED AI &amp; SOFTWARE
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            What We Build
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Detailed engineering solutions tailored for startups and scaling
            companies. Every service is delivered with production-ready
            architecture, strict testing, and clean documentation.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {[
            { id: "all", label: "All Services" },
            { id: "ai", label: "AI & LLM Integrations" },
            { id: "software", label: "Software & Systems" },
            { id: "mvp", label: "0-to-1 MVPs" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as ServiceCategory)}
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

        {/* Service Cards */}
        <div className="space-y-6 pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease }}
              className="space-y-6"
            >
              {filteredServices.map((service, idx) => (
                <div
                  key={service.id}
                  className="rounded-xl border border-border/50 bg-secondary/10 p-5 sm:p-6 space-y-5"
                >
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-border/30">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
                          {service.title}
                        </h3>
                        <span className="text-[10px] font-medium text-muted-foreground/80 px-2 py-0.5 rounded bg-secondary/80 border border-border/40">
                          {service.badge}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground font-medium">
                        {service.tagline}
                      </p>
                    </div>

                    <a
                      href={`mailto:amanagarwalx1@gmail.com?subject=Inquiry:%20${encodeURIComponent(
                        service.title
                      )}`}
                      className="inline-flex items-center gap-1 text-xs text-foreground/80 hover:text-foreground font-medium self-start sm:self-auto group"
                    >
                      Inquire on this
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Capabilities Breakdown */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block">
                      Core Capabilities
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap.name}
                          className="p-3 rounded-lg bg-background/60 border border-border/30 space-y-1"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 flex-shrink-0" />
                            <span>{cap.name}</span>
                          </div>
                          <p className="text-[12px] text-muted-foreground leading-relaxed pl-3">
                            {cap.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables & Tech */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/30">
                    <div className="space-y-2">
                      <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block">
                        Concrete Deliverables
                      </span>
                      <ul className="space-y-1.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[12px] text-muted-foreground leading-snug"
                          >
                            <CheckCircle2
                              size={13}
                              className="text-foreground/70 flex-shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block">
                        Stack &amp; Ecosystem
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {service.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-background/80 border border-border/40 text-foreground/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Engagement Models ────────────────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-border/40">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Engagement Models
            </span>
            <span className="text-xs text-muted-foreground/60 font-mono">
              COLLABORATION
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            How We Work Together
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Straightforward working arrangements without complex agency
            contracts or bloated overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {engagementModels.map((model, idx) => (
            <motion.div
              key={model.name}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              className="p-5 rounded-xl border border-border/40 bg-secondary/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    {model.name}
                  </h3>
                  <span className="text-[10px] font-mono font-medium text-muted-foreground px-2 py-0.5 rounded bg-secondary/80 border border-border/30">
                    {model.duration}
                  </span>
                </div>
                <p className="text-xs font-medium text-foreground/85">
                  {model.tagline}
                </p>
                <p className="text-[12px] text-muted-foreground leading-relaxed pt-1">
                  {model.description}
                </p>

                <div className="pt-3 border-t border-border/30 space-y-1.5">
                  {model.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-1.5 text-[11.5px] text-muted-foreground leading-snug"
                    >
                      <CheckCircle2
                        size={12}
                        className="text-foreground/70 flex-shrink-0 mt-0.5"
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={`mailto:amanagarwalx1@gmail.com?subject=Build9%20Labs%20-${encodeURIComponent(
                  model.name
                )}`}
                className="inline-flex items-center justify-center gap-1 text-xs font-medium text-foreground hover:text-background bg-secondary/70 hover:bg-foreground rounded-lg py-2 transition-all duration-200"
              >
                Inquire for {model.name.split(" ")[0]}
                <ArrowRight size={11} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Technical Stack Matrix ──────────────────────────────── */}
      <section className="space-y-5 pt-4 border-t border-border/40">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Technical Matrix
            </span>
            <span className="text-xs text-muted-foreground/60 font-mono">
              TOOLS &amp; RUNTIMES
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Technologies We Master
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            We pick tools optimized for production stability, developer
            velocity, and minimal ongoing operational maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {techStack.map((group, idx) => (
            <motion.div
              key={group.category}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              className="p-4 rounded-xl border border-border/40 bg-secondary/15 space-y-3"
            >
              <span className="text-xs font-semibold text-foreground tracking-tight flex items-center gap-1.5">
                <Terminal size={13} className="text-muted-foreground" />
                {group.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11.5px] text-foreground/80 bg-background/70 border border-border/30 rounded px-2 py-0.5 font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 4-Step Process ───────────────────────────────────────── */}
      <section className="space-y-5 pt-4 border-t border-border/40">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              The Process
            </span>
            <span className="text-xs text-muted-foreground/60 font-mono">
              HOW WE SHIP
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            From Spec to Production
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {[
            {
              step: "01",
              title: "Technical Discovery",
              detail:
                "30-min deep dive to unpack requirements, constraints, architecture choices, and business goals.",
            },
            {
              step: "02",
              title: "Architecture & Spec",
              detail:
                "Detailed schema design, tech stack selection, milestone deliverables, and fixed scope timeline.",
            },
            {
              step: "03",
              title: "Rapid Execution",
              detail:
                "Continuous commits, branch preview deployments, and weekly shippable progress you can test.",
            },
            {
              step: "04",
              title: "Handoff & Launch",
              detail:
                "Production release, complete repository transfer, full documentation, and warranty period.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              className="p-3.5 rounded-xl border border-border/40 bg-secondary/15 space-y-1.5"
            >
              <span className="text-[10px] font-mono text-muted-foreground font-semibold">
                {item.step}
              </span>
              <h4 className="text-xs font-semibold text-foreground">
                {item.title}
              </h4>
              <p className="text-[11.5px] text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section className="space-y-5 pt-4 border-t border-border/40">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
              Frequently Asked Questions
            </span>
            <span className="text-xs text-muted-foreground/60 font-mono">
              FAQ
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Clear Answers
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.q}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={fadeUp}
              className="p-4 rounded-xl border border-border/40 bg-secondary/10 space-y-1.5"
            >
              <h4 className="text-sm font-semibold text-foreground">
                {faq.q}
              </h4>
              <p className="text-[12.5px] text-muted-foreground leading-relaxed">
                {faq.a}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Intake / Contact CTA ─────────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20px" }}
        variants={fadeUp}
        className="p-6 sm:p-8 rounded-2xl border border-border/60 bg-secondary/20 space-y-6"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
              Currently accepting projects
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Have a project in mind? Let's build it.
          </h3>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Whether you need a custom AI integration, an autonomous agent
            pipeline, or a complete 0-to-1 software product built from scratch,
            reach out directly to discuss scope and timelines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-background/80 border border-border/40 space-y-2">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block">
              Direct Contact
            </span>
            <a
              href="mailto:amanagarwalx1@gmail.com?subject=Build9%20Labs%20Project%20Inquiry"
              className="text-sm font-medium text-foreground hover:underline underline-offset-4 flex items-center gap-1.5"
            >
              <Mail size={14} className="text-muted-foreground" />
              amanagarwalx1@gmail.com
            </a>
            <p className="text-[11.5px] text-muted-foreground">
              Direct reply within 24 hours. No sales spam.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-border/40 space-y-2">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block">
              Quick Pitch / DM
            </span>
            <a
              href="https://x.com/amanagarwalx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground hover:underline underline-offset-4 flex items-center gap-1.5"
            >
              <span>@amanagarwalx on X</span>
              <ArrowUpRight size={13} className="text-muted-foreground" />
            </a>
            <p className="text-[11.5px] text-muted-foreground">
              DMs open for quick technical syncs and questions.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-border/30">
          <p className="text-[12px] text-muted-foreground leading-relaxed">
            <span className="font-medium text-foreground">What helps:</span> A
            short 2–3 sentence overview of what you're building, target
            timeline, whether you have an existing codebase or starting fresh,
            and any preferred stack constraints.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
