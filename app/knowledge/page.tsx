import { Metadata } from "next";
import AllKnowledge from "./allKnowledge";
import { getAllBlogs } from "./fetchcontent";

export const metadata: Metadata = {
  title: "Knowledge | Aman Agarwal",
  description: "Notes, learnings, and things I find worth remembering.",
};

export default async function KnowledgePage() {
  const allBlogs = await getAllBlogs();
  const publishedBlogs = allBlogs.filter(
    (blog) => blog.frontmatter.isDraft === "false",
  );

  return <AllKnowledge allBlogs={publishedBlogs} />;
}
