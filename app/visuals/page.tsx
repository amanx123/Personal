import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Visuals | Aman Agarwal",
  description: "Photography and filmmaking portfolio.",
};

const categories = [
  { name: "Street", count: 0 },
  { name: "Travel", count: 0 },
  { name: "Architecture", count: 0 },
  { name: "Portraits", count: 0 },
];

export default function VisualsPage() {
  return (
    <div className="space-y-0">
      {/* Header */}
      <div className="pb-10 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Visuals
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
          Photography and film. Capturing the world between lines of code.
        </p>
      </div>

      {/* Category list */}
      <div className="divide-y divide-border/40">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="flex items-center justify-between gap-4 py-4"
          >
            <span className="text-sm font-medium text-foreground/70">
              {cat.name}
            </span>
            <span className="text-xs text-muted-foreground/40 tabular-nums">
              {cat.count === 0 ? "—" : `${cat.count} photos`}
            </span>
          </div>
        ))}
      </div>

      {/* Coming soon notice */}
      <div className="pt-10 pb-2">
        <p className="text-xs text-muted-foreground/40 leading-relaxed">
          Gallery coming soon. In the meantime, see some shots on{" "}
          <a
            href="https://instagram.com/amanagarwal.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-muted-foreground/60 hover:text-muted-foreground underline underline-offset-2 transition-colors"
          >
            Instagram
            <ArrowUpRight size={11} />
          </a>
          .
        </p>
      </div>
    </div>
  );
}
