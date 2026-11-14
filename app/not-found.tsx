import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center min-h-[60vh] space-y-6">
      <div className="space-y-2">
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
          404
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
          This page doesn&apos;t exist or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft
          size={14}
          className="transition-transform group-hover:-translate-x-0.5"
        />
        Back home
      </Link>
    </div>
  );
}
