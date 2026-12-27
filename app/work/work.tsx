"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Project from "./ProjectCard";
import { projects } from "./projects";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

type ProjectType = "all" | "web" | "apps" | "ai" | "oss";

const projectFilters: { value: ProjectType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "apps", label: "Apps" },
  { value: "ai", label: "AI" },
  { value: "oss", label: "OSS" },
];

export default function Work() {
  const [filter, setFilter] = useState<ProjectType>("all");

  const filteredProjects = projects.filter((project) => {
    // Exclude projects that are purely "random" (fun) from the main work page.
    if (filter === "all") return !project.type.includes("random");
    if (filter === "web") return project.type.includes("web");
    if (filter === "apps") return project.type.includes("apps");
    if (filter === "ai") return project.type.includes("ai");
    if (filter === "oss") return project.type.includes("oss");
    return false;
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
            Work
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-lg"
          >
            Building startups and products with a focus on simplicity, utility, and craft.
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap gap-1.5"
        >
          {projectFilters.map((f) => (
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
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-10 text-sm text-muted-foreground"
            >
              No projects in this category yet.
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
