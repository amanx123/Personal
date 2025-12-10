'use client'
import { useState } from "react"
import { Quicksand } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
import Modal from 'react-modal'
import { ArrowUpRight, X } from "lucide-react"
import { motion } from 'framer-motion'

interface ProjectCardProps {
    project: {
        logoUrl: string;
        imageUrl: string;
        title: string;
        description: string;
        type: string[];
        summary: string;
        productionLink?: string;
        demoLink?: string;
        githubLink?: string;
    }
}

const quicksand = Quicksand({ subsets: ['latin'], display: 'swap', variable: '--font-quicksand', })

export default function ProjectCard({ project }: ProjectCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    function openModal() {
        setIsModalOpen(true)
    }

    function closeModal() {
        setIsModalOpen(false)
    }

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-xl bg-card card-shadow-hover hover:border-primary/20 border border-border/50 transition-all duration-300"
        >
            <div
                className="p-6 space-y-4 cursor-pointer h-full flex flex-col"
                onClick={openModal}
            >
                {/* Logo and Title */}
                <div className="flex items-center space-x-4">
                    <div className="relative h-12 w-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                        <Image
                            src={project?.logoUrl}
                            alt={project?.title}
                            fill
                            className="object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{project?.title}</h3>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm flex-grow">{project?.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {project?.type?.map(tag => (
                        <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border/50"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Links */}
                {(project?.productionLink || project?.githubLink) && (
                    <div className="flex items-center pt-2 space-x-3 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {project?.productionLink && (
                            <Link
                                href={project.productionLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-primary hover:underline"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Live <ArrowUpRight size={14} />
                            </Link>
                        )}
                        {project?.githubLink && (
                            <Link
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-foreground/70 hover:text-foreground"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Code <ArrowUpRight size={14} />
                            </Link>
                        )}
                    </div>
                )}
            </div>

            {/* Gradient border effect */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-in-out" />

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onRequestClose={closeModal}
                className="outline-none"
                style={{
                    overlay: {
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        backdropFilter: 'blur(8px)',
                        zIndex: 50,
                    },
                    content: {
                        maxWidth: '750px',
                        height: 'auto',
                        maxHeight: '85vh',
                        margin: 'auto',
                        padding: '2rem',
                        overflow: 'auto',
                        backgroundColor: 'hsl(var(--card))',
                        color: 'hsl(var(--card-foreground))',
                        borderRadius: 'var(--radius)',
                        border: '1px solid hsl(var(--border))',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                    },
                }}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">{project?.title}</h2>
                    <button
                        className="p-1 rounded-full hover:bg-muted transition-colors"
                        onClick={closeModal}
                    >
                        <X size={20} />
                    </button>
                </div>

                {project?.imageUrl && (
                    <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
                        <Image
                            src={project.imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {project?.type?.map(tag => (
                            <span
                                key={tag}
                                className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <p className="text-muted-foreground">
                        {project?.summary || project?.description}
                    </p>

                    <div className="flex gap-4 pt-2">
                        {project?.productionLink && (
                            <Link
                                href={project.productionLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                                View Live Project
                            </Link>
                        )}
                        {project?.githubLink && (
                            <Link
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-md bg-muted text-foreground hover:bg-muted/70 transition-colors"
                            >
                                View Code
                            </Link>
                        )}
                    </div>
                </div>
            </Modal>
        </motion.div>
    )
}