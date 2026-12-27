import { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/app/site.config";
import Research from "./research";

export function generateMetadata(): Metadata {
  if (!siteConfig.features.showResearch) {
    return {};
  }

  return {
    title: "Research & Authored Work | Aman Agarwal",
    description:
      "Papers, books, technical specifications, and systems implementations. Engineering research published across multiple formats.",
  };
}

export default function ResearchPage() {
  if (!siteConfig.features.showResearch) {
    notFound();
  }

  return <Research />;
}
