import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";

const BLOG_CATEGORIES = [
  "learn",
  "ai",
  "personal",
  "development",
  "system-design",
  "dsa",
  "web3",
] as const;

const joinContentDir = (category: string) => {
  return path.join(process.cwd(), "content/blogs", category);
};

function readMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"));
}

const components = {
  img: (props: any) => (
    <div className="relative w-full h-[400px] my-8 rounded-xl overflow-hidden border border-border/50 bg-muted">
      <Image
        src={props.src}
        alt={props.alt || "Blog Image"}
        fill
        className="object-cover hover:scale-105 transition-transform duration-500"
      />
    </div>
  ),
  a: ({ href, children }: any) => {
    if (href?.startsWith("/")) {
      return (
        <Link href={href} className="text-primary hover:underline underline-offset-4">
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline underline-offset-4"
      >
        {children}
      </a>
    );
  },
};

export async function getBlogBySlug(category: string, slug: string) {
  const fileName = slug + ".mdx";
  const filePath = path.join(joinContentDir(category), fileName);
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { frontmatter, content } = await compileMDX<{
    title: string;
    publishedAt: string;
    summary: string;
    imageUrl?: string;
    tag: string;
    isDraft?: string;
    readingTime?: string;
  }>({
    source: fileContent,
    options: { parseFrontmatter: true },
    components: components,
  });
  // Simple reading time calculation
  const words = fileContent.split(/\s+/g).length;
  const minutes = Math.ceil(words / 200);
  const readingTime = `${minutes} min read`;

  return {
    frontmatter: { ...frontmatter, readingTime },
    content,
    slug: path.parse(fileName).name,
  };
}

export async function getAllBlogs() {
  const categoryLists = await Promise.all(
    BLOG_CATEGORIES.map((category) => {
      const files = readMdxFiles(joinContentDir(category));
      return Promise.all(
        files.map((fileName) =>
          getBlogBySlug(category, path.parse(fileName).name)
        )
      );
    })
  );
  return categoryLists.flat();
}
export const getBySlug = async (slug: string) => {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find((blog) => blog.slug === slug);
  return blog;
};
