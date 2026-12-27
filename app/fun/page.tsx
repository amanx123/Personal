"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Project from "../work/ProjectCard";
import { projects } from "../work/projects";
import { siteConfig } from "@/app/site.config";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

type FunCategory = "all" | "learning" | "ai" | "tools";

const categories: { value: FunCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "learning", label: "Learning" },
  { value: "ai", label: "AI" },
  { value: "tools", label: "Tools" },
];

export default function FunPage() {
  const [filter, setFilter] = useState<FunCategory>("all");

  const funProjects = projects.filter((project) =>
    project.type.includes("random")
  );

  const filteredProjects = funProjects.filter((project) => {
    if (filter === "all") return true;
    return project.type.includes(filter);
  });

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
            Fun Builds
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-lg"
          >
            Experiments, weekend hacks, and things I built just for the sake of it.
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

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, idx) => (
              <motion.div
                key={`${filter}-${project.title}`}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <Project project={project} />
              </motion.div>
            ))
          ) : (
            <p className="col-span-full py-10 text-sm text-muted-foreground">
              No projects in this category yet.
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {siteConfig.features.showGames && (
        <div className="pt-4 border-t border-border/40 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Looking for interactive games and playable experiments?
          </p>
          <Link
            href="/games"
            className="group inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground transition-colors flex-shrink-0"
          >
            Explore games
            <ArrowRight
              size={12}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
