import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";

const joinContentDir = (category: any) => {
  const contentDir = path.join(process.cwd(), "content/blogs/" + category);
  return contentDir;
};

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
  const learn = fs.readdirSync(joinContentDir("learn"));
  const ai = fs.readdirSync(joinContentDir("ai"));
  const personal = fs.readdirSync(joinContentDir("personal"));
  const development = fs.readdirSync(joinContentDir("development"));
  const systemDesign = fs.readdirSync(joinContentDir("system-design"));
  const dsa = fs.readdirSync(joinContentDir("dsa"));
  const web3 = fs.readdirSync(joinContentDir("web3"));
  const learnBlogs = await Promise.all(
    learn.map((fileName) => getBlogBySlug("learn", path.parse(fileName).name))
  );
  const dsaBlogs = await Promise.all(
    dsa.map((fileName) => getBlogBySlug("dsa", path.parse(fileName).name))
  );

  const aiBlogs = await Promise.all(
    ai.map((fileName) => getBlogBySlug("ai", path.parse(fileName).name))
  );

  const personalBlogs = await Promise.all(
    personal.map((fileName) =>
      getBlogBySlug("personal", path.parse(fileName).name)
    )
  );
  const developmentBlogs = await Promise.all(
    development.map((fileName) =>
      getBlogBySlug("development", path.parse(fileName).name)
    )
  );

  const systemDesignBlogs = await Promise.all(
    systemDesign.map((fileName) =>
      getBlogBySlug("system-design", path.parse(fileName).name)
    )
  );

  const web3Blogs = await Promise.all(
    web3.map((fileName) => getBlogBySlug("web3", path.parse(fileName).name))
  );

  const blogs = [
    ...learnBlogs,
    ...aiBlogs,
    ...personalBlogs,
    ...developmentBlogs,
    ...systemDesignBlogs,
    ...web3Blogs,
    ...dsaBlogs,
  ];

  return blogs;
}
export const getBySlug = async (slug: string) => {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find((blog) => blog.slug === slug);
  return blog;
};
