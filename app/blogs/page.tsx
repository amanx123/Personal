import { Metadata } from "next";
import { Suspense } from "react";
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

  return (
    <Suspense fallback={null}>
      <Blogs allPosts={publishedBlogs} />
    </Suspense>
  );
}
