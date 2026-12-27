import type { Metadata } from "next";
import { siteConfig } from "@/app/site.config";

export const metadata: Metadata = {
  title: siteConfig.pages.resources.title,
  description: siteConfig.pages.resources.description,
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
