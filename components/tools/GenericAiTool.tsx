"use client";

import { useState } from "react";
import { Sparkles, Loader2, Send } from "lucide-react";

interface GenericAiToolProps {
  title: string;
  placeholder: string;
  systemPrompt: string;
  buttonText?: string;
}

export function GenericAiTool({ title, placeholder, systemPrompt, buttonText = "Generate" }: GenericAiToolProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);

    // Mock AI response for now
    setTimeout(() => {
      setResult(`Based on your input: "${input}", here are some insights:
      
1. Market Opportunity: High potential in the current landscape.
2. Recommendation: Focus on user experience and rapid iteration.
3. Next Steps: Build a minimal prototype and gather feedback.

(Note: This is a placeholder response as the AI backend is being integrated.)`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 p-4">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </label>
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-secondary/30 border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-all min-h-[120px] resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="absolute bottom-3 right-3 p-2 bg-foreground text-background rounded-lg disabled:opacity-50 transition-all hover:opacity-90"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            </button>
          </div>
        </div>

        {result && (
          <div className="p-5 rounded-xl bg-secondary/50 border border-border/50 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground">
              <Sparkles size={14} className="text-amber-500" />
              AI Insights
            </div>
            <div className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
