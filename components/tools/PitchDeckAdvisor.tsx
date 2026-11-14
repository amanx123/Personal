"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

const slides = [
  { 
    title: "The Problem", 
    description: "What is the specific pain point you are solving?", 
    tips: ["Focus on one problem.", "Make it relatable.", "Use data if possible."] 
  },
  { 
    title: "The Solution", 
    description: "How does your product solve the problem?", 
    tips: ["Show, don't just tell.", "Keep it simple.", "Focus on value, not features."] 
  },
  { 
    title: "Market Opportunity", 
    description: "How big is the market and who are you targeting?", 
    tips: ["Define TAM, SAM, SOM.", "Show market trends.", "Be realistic."] 
  },
  { 
    title: "Business Model", 
    description: "How do you make money?", 
    tips: ["Pricing strategy.", "Revenue streams.", "Unit economics."] 
  },
  { 
    title: "The Team", 
    description: "Why are you the right people to build this?", 
    tips: ["Highlight relevant experience.", "Mention previous wins.", "Show complementarity."] 
  },
];

export function PitchDeckAdvisor() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const toggleComplete = (idx: number) => {
    setCompleted(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  return (
    <div className="space-y-6 p-4 max-h-[70vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Recommended Slides</p>
        <p className="text-xs font-bold text-foreground">{completed.length} / {slides.length} Done</p>
      </div>

      <div className="space-y-3">
        {slides.map((slide, idx) => (
          <div 
            key={idx} 
            className={`rounded-xl border transition-all duration-200 overflow-hidden ${
              expanded === idx ? "border-foreground/20 bg-secondary/30 ring-1 ring-foreground/5" : "border-border/50 bg-secondary/10"
            }`}
          >
            <div 
              className="flex items-center justify-between p-4 cursor-pointer"
              onClick={() => setExpanded(expanded === idx ? null : idx)}
            >
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleComplete(idx); }}
                  className={`transition-colors ${completed.includes(idx) ? "text-emerald-500" : "text-muted-foreground/30 hover:text-muted-foreground"}`}
                >
                  <CheckCircle2 size={18} fill={completed.includes(idx) ? "currentColor" : "none"} />
                </button>
                <span className={`text-sm font-semibold tracking-tight ${completed.includes(idx) ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {slide.title}
                </span>
              </div>
              {expanded === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>

            {expanded === idx && (
              <div className="px-11 pb-5 space-y-3 animate-in fade-in duration-300">
                <p className="text-xs text-muted-foreground italic">{slide.description}</p>
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase text-foreground/70 tracking-widest">Expert Tips</p>
                  <ul className="space-y-1">
                    {slide.tips.map((tip, tIdx) => (
                      <li key={tIdx} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                        <span className="mt-1 w-1 h-1 rounded-full bg-foreground/20 shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
