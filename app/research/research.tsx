"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, BookOpen, FileText, Microchip, ScrollText, FileDigit } from "lucide-react";
import { researchItems, typeLabels, type ResearchType } from "./researchData";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

const researchTypes: ResearchType[] = ["paper", "book", "specification", "system", "report"];

const typeIcons: Record<ResearchType, typeof FileText> = {
  paper: FileText,
  book: BookOpen,
  specification: ScrollText,
  system: Microchip,
  report: FileDigit,
};

export default function Research() {
  const [activeType, setActiveType] = useState<ResearchType | null>(null);

  const filteredItems = activeType
    ? researchItems.filter((item) => item.type === activeType)
    : researchItems;

  return (
    <div className="space-y-0">
      {/* Header */}
      <motion.div initial="hidden" animate="visible" className="pb-10 space-y-5">
        <div className="space-y-2">
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Research &amp; Authored Work
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Papers, books, technical specifications, and systems I&apos;ve built and published.
          </motion.p>
        </div>

        {/* Type filter pills */}
        <motion.div custom={2} variants={fadeUp} className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveType(null)}
            className={[
              "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
              activeType === null
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
            ].join(" ")}
          >
            All
          </button>
          {researchTypes.map((t) => {
            const Icon = typeIcons[t];
            return (
              <button
                key={t}
                onClick={() => setActiveType(t)}
                className={[
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                  activeType === t
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
                ].join(" ")}
              >
                <Icon size={12} />
                {typeLabels[t]}s
              </button>
            );
          })}
        </motion.div>
      </motion.div>

      {/* List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeType ?? "all"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease }}
          className="divide-y divide-border/40"
        >
          {filteredItems.length > 0 ? (
            filteredItems.map((item, i) => {
              const TypeIcon = typeIcons[item.type];
              return (
                <motion.div
                  key={`${activeType ?? "all"}-${item.id}`}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                >
                  {item.link || item.github ? (
                    <Link
                      href={item.link || item.github || "#"}
                      target="_blank"
                      className="group flex items-start justify-between gap-6 py-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                            {item.title}
                          </p>
                          <ArrowUpRight
                            size={12}
                            className="text-muted-foreground/40 group-hover:text-muted-foreground transition-colors flex-shrink-0"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 max-w-lg">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                        <div className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground/50 whitespace-nowrap">
                          <TypeIcon size={10} />
                          {typeLabels[item.type]}
                        </div>
                        <span className="text-[11px] text-muted-foreground/40 tabular-nums whitespace-nowrap">
                          {item.year}
                        </span>
                      </div>
                    </Link>
                  ) : (
                    <div className="flex items-start justify-between gap-6 py-4">
                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-medium text-foreground leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 max-w-lg">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                        <div className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground/50 whitespace-nowrap">
                          <TypeIcon size={10} />
                          {typeLabels[item.type]}
                        </div>
                        <span className="text-[11px] text-muted-foreground/40 tabular-nums whitespace-nowrap">
                          {item.year}
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10"
            >
              <p className="text-sm text-muted-foreground">
                Nothing published in this category yet.
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
