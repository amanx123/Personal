'use client'

import { motion } from 'framer-motion'
import { ReactNode, useEffect, useState } from 'react'

export default function AnimatedWrapper({
    children,
}: {
    children: ReactNode
}) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    }

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="relative max-w-5xl mx-auto px-6 py-16"
        >
            {/* Subtle gradient background */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-primary/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-secondary/5 to-transparent" />
                <div className="absolute top-[5%] right-[10%] w-[25rem] h-[25rem] bg-accent/10 rounded-full blur-[8rem] -z-10" />
                <div className="absolute top-[40%] left-[10%] w-[25rem] h-[25rem] bg-primary/10 rounded-full blur-[8rem] -z-10" />
            </div>

            {mounted && children}
        </motion.div>
    )
} 