"use client";

import { useState } from "react";

export function StartupRunwayCalculator() {
  const [cash, setCash] = useState<string>("");
  const [burn, setBurn] = useState<string>("");
  const [revenue, setRevenue] = useState<string>("");

  const cashNum = parseFloat(cash) || 0;
  const burnNum = parseFloat(burn) || 0;
  const revenueNum = parseFloat(revenue) || 0;

  const netBurn = burnNum - revenueNum;
  const runway = netBurn > 0 ? cashNum / netBurn : Infinity;

  return (
    <div className="space-y-6 p-4">
      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Current Cash ($)
          </label>
          <input
            type="number"
            value={cash}
            onChange={(e) => setCash(e.target.value)}
            placeholder="e.g. 100000"
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Monthly Burn ($)
          </label>
          <input
            type="number"
            value={burn}
            onChange={(e) => setBurn(e.target.value)}
            placeholder="e.g. 15000"
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Monthly Revenue ($)
          </label>
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            placeholder="e.g. 5000"
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-all"
          />
        </div>
      </div>

      <div className="p-4 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Estimated Runway
        </p>
        <p className="text-3xl font-semibold tracking-tight">
          {netBurn <= 0
            ? "∞"
            : isFinite(runway)
            ? `${runway.toFixed(1)} months`
            : "N/A"}
        </p>
        {netBurn <= 0 && cashNum > 0 && (
          <p className="text-[10px] text-emerald-500 font-medium">
            Default Alive: Cash flow positive or break-even
          </p>
        )}
        {netBurn > 0 && (
          <p className="text-[10px] text-amber-500 font-medium">
            Net Burn: ${netBurn.toLocaleString()} / month
          </p>
        )}
      </div>
    </div>
  );
}
