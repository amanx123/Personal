import type { Metadata } from "next";
import { siteConfig } from "@/app/site.config";

export const metadata: Metadata = {
  title: siteConfig.pages.videos.title,
  description: siteConfig.pages.videos.description,
};

export default function VideosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
