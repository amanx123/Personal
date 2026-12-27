"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Youtube } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

type VideoCategory = "podcast" | "tutorials" | "experiments" | "vlogs";

const videos: {
  title: string;
  description: string;
  category: VideoCategory;
  url?: string;
  date?: string;
  duration?: string;
}[] = [
    {
      title: "Building AI-Native Products From Scratch",
      description: "How to go from idea to shipped AI product without a team. Architecture decisions, model selection, and the build-ship-learn loop.",
      category: "podcast",
      url: "https://youtube.com/@amanagarwalx",
      date: "Jul 2025",
      duration: "48 min",
    },
    {
      title: "Systems Thinking for Startup Engineers",
      description: "Why the best founders think in systems, not features. Database internals, distributed patterns, and performance engineering as competitive advantage.",
      category: "podcast",
      url: "https://youtube.com/@amanagarwalx",
      date: "Jul 2025",
      duration: "52 min",
    },
    {
      title: "The Solo Founder Playbook",
      description: "Shipping products alone from code to revenue. No co-founders, no hires — just execution, iteration, and sustainable growth.",
      category: "podcast",
      url: "https://youtube.com/@amanagarwalx",
      date: "Jun 2025",
      duration: "41 min",
    },
  ];

const filters: { value: VideoCategory; label: string }[] = [
  { value: "podcast", label: "Podcast" },
  { value: "tutorials", label: "Tutorials" },
  { value: "experiments", label: "Experiments" },
  { value: "vlogs", label: "Devlogs" },
];

export default function VideosPage() {
  const [filter, setFilter] = useState<VideoCategory>("podcast");

  const filtered = videos.filter((v) => v.category === filter);

  return (
    <div className="space-y-0">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="pb-10 space-y-5"
      >
        <div className="space-y-2">
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Videos
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Podcast, tutorials, experiments, and documentation of things I&apos;m
            building.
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

      {/* Podcast info — only when podcast filter is active */}
      <AnimatePresence mode="wait">
        {filter === "podcast" && (
          <motion.section
            key="podcast-info"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease }}
            className="pb-10 border-b border-border/40"
          >
            <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6">
              <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
                Show
              </span>
              <div className="space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-foreground leading-snug">
                    Beyond Code
                  </h2>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mt-1 max-w-lg">
                    Deep conversations with builders, founders, and engineers on the craft of software, the business of building, and everything that happens outside the editor.
                  </p>
                </div>
                <a
                  href="https://youtube.com/@amanagarwalx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Youtube size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                  Subscribe on YouTube
                  <ArrowUpRight
                    size={12}
                    className="opacity-60 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all"
                  />
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Video list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease }}
        >
          {filtered.length > 0 ? (
            <div className="divide-y divide-border/40">
              {filtered.map((video, i) => (
                <motion.div
                  key={video.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className="py-5"
                >
                  {video.url ? (
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-6"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                            {video.title}
                          </span>
                          <ArrowUpRight
                            size={12}
                            className="text-muted-foreground opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all flex-shrink-0"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                          {video.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                        {video.date && (
                          <span className="text-[11px] text-muted-foreground/60 tabular-nums whitespace-nowrap">
                            {video.date}
                          </span>
                        )}
                        {video.duration && (
                          <span className="text-[10px] text-muted-foreground/40 whitespace-nowrap">
                            {video.duration}
                          </span>
                        )}
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start justify-between gap-6">
                      <div className="space-y-1 min-w-0">
                        <span className="text-sm font-medium text-foreground leading-snug">
                          {video.title}
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                          {video.description}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="py-10 space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  No videos published yet.
                </p>
                <p className="text-xs text-muted-foreground/50 leading-relaxed max-w-sm">
                  Working on new content. Subscribe to get notified when
                  something drops.
                </p>
              </div>

              <a
                href="https://youtube.com/@amanagarwalx"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Subscribe on YouTube
                <ArrowUpRight
                  size={12}
                  className="opacity-60 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all"
                />
              </a>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
