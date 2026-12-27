"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

const tags = [
  "all",
  "books",
  "entrepreneurship",
  "miscellaneous",
  "people",
  "philosophy",
];

export function AllKnowledge({ allBlogs }: any) {
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag") || "all";

  const filteredPosts =
    tag === "all"
      ? allBlogs
      : allBlogs.filter((post: any) => post.frontmatter.tag.includes(tag));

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
            Knowledge
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed"
          >
            Notes, learnings, and things I find worth remembering. Updated
            regularly.
          </motion.p>
        </div>

        {/* Tag filter */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap gap-1.5"
        >
          {tags.map((t) => (
            <Link
              key={t}
              href={t === "all" ? "/knowledge" : `/knowledge?tag=${encodeURIComponent(t)}`}
              aria-current={tag === t ? "true" : undefined}
              className={[
                "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                tag === t
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
              ].join(" ")}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Link>
          ))}
        </motion.div>
      </motion.div>

      {/* List */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="divide-y divide-border/30"
      >
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post: any, i: number) => (
            <motion.div key={post.slug} custom={i} variants={fadeUp}>
              <Link
                href={`/knowledge/${post.slug}`}
                className="group flex items-baseline justify-between gap-6 py-3.5"
              >
                <span className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                  {post.frontmatter.title}
                </span>
                <span className="text-[11px] text-muted-foreground/60 tabular-nums whitespace-nowrap flex-shrink-0">
                  {new Date(post.frontmatter.publishedAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    },
                  )}
                </span>
              </Link>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-10"
          >
            <p className="text-sm text-muted-foreground">
              Nothing in this category yet.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default AllKnowledge;
