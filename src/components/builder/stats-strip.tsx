"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatsStripProps {
  stat1Number?: string;
  stat1Label?: string;
  stat2Number?: string;
  stat2Label?: string;
  stat3Number?: string;
  stat3Label?: string;
  stat4Number?: string;
  stat4Label?: string;
  showStat1?: boolean;
  showStat2?: boolean;
  showStat3?: boolean;
  showStat4?: boolean;
  alignment?: "left" | "center" | "right";
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const StatsStrip = React.forwardRef<HTMLElement, StatsStripProps>(
  (
    {
      stat1Number = "180K+",
      stat1Label = "campaigns processed",
      stat2Number = "90%",
      stat2Label = "spam reduction",
      stat3Number = "50%",
      stat3Label = "faster launches",
      stat4Number = "15+",
      stat4Label = "years of experience",
      showStat1 = true,
      showStat2 = true,
      showStat3 = true,
      showStat4 = false,
      alignment = "center",
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const stats = [
      { number: stat1Number, label: stat1Label, show: showStat1 },
      { number: stat2Number, label: stat2Label, show: showStat2 },
      { number: stat3Number, label: stat3Label, show: showStat3 },
      { number: stat4Number, label: stat4Label, show: showStat4 },
    ].filter((stat) => stat.show);

    const alignmentClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    return (
      <section
        ref={ref}
        className={cn("w-full py-12 md:py-16 px-4 md:px-6 bg-muted/30", className)}
        {...attributes}
        {...props}
      >
        <div className="container mx-auto">
          <div
            className={cn(
              "grid gap-8 md:gap-12",
              stats.length === 1 && "grid-cols-1 max-w-md mx-auto",
              stats.length === 2 && "grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto",
              stats.length === 3 && "grid-cols-1 md:grid-cols-3 max-w-4xl mx-auto",
              stats.length === 4 && "grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
            )}
          >
            {stats.map((stat, index) => (
              <div key={index} className={cn("flex flex-col gap-2", alignmentClasses[alignment])}>
                <div className="text-4xl md:text-5xl font-bold text-primary">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);

StatsStrip.displayName = "StatsStrip";
