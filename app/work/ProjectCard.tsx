"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProjectCardProps {
  project: {
    logoUrl: string;
    imageUrl: string;
    title: string;
    description: string;
    type: string[];
    summary: string;
    productionLink?: string;
    demoLink?: string;
    githubLink?: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group w-full h-full text-left cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-xl"
        >
          <div className="relative h-full flex flex-col gap-4 rounded-xl border border-border/40 bg-card/30 p-5 transition-all duration-200 hover:border-border/70 hover:bg-secondary/30">
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border/20">
                <Image
                  src={project.logoUrl}
                  alt={project.title}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="text-muted-foreground opacity-0 group-hover:opacity-60 transition-opacity mt-0.5"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1.5 flex-grow">
              <h3 className="text-sm font-semibold text-foreground leading-snug">
                {project.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.type
                .filter((tag) => tag !== "random")
                .slice(0, 2)
                .map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-md bg-muted/80 text-muted-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
            </div>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-lg border-border/50 bg-background p-0 overflow-hidden">
        {/* Project image */}
        {project.imageUrl && (
          <div className="relative aspect-[16/7] w-full overflow-hidden bg-muted border-b border-border/30">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              sizes="(max-width: 512px) 100vw, 512px"
              className="object-cover opacity-90"
            />
          </div>
        )}

        <div className="p-6 space-y-5">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border/20">
                <Image
                  src={project.logoUrl}
                  alt={project.title}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <DialogTitle className="text-base font-semibold text-foreground leading-none">
                  {project.title}
                </DialogTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  {project.type
                    .filter((tag) => tag !== "random")
                    .join(" · ")}
                </p>
              </div>
            </div>
          </DialogHeader>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.summary || project.description}
          </p>

          {/* Links */}
          {(project.productionLink || project.githubLink) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {project.productionLink && (
                <Link
                  href={project.productionLink}
                  target={project.productionLink.startsWith("/") ? undefined : "_blank"}
                  rel={project.productionLink.startsWith("/") ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md px-3.5 py-2 transition-colors"
                >
                  Visit site
                  <ArrowUpRight size={12} />
                </Link>
              )}
              {project.githubLink && (
                <Link
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border/50 rounded-md px-3.5 py-2 transition-colors"
                >
                  View source
                </Link>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
