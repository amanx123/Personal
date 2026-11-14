"use client";

import { useParams } from "next/navigation";
import { Back } from "@/components/back";
import {
  StartupRunwayCalculator,
  CofounderEquitySplit,
  InvoiceGenerator,
  FineTuneVsRagHelper,
  PitchDeckAdvisor,
  GenericAiTool,
} from "@/components/tools";

const toolsMap: Record<string, { name: string; description: string; component: React.ReactNode }> = {
  "product-ideas-researcher": {
    name: "Product Ideas Researcher & Validator",
    description: "AI-powered market research and validation for your next big idea.",
    component: (
      <GenericAiTool
        title="Product Idea"
        placeholder="Describe your product idea..."
        systemPrompt="You are a market researcher..."
      />
    ),
  },
  "domain-finder": {
    name: "Startup Domain Name Finder",
    description: "Find the perfect domain name for your startup with AI suggestions.",
    component: (
      <GenericAiTool
        title="Keywords"
        placeholder="Enter keywords about your startup..."
        systemPrompt="Suggest 5 domain names..."
      />
    ),
  },
  "fine-tune-vs-rag": {
    name: "Fine-tune vs RAG Helper",
    description: "Decision matrix to help you choose between fine-tuning or RAG for your AI needs.",
    component: <FineTuneVsRagHelper />,
  },
  "runway-calculator": {
    name: "Startup Runway Calculator",
    description: "Calculate your runway based on cash, burn, and revenue.",
    component: <StartupRunwayCalculator />,
  },
  "equity-split": {
    name: "Cofounder Equity Split Calculator",
    description: "Fairly divide equity among your cofounding team based on contributions.",
    component: <CofounderEquitySplit />,
  },
  "pitch-deck-advisor": {
    name: "Startup Pitch Deck Slide Advisor",
    description: "Expert advice on what slides to include and what content they need.",
    component: <PitchDeckAdvisor />,
  },
  "yc-reviewer": {
    name: "YC Application Reviewer",
    description: "AI-driven feedback for your YC startup application answers.",
    component: (
      <GenericAiTool
        title="Application Answer"
        placeholder="Paste your YC application answer here..."
        systemPrompt="Review this YC answer..."
      />
    ),
  },
  "invoice-generator": {
    name: "Invoice Generator",
    description: "Minimalist invoice creation for your freelance work and startups.",
    component: <InvoiceGenerator />,
  },
};

export default function ToolPage() {
  const params = useParams();
  const slug = params.slug as string;
  const tool = toolsMap[slug];

  if (!tool) {
    return (
      <div className="space-y-6">
        <Back />
        <div className="py-20 text-center">
          <h1 className="text-xl font-semibold">Tool not found</h1>
          <p className="text-sm text-muted-foreground">The tool you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-6">
        <Back />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {tool.name}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
            {tool.description}
          </p>
        </div>
      </div>

      <div className="max-w-2xl border border-border/50 rounded-2xl bg-secondary/10 overflow-hidden">
        {tool.component}
      </div>
    </div>
  );
}
