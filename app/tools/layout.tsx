import type { Metadata } from "next";
import { siteConfig } from "@/app/site.config";

export const metadata: Metadata = {
  title: siteConfig.pages.tools.title,
  description: siteConfig.pages.tools.description,
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
