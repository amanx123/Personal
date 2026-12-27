"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/app/site.config";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Youtube,
  Instagram,
} from "lucide-react";
import { SiDiscord, SiTelegram, SiX } from "react-icons/si";
import { useEffect, useState } from "react";

const socials = [
  { icon: SiX, href: siteConfig.socials.twitter, label: "X", filled: true },
  { icon: Github, href: siteConfig.socials.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: siteConfig.socials.youtube, label: "YouTube" },
  { icon: Instagram, href: siteConfig.socials.instagram, label: "Instagram" },
].filter((s) => s.href);

const communities = [
  { 
    name: "Discord", 
    href: siteConfig.socials.discord, 
    icon: SiDiscord,
    hoverClass: "hover:text-[#5865F2] hover:border-[#5865F2]/30 hover:bg-[#5865F2]/5",
  },
  { 
    name: "Telegram", 
    href: siteConfig.socials.telegram, 
    icon: SiTelegram,
    hoverClass: "hover:text-[#0088cc] hover:border-[#0088cc]/30 hover:bg-[#0088cc]/5",
  }
].filter(c => c.href);

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <>
      {/* ── Mobile header ─────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 flex items-center justify-between px-5 bg-background/95 backdrop-blur-sm border-b border-border/40">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <div className="relative w-7 h-7 rounded-full overflow-hidden bg-muted ring-1 ring-border/50">
            <Image
              src={siteConfig.profile.avatar}
              alt={siteConfig.profile.name}
              fill
              className="object-cover"
            />
          </div>
          <span className="text-[13px] font-semibold tracking-tight text-foreground">
            {siteConfig.profile.name.split(" ")[0]}
            <span className="text-foreground/60 font-medium">
              {" "}
              {siteConfig.profile.name.split(" ")[1]}
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
        >
          {open ? (
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </header>

      {/* ── Mobile overlay menu ───────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-40 bg-background flex flex-col pt-14 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col min-h-full px-6 py-8 gap-8"
            >
              {/* Profile */}
              <div className="flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-muted flex-shrink-0 ring-1 ring-border/60">
                  <Image
                    src={siteConfig.profile.avatar}
                    alt={siteConfig.profile.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[15px] font-semibold tracking-tight text-foreground">
                    {siteConfig.profile.name}
                  </p>
                  <p className="text-[12.5px] font-medium text-foreground/70 mt-0.5 leading-tight">
                    {siteConfig.profile.role}
                  </p>
                  
                  {/* Socials */}
                  <div className="flex items-center gap-0.5 mt-3 -ml-1.5">
                    {socials.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
                      >
                        {s.filled ? (
                          <s.icon size={13} aria-hidden="true" />
                        ) : (
                          <s.icon size={15} strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

                  {/* Nav */}
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {siteConfig.nav.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center py-3 text-[14px] font-medium transition-colors border-b border-border/20",
                      isActive(item.path)
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Communities */}
              <div className="flex flex-col gap-1.5 mt-auto">
                {communities.map((c) => (
                  <Link
                    key={c.name}
                    href={c.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3.5 px-4 py-3 rounded-xl text-[14px] font-medium border border-border/20 bg-secondary/20 text-muted-foreground transition-all",
                      c.hoverClass
                    )}
                  >
                    <c.icon size={16} aria-hidden="true" />
                    {c.name}
                  </Link>
                ))}
                  </div>
                  </motion.div>
                  </motion.div>
                  )}
                  </AnimatePresence>


      {/* ── Desktop sidebar ───────────────────────────────── */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-60 flex-col border-r border-border/40 bg-background/50 backdrop-blur-xl px-6 py-8">
        {/* Profile */}
        <Link href="/" className="flex items-center gap-3.5 group mb-6 pl-1">
          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0 ring-1 ring-border/60 group-hover:ring-foreground/10 transition-all duration-300">
            <Image
              src={siteConfig.profile.avatar}
              alt={siteConfig.profile.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[14px] font-semibold tracking-tight text-foreground truncate">
              {siteConfig.profile.name}
            </span>
            <span className="text-[11.5px] font-medium text-foreground/65 mt-0.5 leading-tight">
              {siteConfig.profile.role}
            </span>
          </div>
        </Link>

        {/* Socials */}
        <div className="flex items-center gap-0.5 mb-10 pl-0.5">
          {socials.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all duration-200"
            >
              {s.filled ? (
                <s.icon size={13} aria-hidden="true" />
              ) : (
                <s.icon size={15} strokeWidth={1.75} aria-hidden="true" />
              )}
            </Link>
          ))}
        </div>

        {/* Nav */}
        <nav aria-label="Main navigation" className="flex-1 flex flex-col gap-1 overflow-y-auto no-scrollbar pr-2 -mr-2">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive(item.path) ? "page" : undefined}
              className={cn(
                "relative flex items-center px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-300",
                isActive(item.path)
                  ? "text-foreground bg-secondary/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.02)]"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/40",
              )}
            >
              {isActive(item.path) && (
                <motion.span
                  layoutId="sidebar-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-foreground rounded-r-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="mt-8 space-y-6">
          {/* Communities */}
          <div className="grid grid-cols-2 gap-2 px-1">
            {communities.map((c) => (
              <Link
                key={c.name}
                href={c.href!}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex flex-col items-center justify-center gap-2 py-3 rounded-xl text-[11px] font-medium border border-border/10 bg-secondary/20 text-muted-foreground transition-all duration-300 active:scale-[0.98]",
                  c.hoverClass
                )}
              >
                <c.icon size={16} aria-hidden="true" />
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
