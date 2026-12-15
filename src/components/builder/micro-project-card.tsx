"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Github } from "lucide-react";
import type { MicroProjectStatus } from "@/lib/data";

export interface MicroProjectCardProps {
  title: string;
  status: MicroProjectStatus;
  stack: string;
  summary: string;
  learned: string;
  demoUrl?: string;
  githubUrl?: string;
  tags?: string;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

const statusConfig: Record<MicroProjectStatus, { label: string; variant: "success" | "warning" | "muted" }> = {
  shipped: { label: "Shipped", variant: "success" },
  "in-progress": { label: "In Progress", variant: "warning" },
  archived: { label: "Archived", variant: "muted" },
};

export const MicroProjectCard = React.forwardRef<HTMLDivElement, MicroProjectCardProps>(
  (
    {
      title,
      status,
      stack,
      summary,
      learned,
      demoUrl,
      githubUrl,
      tags,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const stackItems = stack.split(",").map((s) => s.trim()).filter(Boolean);
    const tagItems = tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const { label, variant } = statusConfig[status] ?? statusConfig["in-progress"];

    return (
      <Card
        ref={ref}
        className={cn("flex flex-col h-full hover:shadow-md transition-shadow", className)}
        {...attributes}
        {...props}
      >
        <CardContent className="flex flex-col gap-4 pt-6 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-base leading-tight">{title}</h3>
            <Badge variant={variant} className="shrink-0 font-mono text-xs">
              {label}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>

          <div className="rounded-md bg-muted/50 px-3 py-2.5 border border-border/50">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
              What I learned
            </p>
            <p className="text-sm leading-relaxed">{learned}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {stackItems.map((item) => (
              <Badge key={item} variant="outline" className="text-xs font-mono">
                {item}
              </Badge>
            ))}
            {tagItems.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        {(demoUrl || githubUrl) && (
          <CardFooter className="gap-4 pt-0">
            {demoUrl && (
              <a
                href={demoUrl}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Live demo <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-3 h-3" /> GitHub
              </a>
            )}
          </CardFooter>
        )}
      </Card>
    );
  }
);

MicroProjectCard.displayName = "MicroProjectCard";
