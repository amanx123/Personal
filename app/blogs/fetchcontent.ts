import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";

const joinContentDir = (category: any) => {
  const contentDir = path.join(process.cwd(), "content/blogs/" + category);
  return contentDir;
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
  }>({
    source: fileContent,
    options: { parseFrontmatter: true },
  });
  return {
    frontmatter,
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
// export function getAllBlogSlugs() {
//   const files = fs.readdirSync(contentDir);
//   const slugs = files.map((fileName) => fileName.replace(".mdx", ""));
//   return slugs;
// }
