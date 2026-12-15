"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FeatureColumnProps {
  icon?: string;
  headline?: string;
  description?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const FeatureColumn = React.forwardRef<HTMLDivElement, FeatureColumnProps>(
  (
    {
      icon = "🚀",
      headline = "Feature Headline",
      description = "A compelling description of this feature that explains the value it provides to users.",
      alignment = "center",
      className,
      attributes,
      builderBlock: _builderBlock,
      builderState: _builderState,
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
        className={cn(
          "flex flex-col gap-4 p-6",
          alignmentClasses[alignment],
          className
        )}
        {...attributes}
        {...props}
      >
        <div className="text-5xl mb-2" role="img" aria-label="Feature icon">
          {icon}
        </div>
        
        <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
          {headline}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    );
  }
);

FeatureColumn.displayName = "FeatureColumn";
