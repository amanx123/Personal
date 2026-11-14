"use client";

import { useState } from "react";
import { Check, Info } from "lucide-react";

const questions = [
  { id: 1, text: "Do you need the model to have knowledge of very recent or private data?", weight: "rag" },
  { id: 2, text: "Do you need to cite sources or provide the exact text being referenced?", weight: "rag" },
  { id: 3, text: "Do you need the model to learn a specific style, format, or specialized tone?", weight: "finetune" },
  { id: 4, text: "Is your goal to perform a complex, repetitive task with very specific constraints?", weight: "finetune" },
  { id: 5, text: "Do you have a large dataset of high-quality examples (1000+)?", weight: "finetune" },
  { id: 6, text: "Do you need to minimize hallucinations for factual queries?", weight: "rag" },
];

export function FineTuneVsRagHelper() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (id: number) => {
    setAnswers({ ...answers, [id]: !answers[id] });
  };

  const ragScore = Object.entries(answers).filter(([id, val]) => val && questions.find(q => q.id === parseInt(id))?.weight === "rag").length;
  const ftScore = Object.entries(answers).filter(([id, val]) => val && questions.find(q => q.id === parseInt(id))?.weight === "finetune").length;

  const totalPossibleRag = questions.filter(q => q.weight === "rag").length;
  const totalPossibleFt = questions.filter(q => q.weight === "finetune").length;

  const recommendation = ragScore >= ftScore ? "Retrieval-Augmented Generation (RAG)" : "Fine-Tuning";

  return (
    <div className="space-y-6 p-4 max-h-[70vh] overflow-y-auto">
      <div className="space-y-3">
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => toggleAnswer(q.id)}
            className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
              answers[q.id] ? "bg-foreground/5 border-foreground/20 shadow-sm" : "bg-secondary/20 border-border/50 opacity-70 hover:opacity-100"
            }`}
          >
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
              answers[q.id] ? "bg-foreground border-foreground text-background" : "border-muted-foreground/30"
            }`}>
              {answers[q.id] && <Check size={12} strokeWidth={3} />}
            </div>
            <span className="text-xs font-medium leading-snug">{q.text}</span>
          </button>
        ))}
      </div>

      <div className="p-5 rounded-2xl bg-secondary/50 border border-border/50 text-center space-y-3">
        <div className="space-y-1">
          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Recommendation</p>
          <p className="text-xl font-bold tracking-tight">{recommendation}</p>
        </div>
        
        <p className="text-xs text-muted-foreground leading-relaxed px-4">
          {recommendation === "Retrieval-Augmented Generation (RAG)" 
            ? "RAG is generally better for factual tasks and when you need to provide the model with up-to-date or proprietary information. It's cheaper to set up and easier to verify."
            : "Fine-tuning is best when you need the model to master a specific style, tone, or format that it can't achieve through prompting alone, or for very specialized tasks."}
        </p>

        <div className="flex justify-center gap-4 pt-2">
          <div className="text-center">
            <p className="text-[10px] font-bold text-muted-foreground">RAG Score</p>
            <p className="text-sm font-semibold">{ragScore}/{totalPossibleRag}</p>
          </div>
          <div className="w-px h-8 bg-border/50 self-center" />
          <div className="text-center">
            <p className="text-[10px] font-bold text-muted-foreground">FT Score</p>
            <p className="text-sm font-semibold">{ftScore}/{totalPossibleFt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
