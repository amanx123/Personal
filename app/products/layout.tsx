import type { Metadata } from "next";
import { siteConfig } from "@/app/site.config";

export const metadata: Metadata = {
  title: siteConfig.pages.products.title,
  description: siteConfig.pages.products.description,
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
