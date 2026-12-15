"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MetricBadgeProps {
  value: string;
  label: string;
  variant?: "positive" | "neutral" | "negative";
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

const variantStyles = {
  positive: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  neutral: "bg-secondary text-secondary-foreground border-border",
  negative: "bg-destructive/10 text-destructive border-destructive/20",
};

export const MetricBadge = React.forwardRef<HTMLDivElement, MetricBadgeProps>(
  ({ value, label, variant = "positive", className, attributes, builderBlock, builderState, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex flex-col items-center justify-center rounded-lg border px-4 py-3 gap-0.5",
          variantStyles[variant],
          className
        )}
        {...attributes}
        {...props}
      >
        <span className="text-2xl font-bold tabular-nums leading-none">{value}</span>
        <span className="text-xs font-medium opacity-75 leading-none">{label}</span>
      </div>
    );
  }
);

MetricBadge.displayName = "MetricBadge";
