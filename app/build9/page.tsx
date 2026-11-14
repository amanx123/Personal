import type { Metadata } from "next";
import Build9Studio from "./build9";

export const metadata: Metadata = {
  title: "Build9 Labs | Software Engineering & Applied AI Studio",
  description:
    "Engineering studio and applied AI lab by Aman Agarwal. Bespoke software systems, autonomous AI agents, production RAG pipelines, and scalable full-stack applications.",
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
