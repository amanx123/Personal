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
  const blog = await getBySlug(slug);
  return {
    title: blog?.frontmatter.title,
    description: blog?.frontmatter.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBySlug(slug);

  if (!blog) {
    return (
      <div className="py-12">
        <p className="text-sm text-muted-foreground">Post not found.</p>
      </div>
    );
  }

  const publishedAt = blog.frontmatter.publishedAt;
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
      <article className="space-y-8">
        {/* Header */}
        <header className="space-y-5">
          <Back />

          <div className="space-y-3">
            <h1 className="text-xl font-semibold tracking-tight text-foreground leading-snug">
              {blog.frontmatter.title}
            </h1>

            <div className="flex items-center gap-2 text-xs text-muted-foreground/70">
              {formattedDate && (
                <time dateTime={publishedAt}>{formattedDate}</time>
              )}
              {blog.frontmatter.readingTime && (
                <>
                  <span className="text-border">·</span>
                  <span>{blog.frontmatter.readingTime}</span>
                </>
              )}
              {blog.frontmatter.tag && (
                <>
                  <span className="text-border">·</span>
                  <span className="uppercase tracking-wider text-[10px] font-medium">
                    {blog.frontmatter.tag.split(",")[0].trim()}
                  </span>
                </>
              )}
            </div>
          </div>

          {blog.frontmatter.summary && (
            <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/30 pt-5">
              {blog.frontmatter.summary}
            </p>
          )}
        </header>

        {/* Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none prose-sm prose-p:leading-relaxed prose-p:text-foreground/80 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground prose-a:text-foreground prose-a:underline prose-a:underline-offset-4 prose-a:decoration-border hover:prose-a:decoration-foreground prose-li:marker:text-muted-foreground prose-img:rounded-xl prose-img:border prose-img:border-border/30 prose-code:text-foreground prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[0.8em] prose-code:font-normal prose-pre:bg-muted prose-pre:border prose-pre:border-border/40 prose-blockquote:border-l-border/50 prose-blockquote:text-muted-foreground prose-hr:border-border/30">
          {blog.content}
        </div>
      </article>
    </>
  );
}
