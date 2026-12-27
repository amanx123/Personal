"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

interface Post {
  slug: string;
  frontmatter: {
    title: string;
    publishedAt: string;
    tag: string;
    summary: string;
    imageUrl?: string;
    isDraft?: string;
    readingTime?: string;
  };
  content: React.ReactElement;
}

interface BlogsProps {
  allPosts: Post[];
}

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
  "engineering",
  "ai",
  "distributed systems",
  "web3",
  "personal",
];

export default function Blogs({ allPosts }: BlogsProps) {
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag") || "all";

  const filteredPosts =
    tag === "all"
      ? allPosts
      : allPosts.filter((post) => {
          const postTag = post.frontmatter.tag.toLowerCase();
          if (tag === "engineering") {
            return (
              postTag.includes("development") ||
              postTag.includes("system-design") ||
              postTag.includes("dsa") ||
              postTag.includes("web3") ||
              postTag.includes("design") ||
              postTag.includes("ui/ux")
            );
          }
          if (tag === "ai") return postTag.includes("ai");
          if (tag === "distributed systems") {
            return (
              postTag.includes("distributed") ||
              postTag.includes("systems") ||
              postTag.includes("system-design")
            );
          }
          if (tag === "personal") {
            return (
              postTag.includes("personal") ||
              postTag.includes("entrepreneurship") ||
              postTag.includes("learn")
            );
          }
          if (tag === "web3") {
            return postTag.includes("web3");
          }
          return false;
        });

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
            Writing
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed"
          >
            Thoughts on engineering, building startups, and software craft.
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
              href={t === "all" ? "/blogs" : `/blogs?tag=${encodeURIComponent(t)}`}
              aria-current={tag === t ? "true" : undefined}
              className={[
                "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                tag === t
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
              ].join(" ")}
            >
              {t === "ai"
                ? "AI"
                : t === "all"
                  ? "All"
                  : t
                      .split(" ")
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(" ")}
            </Link>
          ))}
        </motion.div>
      </motion.div>

      {/* Posts list */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="divide-y divide-border/30"
      >
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, i) => (
            <motion.div key={post.slug} custom={i} variants={fadeUp}>
              <Link
                href={`/blogs/${post.slug}`}
                className="group flex items-start justify-between gap-6 py-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                    {post.frontmatter.title}
                  </p>
                  {post.frontmatter.summary && (
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 max-w-lg">
                      {post.frontmatter.summary}
                    </p>
                  )}
                </div>
                <div className="flex-shrink-0 flex flex-col items-end gap-1 pt-0.5">
                  <span className="text-[11px] text-muted-foreground/60 tabular-nums whitespace-nowrap">
                    {new Date(post.frontmatter.publishedAt).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                  </span>
                  {post.frontmatter.readingTime && (
                    <span className="text-[10px] text-muted-foreground/40 whitespace-nowrap">
                      {post.frontmatter.readingTime}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12"
          >
            <p className="text-sm text-muted-foreground">
              No posts in this category yet.
            </p>
            <Link
              href="/blogs"
              className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mt-3"
            >
              View all posts
              <ArrowRight
                size={12}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
