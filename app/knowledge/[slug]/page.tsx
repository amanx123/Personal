import { Back } from "@/components/back";
import ScrollProgress from "@/components/ScrollProgress";
import { getBySlug } from "../fetchcontent";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBySlug(slug);
  return {
    title: post?.frontmatter.title
      ? `${post.frontmatter.title} | Aman Agarwal`
      : "Knowledge | Aman Agarwal",
    description: post?.frontmatter.summary,
  };
}

export default async function KnowledgePost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBySlug(slug);

  if (!post) {
    return (
      <div className="py-12 space-y-3">
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
          404
        </p>
        <p className="text-sm text-muted-foreground">Entry not found.</p>
      </div>
    );
  }

  const publishedAt = post.frontmatter.publishedAt;
  const formattedDate = publishedAt
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(publishedAt))
    : "";

  return (
    <>
      <ScrollProgress />
      <article className="space-y-0">
        {/* Header */}
        <div className="pb-10 space-y-6">
          <Back />

          <div className="space-y-3">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground leading-snug">
              {post.frontmatter.title}
            </h1>
            {post.frontmatter.summary && (
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                {post.frontmatter.summary}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground/60 pt-1 border-t border-border/40 pt-4">
            {formattedDate && (
              <time dateTime={publishedAt}>{formattedDate}</time>
            )}
            {post.frontmatter.readingTime && (
              <>
                <span>·</span>
                <span>{post.frontmatter.readingTime}</span>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-sm prose-neutral dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-foreground/80 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground prose-a:text-foreground prose-a:underline prose-a:underline-offset-4 prose-a:decoration-border hover:prose-a:decoration-foreground prose-a:transition-colors prose-li:text-foreground/80 prose-li:marker:text-muted-foreground prose-img:rounded-lg prose-img:border prose-img:border-border/30 prose-code:text-foreground prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:font-medium prose-code:before:content-none prose-code:after:content-none prose-blockquote:border-l-border/50 prose-blockquote:text-muted-foreground prose-hr:border-border/30">
          {post.content}
        </div>
      </article>
    </>
  );
}
