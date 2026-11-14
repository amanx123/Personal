import { Metadata } from "next";
import Research from "./research";

export const metadata: Metadata = {
  title: "Research & Authored Work | Aman Agarwal",
  description:
    "Papers, books, technical specifications, and systems implementations. Engineering research published across multiple formats.",
};

export default function ResearchPage() {
  return <Research />;
}
