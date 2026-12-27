"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Youtube,
  Instagram,
} from "lucide-react";
import { SiDiscord, SiTelegram, SiX } from "react-icons/si";
import { cn } from "@/lib/utils";
import { navGroups, siteConfig } from "@/app/site.config";

const ease = [0.22, 1, 0.36, 1] as const;

const socials = [
  { icon: SiX, href: siteConfig.socials.twitter, label: "X", filled: true },
  { icon: Github, href: siteConfig.socials.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: siteConfig.socials.youtube, label: "YouTube" },
  { icon: Instagram, href: siteConfig.socials.instagram, label: "Instagram" },
].filter((s) => Boolean(s.href));

const communities = [
  {
    name: "Discord",
    href: siteConfig.socials.discord,
    icon: SiDiscord,
    hoverClass:
      "hover:text-[#5865F2] hover:border-[#5865F2]/30 hover:bg-[#5865F2]/5",
  },
  {
    name: "Telegram",
    href: siteConfig.socials.telegram,
    icon: SiTelegram,
    hoverClass:
      "hover:text-[#0088cc] hover:border-[#0088cc]/30 hover:bg-[#0088cc]/5",
  },
].filter((c) => Boolean(c.href));

const primaryNavItems = siteConfig.nav.filter((item) => item.primary);

const groupedNav = navGroups
  .map((group) => ({
    ...group,
    items: siteConfig.nav.filter((item) => item.group === group.id),
  }))
  .filter((group) => group.items.length > 0);

function SocialLinks({
  size = "sm",
}: {
  size?: "sm" | "md";
}) {
  const isMd = size === "md";
  return (
    <div className={cn("flex items-center", isMd ? "gap-1 -ml-1.5" : "gap-0.5 -ml-1")}>
      {socials.map((s) => (
        <Link
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className={cn(
            "flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 active:scale-95 transition-all duration-200",
            isMd ? "w-10 h-10" : "w-8 h-8"
          )}
        >
          {s.filled ? (
            <s.icon size={isMd ? 14 : 13} aria-hidden="true" />
          ) : (
            <s.icon
              size={isMd ? 16 : 15}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </Link>
      ))}
    </div>
  );
}

function CommunityLinks({
  onSelect,
  compact = false,
}: {
  onSelect?: () => void;
  compact?: boolean;
}) {
  if (communities.length === 0) return null;

  return (
    <div className={cn("grid grid-cols-2", compact ? "gap-2" : "gap-2.5")}>
      {communities.map((c) => (
        <Link
          key={c.name}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSelect}
          className={cn(
            "flex items-center justify-center gap-2 rounded-xl font-medium border border-border/20 bg-secondary/20 text-muted-foreground active:scale-[0.98] transition-all duration-200",
            compact ? "py-2 px-2.5 text-[11px]" : "min-h-11 py-2.5 px-3 text-[13px]",
            c.hoverClass
          )}
        >
          <c.icon size={compact ? 14 : 16} aria-hidden="true" />
          <span>{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const activeNavItem = siteConfig.nav.find((item) => isActive(item.path));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <>
      {/* ── Mobile & Tablet top header (< 1024px) ─────────── */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="h-full flex items-center justify-between gap-3 px-4 sm:px-6 max-w-4xl mx-auto">
          {/* Brand (single avatar anchor across mobile & tablet) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 shrink-0"
            onClick={() => setOpen(false)}
          >
            <div className="relative w-7 h-7 rounded-full overflow-hidden bg-muted shrink-0 ring-1 ring-border/60">
              <Image
                src={siteConfig.profile.avatar}
                alt={siteConfig.profile.name}
                fill
                sizes="28px"
                priority
                className="object-cover"
              />
            </div>
            <span className="text-[13px] font-semibold tracking-tight text-foreground whitespace-nowrap">
              {siteConfig.profile.name.split(" ")[0]}
              <span className="hidden md:inline text-foreground/60 font-medium">
                {" "}
                {siteConfig.profile.name.split(" ")[1]}
              </span>
            </span>
            {activeNavItem && activeNavItem.path !== "/" && (
              <span className="sm:hidden text-xs text-muted-foreground/70 capitalize truncate">
                / {activeNavItem.name}
              </span>
            )}
          </Link>

          {/* Tablet inline primary nav (640px – 1023px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-0.5 rounded-full border border-border/40 bg-secondary/30 p-1"
          >
            {primaryNavItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "relative px-3 py-1.5 rounded-full text-xs font-medium capitalize whitespace-nowrap transition-colors duration-200",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="tablet-nav-active"
                      className="absolute inset-0 rounded-full bg-background border border-border/50"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 active:scale-95 transition-all shrink-0",
              "min-w-11 min-h-11 sm:min-w-0 sm:min-h-9 sm:px-2.5 sm:border sm:border-border/40 sm:bg-secondary/20"
            )}
          >
            <span className="hidden sm:inline text-xs font-medium">
              {open ? "Close" : "Menu"}
            </span>
            {open ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* ── Mobile & Tablet grouped sheet (< 1024px) ──────── */}
      <AnimatePresence>
        {open && (
          <div className="lg:hidden fixed inset-0 z-40 pt-14">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            />

            {/* Sheet panel */}
            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease }}
              className="relative max-h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background border-b border-border/50 shadow-2xl"
            >
              <div className="max-w-4xl mx-auto px-5 sm:px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-6">
                {/* Role & Socials (no duplicate avatar/name — anchored in top header) */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border/30">
                  <div>
                    <p className="text-xs font-medium text-foreground/85">
                      {siteConfig.profile.role}
                    </p>
                    <p className="text-[11px] text-muted-foreground/70 mt-0.5">
                      {siteConfig.profile.bio}
                    </p>
                  </div>
                  <SocialLinks size="md" />
                </div>

                {/* Grouped navigation */}
                <nav
                  aria-label="All pages"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-5"
                >
                  {groupedNav.map((group) => (
                    <div key={group.id} className="space-y-2">
                      <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60 px-2.5">
                        {group.label ?? "Main"}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-1 gap-1">
                        {group.items.map((item) => {
                          const active = isActive(item.path);
                          return (
                            <Link
                              key={item.path}
                              href={item.path}
                              aria-current={active ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "relative flex items-center min-h-10 px-2.5 py-2 rounded-lg text-[13.5px] font-medium capitalize transition-colors",
                                active
                                  ? "text-foreground bg-secondary/80"
                                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                              )}
                            >
                              {active && (
                                <span
                                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-foreground rounded-r-full"
                                  aria-hidden="true"
                                />
                              )}
                              {item.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>

                {/* Communities */}
                <div className="pt-4 border-t border-border/30">
                  <CommunityLinks onSelect={() => setOpen(false)} />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Desktop sticky sidebar (>= 1024px) ────────────── */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-dvh lg:w-56 lg:min-w-[224px] lg:shrink-0 xl:w-64 xl:min-w-[256px] flex-col border-r border-border/40 bg-background/60 backdrop-blur-xl px-5 xl:px-6 py-7">
        {/* Identity (single avatar anchor on desktop) */}
        <Link
          href="/"
          className="flex items-center gap-3 group mb-4 pl-1.5"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden bg-muted shrink-0 ring-1 ring-border/60 group-hover:ring-foreground/20 transition-all duration-300">
            <Image
              src={siteConfig.profile.avatar}
              alt={siteConfig.profile.name}
              fill
              sizes="36px"
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[13.5px] font-semibold tracking-tight text-foreground truncate">
              {siteConfig.profile.name}
            </span>
            <span className="text-[11px] font-medium text-muted-foreground mt-0.5 leading-tight truncate">
              {siteConfig.profile.role}
            </span>
          </div>
        </Link>

        {/* Socials */}
        <div className="mb-6 pl-1.5">
          <SocialLinks size="sm" />
        </div>

        {/* Grouped nav */}
        <nav
          aria-label="Main navigation"
          className="flex-1 min-h-0 overflow-y-auto no-scrollbar pr-1 -mr-1 space-y-5"
        >
          {groupedNav.map((group) => (
            <div key={group.id} className="space-y-1">
              {group.label && (
                <p className="px-2.5 pb-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground/50">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center px-2.5 py-1.5 rounded-lg text-[13px] font-medium capitalize transition-colors duration-200",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                    )}
                  >
                    {active && (
                      <>
                        <motion.span
                          layoutId="desktop-nav-bg"
                          className="absolute inset-0 rounded-lg bg-secondary/80"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                        <motion.span
                          layoutId="desktop-nav-pill"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-foreground rounded-r-full z-10"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      </>
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom communities */}
        <div className="mt-5 pt-4 border-t border-border/25">
          <CommunityLinks compact />
        </div>
      </aside>
    </>
  );
}
