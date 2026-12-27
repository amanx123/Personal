const features = {
  showImpact: false,
  showResearch: false,
  showGames: true,
};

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
  nav: [
    { name: "home", path: "/" },
    { name: "work", path: "/work" },
    { name: "build9", path: "/build9" },
    ...(features.showResearch ? [{ name: "research", path: "/research" }] : []),
    { name: "fun", path: "/fun" },
    ...(features.showGames ? [{ name: "games", path: "/games" }] : []),
    { name: "blog", path: "/blogs" },
    { name: "knowledge", path: "/knowledge" },
    { name: "tools", path: "/tools" },
    { name: "visuals", path: "/visuals" },
    { name: "videos", path: "/videos" },
    { name: "resources", path: "/resources" },
    { name: "products", path: "/products" },
    { name: "gear", path: "/gear" },
  ],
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
