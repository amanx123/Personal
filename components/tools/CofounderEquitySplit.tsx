"use client";

import { useState } from "react";

const factors = [
  { id: "idea", label: "Original Idea", weight: 0.1 },
  { id: "business", label: "Business/Sales Experience", weight: 0.2 },
  { id: "technical", label: "Technical Expertise/Building", weight: 0.3 },
  { id: "commitment", label: "Full-time Commitment", weight: 0.25 },
  { id: "investment", label: "Personal Capital Invested", weight: 0.15 },
];

export function CofounderEquitySplit() {
  const [cofounders, setCofounders] = useState([
    { name: "Cofounder 1", scores: { idea: 1, business: 1, technical: 1, commitment: 1, investment: 1 } },
    { name: "Cofounder 2", scores: { idea: 1, business: 1, technical: 1, commitment: 1, investment: 1 } },
  ]);

  const updateScore = (cfIdx: number, factorId: string, score: number) => {
    const newCfs = [...cofounders];
    // @ts-ignore
    newCfs[cfIdx].scores[factorId] = score;
    setCofounders(newCfs);
  };

  const calculateEquity = () => {
    const totalScores = cofounders.map((cf) => {
      return factors.reduce((sum, factor) => {
        // @ts-ignore
        return sum + cf.scores[factor.id] * factor.weight;
      }, 0);
    });

    const sumTotal = totalScores.reduce((a, b) => a + b, 0);
    return totalScores.map((score) => (score / sumTotal) * 100);
  };

  const results = calculateEquity();

  return (
    <div className="space-y-6 p-4 max-h-[70vh] overflow-y-auto">
      <p className="text-xs text-muted-foreground leading-relaxed italic">
        Note: This is a simplified framework. Always consult a legal professional for final agreements.
      </p>

      {cofounders.map((cf, cfIdx) => (
        <div key={cfIdx} className="space-y-4 p-4 rounded-xl bg-secondary/20 border border-border/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">{cf.name}</h3>
            <span className="text-sm font-bold text-foreground">{results[cfIdx].toFixed(1)}%</span>
          </div>

          <div className="space-y-3">
            {factors.map((factor) => (
              <div key={factor.id} className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase font-medium text-muted-foreground">
                    {factor.label}
                  </label>
                  <span className="text-[10px] font-medium">
                    {/* @ts-ignore */}
                    {cf.scores[factor.id]} / 10
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  // @ts-ignore
                  value={cf.scores[factor.id]}
                  onChange={(e) => updateScore(cfIdx, factor.id, parseInt(e.target.value))}
                  className="w-full h-1.5 bg-secondary border border-border/50 rounded-lg appearance-none cursor-pointer accent-foreground"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={() => setCofounders([...cofounders, { name: `Cofounder ${cofounders.length + 1}`, scores: { idea: 1, business: 1, technical: 1, commitment: 1, investment: 1 } }])}
        className="w-full py-2 text-xs font-medium border border-dashed border-border rounded-lg hover:bg-secondary/50 transition-colors"
      >
        + Add Cofounder
      </button>
    </div>
  );
}
