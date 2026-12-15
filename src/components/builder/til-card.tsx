"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export interface TILCardProps {
  title: string;
  date: string;
  tag: string;
  body: string;
  link?: string;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const TILCard = React.forwardRef<HTMLDivElement, TILCardProps>(
  (
    {
      title,
      date,
      tag,
      body,
      link,
      className,
      attributes,
      builderBlock: _builderBlock,
      builderState: _builderState,
      ...props
    },
    ref,
  ) => {
    const formatted = new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return (
      <Card
        ref={ref}
        className={cn(
          "flex flex-col h-full hover:shadow-md transition-shadow",
          className,
        )}
        {...attributes}
        {...props}
      >
        <CardContent className="flex flex-col gap-3 pt-6 flex-1">
          <div className="flex items-center justify-between gap-2">
            <Badge
              variant="secondary"
              className="font-mono text-xs uppercase tracking-widest w-fit"
            >
              {tag}
            </Badge>
            <time className="text-xs text-muted-foreground tabular-nums">
              {formatted}
            </time>
          </div>
          <p className="font-semibold text-sm leading-snug">{title}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {body}
          </p>
        </CardContent>
        {link && (
          <CardFooter className="pt-0">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Read more <ArrowUpRight className="w-3 h-3" />
            </a>
          </CardFooter>
        )}
      </Card>
    );
  },
);

TILCard.displayName = "TILCard";
