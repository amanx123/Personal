"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Gamepad2,
  Globe,
  Keyboard,
  Orbit,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  gameGenreLabels,
  gameGenres,
  games,
  gameStatusLabels,
  type GameGenre,
  type GameItem,
  type GameStatus,
} from "./gamesData";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease, delay: i * 0.05 },
  }),
};

const iconMap = {
  gamepad: Gamepad2,
  keyboard: Keyboard,
  cpu: Cpu,
  sparkles: Sparkles,
  globe: Globe,
  orbit: Orbit,
};

const statusStyles: Record<GameStatus, { dot: string; text: string }> = {
  live: { dot: "bg-emerald-500", text: "text-emerald-500/80" },
  beta: { dot: "bg-amber-500", text: "text-amber-500/80" },
  soon: { dot: "bg-muted-foreground/40", text: "text-muted-foreground/60" },
};

function GameTile({ game, size = "md" }: { game: GameItem; size?: "sm" | "md" }) {
  const Icon = iconMap[game.icon ?? "gamepad"];
  const dimensions = size === "sm" ? "w-10 h-10" : "w-11 h-11";

  if (game.logoUrl) {
    return (
      <div
        className={`relative ${dimensions} rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border/30`}
      >
        <Image
          src={game.logoUrl}
          alt={game.title}
          fill
          sizes="44px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center ${dimensions} rounded-lg bg-secondary/80 flex-shrink-0 border border-border/40 text-foreground/75`}
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </div>
  );
}

function StatusBadge({ status }: { status: GameStatus }) {
  const style = statusStyles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${style.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {gameStatusLabels[status]}
    </span>
  );
}

function GameCard({ game }: { game: GameItem }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group w-full h-full text-left cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-xl"
        >
          <div className="relative h-full flex flex-col gap-4 rounded-xl border border-border/40 bg-card/30 p-5 transition-all duration-200 hover:border-border/70 hover:bg-secondary/30">
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <GameTile game={game} />
              <div className="flex items-center gap-2">
                <StatusBadge status={game.status} />
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="text-muted-foreground opacity-0 group-hover:opacity-60 transition-opacity"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1.5 flex-grow">
              <h2 className="text-sm font-semibold text-foreground leading-snug">
                {game.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {game.description}
              </p>
            </div>

            {/* Footer metadata */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-md bg-muted/80 text-muted-foreground/70">
                  {gameGenreLabels[game.genre]}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-md bg-muted/50 text-muted-foreground/55">
                  {game.platform}
                </span>
              </div>
              <span className="text-[11px] font-medium text-muted-foreground/45 tabular-nums flex-shrink-0">
                {game.year}
              </span>
            </div>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-lg border-border/50 bg-background p-0 overflow-hidden">
        {game.imageUrl && (
          <div className="relative aspect-[16/7] w-full overflow-hidden bg-muted border-b border-border/30">
            <Image
              src={game.imageUrl}
              alt={game.title}
              fill
              sizes="(max-width: 512px) 100vw, 512px"
              className="object-cover opacity-90"
            />
          </div>
        )}

        <div className="p-6 space-y-5">
          <DialogHeader>
            <div className="flex items-start justify-between gap-4 pr-6">
              <div className="flex items-center gap-3 min-w-0">
                <GameTile game={game} size="sm" />
                <div className="min-w-0">
                  <DialogTitle className="text-base font-semibold text-foreground leading-tight">
                    {game.title}
                  </DialogTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    {gameGenreLabels[game.genre]} · {game.platform} · {game.year}
                  </p>
                </div>
              </div>
              <div className="pt-0.5 flex-shrink-0">
                <StatusBadge status={game.status} />
              </div>
            </div>
          </DialogHeader>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {game.summary}
          </p>

          {game.highlights && game.highlights.length > 0 && (
            <ul className="space-y-2 border-t border-border/30 pt-4">
              {game.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed"
                >
                  <span
                    className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground/50 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {game.playUrl && (
              <Link
                href={game.playUrl}
                target={game.playUrl.startsWith("/") ? undefined : "_blank"}
                rel={game.playUrl.startsWith("/") ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md px-3.5 py-2 transition-colors"
              >
                Play now
                <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            )}
            {game.sourceUrl && (
              <Link
                href={game.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border/50 rounded-md px-3.5 py-2 transition-colors"
              >
                View source
              </Link>
            )}
            {!game.playUrl && !game.sourceUrl && (
              <p className="text-xs text-muted-foreground/60">
                In development — playable link coming soon.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function GamesShowcase() {
  const [filter, setFilter] = useState<"all" | GameGenre>("all");

  const filteredGames =
    filter === "all" ? games : games.filter((game) => game.genre === filter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial="hidden" animate="visible" className="space-y-6">
        <div className="space-y-2">
          <motion.h1
            custom={0}
            variants={fadeUp}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Games
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            className="text-sm text-muted-foreground leading-relaxed max-w-lg"
          >
            Playable experiments, interactive worlds, and games I&apos;m building
            for the browser.
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-wrap gap-1.5"
        >
          {gameGenres.map((genre) => (
            <button
              key={genre.value}
              type="button"
              aria-pressed={filter === genre.value}
              onClick={() => setFilter(genre.value)}
              className={[
                "px-3 py-1 rounded-md text-xs font-medium transition-all duration-150",
                filter === genre.value
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground bg-secondary/60 hover:bg-secondary",
              ].join(" ")}
            >
              {genre.label}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {filteredGames.length > 0 ? (
            filteredGames.map((game, idx) => (
              <motion.div
                key={`${filter}-${game.slug}`}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <GameCard game={game} />
              </motion.div>
            ))
          ) : (
            <p className="col-span-full py-10 text-sm text-muted-foreground">
              No games in this category yet.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
