"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProductCategory = "all" | "playbooks" | "education" | "templates";

const products: {
  title: string;
  description: string;
  price?: string;
  link?: string;
  status: "available" | "soon";
  tags: string[];
  category: ProductCategory;
}[] = [
  {
    title: "Vibecoding Master Playbook",
    description:
      "Learn how to build beautiful and secure apps fast with the best vibecoding tools. Master the art of coding at the speed of thought.",
    price: "$37",
    status: "soon",
    tags: ["vibecoding", "productivity"],
    category: "playbooks",
  },
  {
    title: "Become a Senior Engineer Fast",
    description:
      "Everything you need to reach a senior level in today's AI-first world. Master the skills that make you job-ready fast.",
    price: "$47",
    status: "soon",
    tags: ["career", "ai"],
    category: "education",
  },
  {
    title: "Open Source Starter Kit",
    description:
      "A simple guide for newcomers to master everything they need to know about open source. Learn how things work and start contributing with ease.",
    price: "Free",
    status: "soon",
    tags: ["oss", "beginners"],
    category: "education",
  },
];

const categories: { value: ProductCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "playbooks", label: "Playbooks" },
  { value: "education", label: "Education" },
  { value: "templates", label: "Templates" },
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

export default function ProductsPage() {
  const [filter, setFilter] = useState<ProductCategory>("all");

  const filteredProducts = products.filter((product) =>
    filter === "all" ? true : product.category === filter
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
            Products
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-md"
          >
            Digital products, templates, and tools I&apos;ve made available.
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

      {/* Products list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease }}
          className="divide-y divide-border/40"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, idx) => (
              <motion.div
                key={`${filter}-${product.title}`}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="py-7 first:pt-0"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-sm font-semibold text-foreground leading-snug">
                        {product.title}
                      </h2>
                      <span
                        className={[
                          "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider",
                          product.status === "available"
                            ? "bg-foreground/10 text-foreground/70"
                            : "bg-muted text-muted-foreground/60",
                        ].join(" ")}
                      >
                        {product.status === "available"
                          ? "Available"
                          : "Coming soon"}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                      {product.description}
                    </p>

                    <div className="flex items-center gap-3 pt-1">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex flex-col items-end gap-3 pt-0.5">
                    {product.price && (
                      <span className="text-sm font-medium text-foreground/80 tabular-nums">
                        {product.price}
                      </span>
                    )}
                    {product.status === "available" && product.link ? (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border/60 rounded-md px-3 py-1.5 transition-colors"
                      >
                        Get it
                        <ArrowUpRight size={12} />
                      </a>
                    ) : (
                      <span className="text-xs text-muted-foreground/40">—</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="py-10 text-sm text-muted-foreground">
              No products in this category yet.
            </p>
          )}

          {/* Empty state hint - only show on 'all' or if items exist */}
          {filter === "all" && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="py-8"
            >
              <p className="text-xs text-muted-foreground/40 leading-relaxed">
                More products in the works. Follow along on{" "}
                <a
                  href="https://x.com/amanagarwalx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground/60 hover:text-muted-foreground underline underline-offset-2 transition-colors"
                >
                  X (Twitter)
                </a>{" "}
                for updates.
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
