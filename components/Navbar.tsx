'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'Blog', path: '/blog' },
    { name: 'Knowledge', path: '/knowledge' },
    { name: 'Other', path: '/other' }
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/40">
            <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-xl font-semibold hover:text-emerald-100 transition-colors duration-300">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-cyan-200">Aman{" "}</span>
                        <span>Agarwal</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => {
                            const isActive =
                                (item.path === '/' && pathname === '/') ||
                                (item.path !== '/' && pathname.startsWith(item.path));

                            return (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    className="relative py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                                >
                                    <span>{item.name}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-200 to-cyan-200"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-foreground p-1 hover:bg-muted rounded-md"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                    className="md:hidden px-6 py-4 bg-card border-b border-border/40"
                >
                    <div className="flex flex-col space-y-4">
                        {navItems.map((item) => {
                            const isActive =
                                (item.path === '/' && pathname === '/') ||
                                (item.path !== '/' && pathname.startsWith(item.path));

                            return (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-foreground/80'} hover:text-foreground transition-colors`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </motion.div>
            )}
        </nav>
    );
}

