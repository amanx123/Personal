export type GameGenre = "multiplayer" | "skill" | "strategy" | "learning";
export type GameStatus = "live" | "beta" | "soon";

export interface GameItem {
  slug: string;
  title: string;
  description: string;
  summary: string;
  genre: GameGenre;
  status: GameStatus;
  platform: string;
  year: string;
  featured?: boolean;
  logoUrl?: string;
  imageUrl?: string;
  icon?: "gamepad" | "keyboard" | "cpu" | "sparkles" | "globe" | "orbit";
  playUrl?: string;
  sourceUrl?: string;
  highlights?: string[];
}

export const gameGenres: { value: "all" | GameGenre; label: string }[] = [
  { value: "all", label: "All" },
  { value: "multiplayer", label: "Multiplayer" },
  { value: "skill", label: "Skill" },
  { value: "strategy", label: "Strategy" },
  { value: "learning", label: "Learning" },
];

export const gameGenreLabels: Record<GameGenre, string> = {
  multiplayer: "Multiplayer",
  skill: "Skill",
  strategy: "Strategy",
  learning: "Learning",
};

export const gameStatusLabels: Record<GameStatus, string> = {
  live: "Live",
  beta: "Beta",
  soon: "Coming soon",
};

/**
 * Edit this list to add, reorder, or link playable games.
 * Setting `playUrl` or `sourceUrl` automatically enables action buttons.
 * Setting `featured: true` surfaces the game on the homepage.
 */
export const games: GameItem[] = [
  {
    slug: "playdex",
    title: "Playdex",
    description:
      "Fast-paced multiplayer gaming hub built for real-time matches with friends.",
    summary:
      "A lightweight multiplayer platform designed around instant lobbies, low-latency game state sync, and zero-friction browser play.",
    genre: "multiplayer",
    status: "soon",
    platform: "Browser",
    year: "2025",
    featured: true,
    logoUrl: "/playdex.png",
    icon: "gamepad",
    highlights: [
      "Instant shareable room links with no sign-up required",
      "Real-time WebSocket state sync for snappy turns",
      "Minimal UI focused on playability over clutter",
    ],
  },
  {
    slug: "typerx",
    title: "TyperX",
    description:
      "Precision typing speed game with real-time WPM tracking and accuracy drills.",
    summary:
      "A distraction-free typing game for building raw speed and accuracy through timed sprints, instant feedback, and clean performance breakdowns.",
    genre: "skill",
    status: "soon",
    platform: "Browser",
    year: "2025",
    featured: true,
    logoUrl: "/typerx.svg",
    imageUrl: "/typerx_image.png",
    icon: "keyboard",
    highlights: [
      "Live WPM, raw speed, and accuracy telemetry",
      "Short sprint modes designed for quick daily sessions",
      "Keyboard-first flow with instant restart",
    ],
  },
  {
    slug: "system-design-saga",
    title: "System Design Saga",
    description:
      "Gamified distributed systems challenges where architecture decisions have real trade-offs.",
    summary:
      "Solve scaling incidents, pick storage engines, and survive traffic spikes in interactive scenarios modeled after real production engineering.",
    genre: "strategy",
    status: "soon",
    platform: "Browser",
    year: "2025",
    featured: true,
    icon: "cpu",
    highlights: [
      "Scenario-based levels covering caching, queues, and sharding",
      "Instant feedback on latency, cost, and reliability trade-offs",
      "Built for engineers who prefer learning by doing",
    ],
  },
  {
    slug: "devquest",
    title: "DevQuest",
    description:
      "Interactive quest-based game for sharpening AI engineering and full-stack instincts.",
    summary:
      "Turn engineering concepts into short, playable missions with progressive difficulty across frontend, backend, and applied AI.",
    genre: "learning",
    status: "soon",
    platform: "Browser",
    year: "2025",
    icon: "sparkles",
    highlights: [
      "Bite-sized engineering missions and checkpoints",
      "Covers practical full-stack and AI workflow patterns",
      "Tracks mastery across topics without noisy gamification",
    ],
  },
  {
    slug: "world-order",
    title: "World Order",
    description:
      "Strategy-driven geography, economics, and geopolitics challenges in quick rounds.",
    summary:
      "Explore global connections, trade dynamics, and world facts through fast visual rounds that reward curiosity and pattern recognition.",
    genre: "strategy",
    status: "soon",
    platform: "Browser",
    year: "2024",
    icon: "globe",
    highlights: [
      "Short quiz and strategy rounds across global topics",
      "Clean map- and fact-driven progression",
      "Designed for replayability in a few minutes",
    ],
  },
  {
    slug: "nightspace",
    title: "Nightspace",
    description:
      "Interactive space exploration experience built out of curiosity for the cosmos.",
    summary:
      "A calm, atmospheric sandbox for exploring celestial scale, orbits, and deep-space concepts right in the browser.",
    genre: "learning",
    status: "soon",
    platform: "Browser",
    year: "2024",
    logoUrl: "/nightspace.png",
    icon: "orbit",
    highlights: [
      "Calm, dark-mode visual pacing tailored for exploration",
      "Interactive discovery notes on planets and deep space",
      "Zero clutter — just atmosphere and curiosity",
    ],
  },
];

export const featuredGames = games.filter((game) => game.featured);
