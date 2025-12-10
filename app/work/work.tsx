'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Project from "./ProjectCard"
import { projects } from './projects'

type ProjectType = 'all' | 'open-source' | 'mobile' | 'random' | 'tools' | 'ai' | 'web'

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

const projectFilters = [
    { value: 'all', label: 'All Projects' },
    { value: 'web', label: 'Web Apps' },
    { value: 'mobile', label: 'Mobile Apps' },
    { value: 'ai', label: 'AI Projects' },
    { value: 'open-source', label: 'Open Source' },
    { value: 'tools', label: 'Tools' },
    { value: 'random', label: 'Random' }
];

export default function Work() {
    const [filter, setFilter] = useState<ProjectType>('all')

    const filteredProjects = projects.filter(project => {
        if (filter === 'all') return true
        return project.type.includes(filter)
    })

    return (
        <div className="max-w-5xl mx-auto py-16">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="space-y-12"
            >
                {/* Header */}
                <div className="space-y-6">
                    <motion.h1
                        variants={fadeIn}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold"
                    >
                        <span className="text-gradient-primary">Projects &</span> Work
                    </motion.h1>

                    <motion.p
                        variants={fadeIn}
                        className="text-muted-foreground max-w-2xl"
                    >
                        Things I've built trying to put my dent in the universe. These range from web and mobile apps
                        to AI-powered tools and open-source projects.
                    </motion.p>
                </div>

                {/* Filters */}
                <motion.div
                    variants={fadeIn}
                >
                    <div className="flex flex-wrap gap-2 mb-8">
                        {projectFilters.map(projectFilter => (
                            <button
                                key={projectFilter.value}
                                onClick={() => setFilter(projectFilter.value as ProjectType)}
                                className={`px-4 py-2 rounded-lg text-sm transition-colors ${filter === projectFilter.value
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-card hover:bg-card-hover text-foreground/80 border border-border/50'
                                    }`}
                            >
                                {projectFilter.label}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={fadeIn}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((project, idx) => (
                            <Project
                                key={idx}
                                project={project}
                            />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <h3 className="text-xl font-medium mb-2">No projects found</h3>
                            <p className="text-muted-foreground">Try selecting a different category</p>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </div>
    )
}
