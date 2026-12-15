"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export interface HeroSectionProps {
  heading?: string;
  subheading?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  alignment?: "left" | "center" | "right";
  showSecondaryButton?: boolean;
  backgroundImage?: string;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  (
    {
      heading = "Growth Engineering That Scales.",
      subheading = "I build the systems that turn marketing into a revenue engine — lead qualification, performance optimization, design systems, and GTM infrastructure.",
      primaryButtonText = "Work With Me",
      primaryButtonLink = "/work-with-me",
      secondaryButtonText = "View Case Studies",
      secondaryButtonLink = "/case-studies",
      alignment = "center",
      showSecondaryButton = true,
      backgroundImage,
      className,
      attributes,
      builderState: _builderState,
      builderBlock: _builderBlock,
      ...props
    },
    ref,
  ) => {
    const alignmentClasses = {
      left: "text-left items-start",
      center: "text-center items-center",
      right: "text-right items-end",
    };

    return (
      <section
        ref={ref}
        className={cn("relative w-full py-20 md:py-32", className)}
        {...attributes}
        {...props}
      >
        {backgroundImage && (
          <div
            className="absolute inset-0 -z-10 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        )}

        <div
          className={cn(
            "container mx-auto max-w-6xl flex flex-col gap-6",
            alignmentClasses[alignment],
          )}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {heading}
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
            {subheading}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            {primaryButtonText && (
              <Button size="lg" asChild>
                <Link href={primaryButtonLink}>{primaryButtonText}</Link>
              </Button>
            )}

            {showSecondaryButton && secondaryButtonText && (
              <Button variant="outline" size="lg" asChild>
                <Link href={secondaryButtonLink}>{secondaryButtonText}</Link>
              </Button>
            )}
          </div>
        </div>
      </section>
    );
  },
);

HeroSection.displayName = "HeroSection";
