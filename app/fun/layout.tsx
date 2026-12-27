import type { Metadata } from "next";
import { siteConfig } from "@/app/site.config";

export const metadata: Metadata = {
  title: siteConfig.pages.fun.title,
  description: siteConfig.pages.fun.description,
};

export default function FunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
