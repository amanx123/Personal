import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gear & Stack | Aman Agarwal",
  description: "Hardware, software, and productivity setup.",
};

const hardware = [
  { name: "MacBook Air", note: "Primary machine" },
  { name: '27" Monitor ×2', note: "Dual display setup" },
  { name: "Mechanical Keyboard", note: "Daily driver" },
];

const software = [
  { name: "Cursor", note: "AI-first code editor" },
  { name: "Claude Code", note: "Autonomous coding agent" },
  { name: "Opencode", note: "Open source AI coding" },
  { name: "Command Code", note: "Coding agent with taste" },
  { name: "Codex", note: "OpenAI coding model" },
  { name: "Antigravity", note: "Window management" },
  { name: "Ghostty", note: "Terminal" },
  { name: "Dia Browser", note: "Primary browser" },
  { name: "Notion", note: "Knowledge & project management" },
  { name: "Apple Notes", note: "Quick capture" },
  { name: "Excalidraw", note: "Diagrams & whiteboarding" },
];

type GearItem = { name: string; note: string };

function GearSection({ title, items }: { title: string; items: GearItem[] }) {
  return (
    <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-x-6">
      <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-0.5">
        {title}
      </span>
      <div className="divide-y divide-border/30">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-baseline justify-between gap-4 py-2.5"
          >
            <span className="text-sm text-foreground/85 font-medium leading-snug">
              {item.name}
            </span>
            <span className="text-xs text-muted-foreground/60 text-right flex-shrink-0 leading-snug">
              {item.note}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GearPage() {
  return (
    <div className="space-y-0">
      {/* Header */}
      <div className="pb-10 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Gear & Stack
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
          Hardware and software I use daily to build products.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-0 divide-y divide-border/40">
        <div className="py-8">
          <GearSection title="Hardware" items={hardware} />
        </div>
        <div className="py-8">
          <GearSection title="Software" items={software} />
        </div>
      </div>
    </div>
  );
}
