import { Metadata } from 'next';
import Blogs from "./blogs";
import { getAllBlogs } from "./fetchcontent";

export const metadata: Metadata = {
    title: 'Blog | Aman Agarwal',
    description: "Technical articles and blogs by Aman Agarwal"
};

export const revalidate = 0;

export default async function BlogsPage() {
    const allBlogs = await getAllBlogs()
    const publishedBlogs = allBlogs.filter((blog) => blog.frontmatter.isDraft === 'false')

    return (
        <div className="text-foreground max-w-4xl mx-auto py-16">
            <Blogs allPosts={publishedBlogs} />
        </div>
    )
}


