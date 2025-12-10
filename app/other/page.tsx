'use client'

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, BookOpen, ShoppingBag, ArrowRight } from 'lucide-react';

type OtherType = 'guides' | 'courses' | 'products'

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

// Content for categories
const content = {
    guides: [
        {
            title: "Solopreneur's Guide To Marketing",
            description: "I'm a solopreneur and I've been marketing my own businesses for a while now. I've learned a lot of things and I'm still learning. I've decided to write about my learnings and experiences in this guide.",
            link: '/other/guides/solo-marketing',
            icon: Book
        },
        {
            title: "Kickstart Your Machine Learning Journey",
            description: "This guide is for anyone who wants to learn machine learning. I'm going to walk you through the basics of machine learning and how to get started.",
            link: '/other/guides/kickstart-machine-learning',
            icon: Book
        }
    ],
    courses: [
        {
            title: "Build a production ready Full Stack AI SaaS",
            description: "Build an AI powered SaaS using Nextjs, Typescript, OpenAI, Tailwind CSS and more.",
            link: '/other/diy-courses/fullstack-ai-saas',
            icon: BookOpen
        },
        {
            title: "Build your own RAG based AI SaaS",
            description: "Build your own RAG based AI SaaS using Langchain / LlamaIndex, Nextjs, Typescript, Anthropic (Claude), Tailwind CSS etc.",
            link: '/other/diy-courses/rag-ai-saas',
            icon: BookOpen
        },
        {
            title: "Build a Full Stack web app using MERN stack",
            description: "Use all the latest technologies and coding best practices to build a production ready Full Stack app using MERN stack.",
            link: '/other/diy-courses/mern-stack',
            icon: BookOpen
        }
    ],
    products: [
        {
            title: "Premium Notion Templates",
            description: "Beautifully designed Notion templates to boost your productivity and organization.",
            link: '/other/products/notion-templates',
            icon: ShoppingBag
        }
    ]
};

export default function Other() {
    const [filter, setFilter] = useState<OtherType>('guides');
    const currentContent = content[filter];

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className='py-16 max-w-4xl mx-auto'
        >
            {/* Header */}
            <div className="space-y-6 mb-12">
                <motion.h1
                    variants={fadeIn}
                    className="text-3xl md:text-4xl font-bold"
                >
                    <span className="text-gradient-primary">Resources &</span> Other Content
                </motion.h1>

                <motion.p
                    variants={fadeIn}
                    className="text-muted-foreground max-w-2xl"
                >
                    A collection of guides, courses, and digital products I've created to share my knowledge and experiences.
                </motion.p>
            </div>

            {/* Filter Tabs */}
            <motion.div
                variants={fadeIn}
                className="flex flex-wrap gap-2 mb-10"
            >
                <button
                    onClick={() => setFilter('guides')}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${filter === 'guides'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card hover:bg-card-hover text-foreground/80 border border-border/50'
                        }`}
                >
                    <Book size={16} />
                    Guides
                </button>
                <button
                    onClick={() => setFilter('courses')}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${filter === 'courses'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card hover:bg-card-hover text-foreground/80 border border-border/50'
                        }`}
                >
                    <BookOpen size={16} />
                    DIY Courses
                </button>
                <button
                    onClick={() => setFilter('products')}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${filter === 'products'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card hover:bg-card-hover text-foreground/80 border border-border/50'
                        }`}
                >
                    <ShoppingBag size={16} />
                    Digital Products
                </button>
            </motion.div>

            {/* Content Cards */}
            <motion.div
                variants={stagger}
                key={filter} // This forces a remount when filter changes
                initial="hidden"
                animate="visible"
                className="grid gap-6"
            >
                {currentContent.map((item, index) => (
                    <motion.div
                        key={index}
                        variants={fadeIn}
                        whileHover={{ y: -4 }}
                        className="group"
                    >
                        <Link href={item.link} className='block'>
                            <div className='p-6 rounded-xl bg-card hover:bg-card-hover border border-border/50 hover:border-primary/20 card-shadow-hover transition-all duration-300'>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                                        <item.icon size={20} />
                                    </div>
                                    <h3 className='text-xl font-medium group-hover:text-gradient-primary transition-colors duration-300'>
                                        {item.title}
                                    </h3>
                                </div>
                                <p className='text-sm text-muted-foreground mb-4'>{item.description}</p>
                                <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Read more <ArrowRight size={14} className="ml-1" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}

                {currentContent.length === 0 && (
                    <motion.div variants={fadeIn} className="text-center py-12">
                        <h3 className="text-xl font-medium mb-2">Coming Soon</h3>
                        <p className="text-muted-foreground">More content will be added here soon!</p>
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    )
}
