"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type OtherType = "guides" | "courses";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

const content: Record<
  OtherType,
  { title: string; description: string; link: string; tag?: string }[]
> = {
  guides: [
    {
      title: "Solopreneur's Guide to Marketing",
      description:
        "Hard-earned lessons from marketing my own products. Distribution strategies, content, and what actually moves the needle.",
      link: "/other/guides/solo-marketing",
      tag: "marketing",
    },
    {
      title: "Kickstart Your Machine Learning Journey",
      description:
        "A practical walkthrough to go from zero to building ML models. No fluff — just the foundations that matter.",
      link: "/other/guides/kickstart-machine-learning",
      tag: "ai / ml",
    },
  ],
  courses: [
    {
      title: "Build a Production-Ready Full Stack AI SaaS",
      description:
        "Ship a complete AI-powered SaaS using Next.js, TypeScript, OpenAI, and Tailwind CSS. Every layer from auth to deployment.",
      link: "/other/diy-courses/fullstack-ai-saas",
      tag: "fullstack · ai",
    },
    {
      title: "Build Your Own RAG-Based AI SaaS",
      description:
        "Implement retrieval-augmented generation from scratch with LangChain, LlamaIndex, Claude, and Next.js.",
      link: "/other/diy-courses/rag-ai-saas",
      tag: "ai · rag",
    },
    {
      title: "Full Stack App with MERN Stack",
      description:
        "Build a production-grade web app with MongoDB, Express, React, and Node.js following modern best practices.",
      link: "/other/diy-courses/mern-stack",
      tag: "fullstack",
    },
  ],
};

const filters: { value: OtherType; label: string }[] = [
  { value: "guides", label: "Guides" },
  { value: "courses", label: "Courses" },
];

export default function OtherPage() {
  const [filter, setFilter] = useState<OtherType>("guides");
  const items = content[filter];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial="hidden" animate="visible" className="space-y-5">
        <div className="space-y-2">
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Guides & Courses
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Practical guides and self-paced courses distilling what I've learned
            building products.
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap gap-1.5"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={[
                "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                filter === f.value
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
              ].join(" ")}
            >
              {f.label}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease }}
          className="divide-y divide-border/30"
        >
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <Link
                href={item.link}
                className="group flex items-start justify-between gap-6 py-5"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      size={12}
                      className="text-muted-foreground opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all flex-shrink-0"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                  {item.tag && (
                    <span className="inline-block text-[10px] uppercase tracking-wider font-medium text-muted-foreground/50 pt-0.5">
                      {item.tag}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
