import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/app/site.config";
import GamesShowcase from "./games";

export function generateMetadata(): Metadata {
  if (!siteConfig.features.showGames) {
    return {};
  }

  return {
    title: siteConfig.pages.games.title,
    description: siteConfig.pages.games.description,
  };
}

export default function GamesPage() {
  if (!siteConfig.features.showGames) {
    notFound();
  }

  return <GamesShowcase />;
}
