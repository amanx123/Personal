"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ResourceCategory = "all" | "engineering" | "ai" | "startups" | "design" | "tools";

const categories: { value: ResourceCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "engineering", label: "Engineering" },
  { value: "ai", label: "AI & LLMs" },
  { value: "startups", label: "Startups" },
  { value: "design", label: "Design" },
  { value: "tools", label: "Tools" },
];

const sections: { label: string; value: ResourceCategory; items: any[] }[] = [
  {
    label: "Engineering",
    value: "engineering",
    items: [
      {
        title: "The Pragmatic Programmer",
        description: "Timeless principles for software craftsmanship.",
        url: "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/",
        domain: "pragprog.com",
      },
      {
        title: "Latency Numbers Every Programmer Should Know",
        description: "Quick reference for understanding system performance.",
        url: "https://colin-scott.github.io/personal_website/research/interactive_latency.html",
        domain: "colin-scott.github.io",
      },
      {
        title: "System Design Primer",
        description: "A comprehensive guide to designing large-scale systems.",
        url: "https://github.com/donnemartin/system-design-primer",
        domain: "github.com",
      },
      {
        title: "Roadmap.sh",
        description: "Opinionated learning paths for developers.",
        url: "https://roadmap.sh",
        domain: "roadmap.sh",
      },
    ],
  },
  {
    label: "AI & LLMs",
    value: "ai",
    items: [
      {
        title: "Attention Is All You Need",
        description:
          "The original transformer paper. Required reading for AI engineers.",
        url: "https://arxiv.org/abs/1706.03762",
        domain: "arxiv.org",
      },
      {
        title: "Andrej Karpathy — Let's build GPT",
        description:
          "Build a GPT from scratch in code. Best AI learning resource.",
        url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
        domain: "youtube.com",
      },
      {
        title: "LangChain Docs",
        description: "Framework for building LLM-powered applications.",
        url: "https://python.langchain.com/docs",
        domain: "langchain.com",
      },
      {
        title: "OpenAI Cookbook",
        description: "Practical examples and guides for the OpenAI API.",
        url: "https://cookbook.openai.com",
        domain: "cookbook.openai.com",
      },
    ],
  },
  {
    label: "Startups",
    value: "startups",
    items: [
      {
        title: "Paul Graham Essays",
        description: "Foundational essays on startups, thinking, and building.",
        url: "https://paulgraham.com/articles.html",
        domain: "paulgraham.com",
      },
      {
        title: "The Mom Test",
        description: "How to talk to customers and validate your idea.",
        url: "https://www.momtestbook.com",
        domain: "momtestbook.com",
      },
      {
        title: "Indie Hackers",
        description: "Stories and strategies from bootstrapped founders.",
        url: "https://indiehackers.com",
        domain: "indiehackers.com",
      },
    ],
  },
  {
    label: "Design",
    value: "design",
    items: [
      {
        title: "Refactoring UI",
        description:
          "Practical design tips for developers who build interfaces.",
        url: "https://refactoringui.com",
        domain: "refactoringui.com",
      },
      {
        title: "Rauno Frehner",
        description:
          "World-class interaction design and UI craft. Constant inspiration.",
        url: "https://rauno.me",
        domain: "rauno.me",
      },
      {
        title: "Shadcn UI",
        description:
          "Beautifully designed accessible components built with Radix.",
        url: "https://ui.shadcn.com",
        domain: "ui.shadcn.com",
      },
    ],
  },
  {
    label: "Tools",
    value: "tools",
    items: [
      {
        title: "Excalidraw",
        description:
          "Freehand whiteboarding for diagramming and system design.",
        url: "https://excalidraw.com",
        domain: "excalidraw.com",
      },
      {
        title: "Ray.so",
        description: "Beautiful code screenshots for sharing on socials.",
        url: "https://ray.so",
        domain: "ray.so",
      },
      {
        title: "Devhints",
        description: "Clean, fast cheatsheets for common developer tools.",
        url: "https://devhints.io",
        domain: "devhints.io",
      },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

export default function ResourcesPage() {
  const [filter, setFilter] = useState<ResourceCategory>("all");

  const filteredSections = sections.filter((section) =>
    filter === "all" ? true : section.value === filter
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial="hidden" animate="visible" className="space-y-6">
        <div className="space-y-2">
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Resources
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Curated bookmarks, articles, and tools I genuinely return to.
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap gap-1.5"
        >
          {categories.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={filter === c.value}
              onClick={() => setFilter(c.value)}
              className={[
                "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                filter === c.value
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
              ].join(" ")}
            >
              {c.label}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease }}
          className="divide-y divide-border/40"
        >
          {filteredSections.map((section) => (
            <div key={section.label} className="py-8 first:pt-0">
              <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6">
                <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
                  {section.label}
                </span>
                <div className="divide-y divide-border/20">
                  {section.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-6 py-3.5 first:pt-0"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                            {item.title}
                          </span>
                          <ArrowUpRight
                            size={12}
                            className="text-muted-foreground opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all flex-shrink-0"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed max-w-md">
                          {item.description}
                        </p>
                      </div>
                      {item.domain && (
                        <span className="text-[11px] text-muted-foreground/40 tabular-nums whitespace-nowrap flex-shrink-0 pt-0.5">
                          {item.domain}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
