import path from "node:path";
import { fileURLToPath } from "node:url";
import createMDX from "@next/mdx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    root: __dirname,
  },
  // Optionally, add any other Next.js config below
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "monday.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/agency",
        destination: "/build9",
        permanent: true,
      },
      {
        source: "/studio",
        destination: "/build9",
        permanent: true,
      },
      {
        source: "/build9-labs",
        destination: "/build9",
        permanent: true,
      },
      {
        source: "/labs",
        destination: "/build9",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
