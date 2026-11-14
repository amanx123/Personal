import { Metadata } from "next";
import Blogs from "./blogs";
import { getAllBlogs } from "./fetchcontent";

export const metadata: Metadata = {
  title: "Writing | Aman Agarwal",
  description:
    "Thoughts on engineering, building startups, and software craft.",
};

export const revalidate = 0;

export default async function BlogsPage() {
  const allBlogs = await getAllBlogs();
  const publishedBlogs = allBlogs.filter(
    (blog) => blog.frontmatter.isDraft === "false",
  );

  return <Blogs allPosts={publishedBlogs} />;
}
