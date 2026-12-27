export type NavGroup = "main" | "explore" | "more";

export interface NavItem {
  name: string;
  path: string;
  group: NavGroup;
  primary?: boolean;
}

const features = {
  showImpact: false,
  showResearch: false,
  showGames: true,
};

const nav: NavItem[] = [
  // Main
  { name: "home", path: "/", group: "main", primary: true },
  { name: "work", path: "/work", group: "main", primary: true },
  { name: "build9", path: "/build9", group: "main", primary: true },

  // Explore
  { name: "blog", path: "/blogs", group: "explore", primary: true },
  { name: "knowledge", path: "/knowledge", group: "explore" },
  ...(features.showGames
    ? [{ name: "games", path: "/games", group: "explore" as const, primary: true }]
    : []),
  { name: "fun", path: "/fun", group: "explore" },
  { name: "tools", path: "/tools", group: "explore" },
  ...(features.showResearch
    ? [{ name: "research", path: "/research", group: "explore" as const }]
    : []),

  // More
  { name: "videos", path: "/videos", group: "more" },
  { name: "visuals", path: "/visuals", group: "more" },
  { name: "resources", path: "/resources", group: "more" },
  { name: "products", path: "/products", group: "more" },
  { name: "gear", path: "/gear", group: "more" },
];

export const navGroups: { id: NavGroup; label?: string }[] = [
  { id: "main" },
  { id: "explore", label: "Explore" },
  { id: "more", label: "More" },
];

export const siteConfig = {
  features,
  metadata: {
    title: "Aman Agarwal",
    description: "Engineer & Founder. I build software and startups.",
    keywords: [
      "Aman Agarwal",
      "Engineer",
      "Founder",
      "Next.js",
      "React",
      "Portfolio",
      "Startups",
      "LLMs",
      "AI",
    ],
    url: "https://amanagarwal.io",
    ogImage: "/og-image.png",
  },
  profile: {
    name: "Aman Agarwal",
    role: "Engineer & Founder",
    bio: "I build software and startups.",
    avatar: "/me.jpg",
    email: "amanagarwalx1@gmail.com",
  },
  socials: {
    twitter: "https://x.com/amanagarwalx",
    github: "https://github.com/amanx123",
    linkedin: "https://linkedin.com/in/amanagarwalx",
    youtube: "https://youtube.com/@amanagarwalx",
    instagram: "https://instagram.com/amanagarwal.ai",
    discord: "https://discord.gg/your-link",
    telegram: "https://t.me/your-link",
  },
  nav,
  pages: {
    work: {
      title: "Work",
      description: "Building startups and products with a focus on simplicity, utility, and craft.",
    },
    build9: {
      title: "Build9 Labs",
      description: "Applied AI engineering studio. Designing and deploying custom software, intelligent agents, and production LLM integrations.",
    },
    research: {
      title: "Research & Authored Work",
      description: "Papers, books, technical specifications, and systems implementations.",
    },
    fun: {
      title: "Fun Builds",
      description: "Experiments, weekend hacks, and side projects.",
    },
    games: {
      title: "Games",
      description: "Playable experiments, interactive worlds, and browser games.",
    },
    blogs: {
      title: "Writing",
      description: "Thoughts on engineering, and building products.",
    },
    knowledge: {
      title: "Knowledge",
      description: "Notes, learnings, and things I find worth remembering.",
    },
    tools: {
      title: "Tools",
      description: "Useful mini-tools and utilities I've built.",
    },
    visuals: {
      title: "Visuals",
      description: "Photography and filmmaking portfolio.",
    },
    videos: {
      title: "Videos",
      description: "Podcast, tutorials, and experiments.",
    },
    resources: {
      title: "Resources",
      description: "Curated bookmarks, articles, and tools.",
    },
    products: {
      title: "Products",
      description: "Digital products and templates.",
    },
    gear: {
      title: "Gear & Stack",
      description: "Hardware, software, and productivity setup.",
    },
  },
};
