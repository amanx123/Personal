"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface Post {
    slug: string;
    frontmatter: {
        title: string;
        publishedAt: string;
        tag: string;
        summary: string;
        imageUrl?: string;
        isDraft?: string;
        readingTime?: string;
    }
    content: React.ReactElement;
}

interface BlogsProps {
    allPosts: Post[];
}

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 15 }
    }
};

const stagger = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const tags = ['all', 'development', 'system-design', 'dsa', 'learn', 'ai', 'entrepreneurship'];

export default function Blogs({ allPosts }: BlogsProps) {
    const searchParams = useSearchParams();
    const tag = searchParams.get('tag');
    const filteredPosts = tag ? allPosts.filter((post) => post.frontmatter.tag.includes(tag)) : allPosts;

    return (
        <div className="space-y-12">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="space-y-4"
            >
                <motion.h1
                    variants={fadeIn}
                    className="text-3xl md:text-4xl font-bold text-gradient-primary"
                >
                    Writing & Thoughts
                </motion.h1>

                <motion.p
                    variants={fadeIn}
                    className="text-muted-foreground max-w-2xl"
                >
                    Articles, guides, and reflections on technology, development, and entrepreneurship.
                    Here I share what I've learned and what I'm thinking about.
                </motion.p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="flex flex-wrap gap-2 py-2"
            >
                {tags.map(tagName => (
                    <Link
                        key={tagName}
                        href={tagName === 'all' ? '/blogs' : `/blogs?tag=${tagName}`}
                        className={`px-4 py-2 rounded-lg text-sm transition-colors ${(!tag && tagName === 'all') || tag === tagName
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card hover:bg-card-hover text-foreground/80 border border-border/50'
                            }`}
                    >
                        {tagName.charAt(0).toUpperCase() + tagName.slice(1)}
                    </Link>
                ))}
            </motion.div>

            <motion.div
                className="grid gap-6"
                variants={stagger}
                initial="hidden"
                animate="visible"
            >
                {filteredPosts.length > 0 ? (
                    filteredPosts.map(post => (
                        <motion.div
                            key={post.slug}
                            variants={fadeIn}
                            className="group"
                        >
                            <Link
                                href={`/blogs/${post.slug}`}
                                className="block w-full rounded-xl bg-card hover:bg-card-hover border border-border/50 hover:border-primary/20 card-shadow-hover transition-all duration-300 p-6 space-y-4"
                            >
                                <div className="flex flex-wrap gap-2">
                                    <span
                                        className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary"
                                    >
                                        {post.frontmatter.tag}
                                    </span>
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold group-hover:text-gradient-primary transition-colors duration-300 mb-2">
                                        {post.frontmatter.title}
                                    </h2>

                                    <p className="text-muted-foreground line-clamp-2">
                                        {post.frontmatter.summary}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={14} />
                                        <span>
                                            {new Date(post.frontmatter.publishedAt).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </span>
                                    </div>

                                    {post.frontmatter.readingTime && (
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            <span>{post.frontmatter.readingTime}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center pt-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Read article <ArrowRight size={14} className="ml-1" />
                                </div>
                            </Link>
                        </motion.div>
                    ))
                ) : (
                    <motion.div
                        variants={fadeIn}
                        className="text-center py-12"
                    >
                        <h3 className="text-xl font-medium mb-2">No articles found</h3>
                        <p className="text-muted-foreground">Try selecting a different tag or check back later!</p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    )
}