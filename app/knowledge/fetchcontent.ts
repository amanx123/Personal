import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";

const KNOWLEDGE_CATEGORIES = [
  "books",
  "entrepreneurship",
  "miscellaneous",
  "people",
  "philosophy",
] as const;

const joinContentDir = (category: string) => {
  return path.join(process.cwd(), "content/knowledge", category);
};

function readMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"));
}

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
    KNOWLEDGE_CATEGORIES.map((category) => {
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
// export function getAllBlogSlugs() {
//   const files = fs.readdirSync(contentDir);
//   const slugs = files.map((fileName) => fileName.replace(".mdx", ""));
//   return slugs;
// }
