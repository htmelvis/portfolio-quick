"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface SectionHeaderProps {
  label?: string;
  heading: string;
  subheading?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    {
      label,
      heading,
      subheading,
      alignment = "left",
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const alignmentClasses = {
      left: "text-left items-start",
      center: "text-center items-center",
      right: "text-right items-end",
    };

    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-3", alignmentClasses[alignment], className)}
        {...attributes}
        {...props}
      >
        {label && (
          <Badge variant="secondary" className="w-fit font-mono text-xs uppercase tracking-widest">
            {label}
          </Badge>
        )}
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{heading}</h2>
        {subheading && (
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
            {subheading}
          </p>
        )}
      </div>
    );
  }
);

SectionHeader.displayName = "SectionHeader";
