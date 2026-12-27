import type { Metadata } from "next";
import Build9Studio from "./build9";

export const metadata: Metadata = {
  title: "Build9 Labs",
  description:
    "Engineering studio and applied AI lab by Aman Agarwal. Custom software systems, AI agents, production RAG pipelines, and full-stack products.",
  keywords: [
    "Build9 Labs",
    "Build9",
    "AI Integrations",
    "Software Development",
    "Applied AI Studio",
    "AI Agents",
    "RAG",
    "Next.js Development",
    "Full-Stack Engineering",
    "Aman Agarwal",
  ],
};

export default function Build9Page() {
  return <Build9Studio />;
}
