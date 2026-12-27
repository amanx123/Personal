"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ToolCategory = "all" | "ai" | "utility" | "startup";

interface Tool {
  name: string;
  description: string;
  link?: string;
  slug?: string;
  status: "live" | "wip" | "soon";
  category: ToolCategory;
}

const tools: Tool[] = [
  {
    name: "Product Ideas Researcher & Validator",
    description: "AI-powered market research and validation for your next big idea.",
    slug: "product-ideas-researcher",
    status: "wip",
    category: "ai",
  },
  {
    name: "Startup Domain Name Finder",
    description: "Find the perfect domain name for your startup with AI suggestions.",
    slug: "domain-finder",
    status: "wip",
    category: "ai",
  },
  {
    name: "Fine-tune vs RAG Helper",
    description: "Decision matrix to help you choose between fine-tuning or RAG for your AI needs.",
    slug: "fine-tune-vs-rag",
    status: "wip",
    category: "ai",
  },
  {
    name: "Startup Runway Calculator",
    description: "Calculate your runway based on cash, burn, and revenue.",
    slug: "runway-calculator",
    status: "wip",
    category: "startup",
  },
  {
    name: "Cofounder Equity Split Calculator",
    description: "Fairly divide equity among your cofounding team based on contributions.",
    slug: "equity-split",
    status: "wip",
    category: "startup",
  },
  {
    name: "Startup Pitch Deck Slide Advisor",
    description: "Expert advice on what slides to include and what content they need.",
    slug: "pitch-deck-advisor",
    status: "wip",
    category: "startup",
  },
  {
    name: "YC Application Reviewer",
    description: "AI-driven feedback for your YC startup application answers.",
    slug: "yc-reviewer",
    status: "wip",
    category: "ai",
  },
  {
    name: "Invoice Generator",
    description: "Minimalist invoice creation for your freelance work and startups.",
    slug: "invoice-generator",
    status: "wip",
    category: "utility",
  },
];

const categories: { value: ToolCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI" },
  { value: "startup", label: "Startup" },
  { value: "utility", label: "Utility" },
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

const statusStyles: Record<string, string> = {
  live: "text-emerald-500/70",
  wip: "text-amber-500/70",
  soon: "text-muted-foreground/50",
};

const statusLabels: Record<string, string> = {
  live: "Live",
  wip: "In progress",
  soon: "Coming soon",
};

export default function ToolsPage() {
  const [filter, setFilter] = useState<ToolCategory>("all");

  const filteredTools = tools.filter((tool) =>
    filter === "all" ? true : tool.category === filter,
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
            Tools
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Mini-tools and utilities I&apos;ve built for myself and others.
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

      {/* Tool list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease }}
          className="divide-y divide-border/30"
        >
          {filteredTools.length > 0 ? (
            filteredTools.map((tool, idx) => (
              <motion.div
                key={`${filter}-${tool.name}`}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="py-5 first:pt-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {tool.status === "live" ? (
                        tool.link ? (
                          <a
                            href={tool.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
                          >
                            {tool.name}
                            <ArrowUpRight
                              size={13}
                              className="opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all"
                            />
                          </a>
                        ) : tool.slug ? (
                          <Link
                            href={`/tools/${tool.slug}`}
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
                          >
                            {tool.name}
                            <ArrowUpRight
                              size={13}
                              className="opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all"
                            />
                          </Link>
                        ) : (
                          <span className="text-sm font-medium text-foreground">
                            {tool.name}
                          </span>
                        )
                      ) : (
                        <span className="text-sm font-medium text-foreground/70">
                          {tool.name}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                      {tool.description}
                    </p>
                  </div>
                  <span
                    className={[
                      "text-[11px] font-medium tabular-nums shrink-0 pt-0.5",
                      statusStyles[tool.status],
                    ].join(" ")}
                  >
                    {statusLabels[tool.status]}
                  </span>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="py-10 text-sm text-muted-foreground">
              No tools in this category yet.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
