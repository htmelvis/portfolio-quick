"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import { CaseStudyCard } from "./case-study-card";
import { TILCard } from "./til-card";
import { MicroProjectCard } from "./micro-project-card";
import type { MicroProjectStatus } from "@/lib/data";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ShowcaseCardType = "case-study" | "til" | "micro-project";

export interface ShowcaseItem {
  type?: ShowcaseCardType;
  isFeatured?: boolean;
  // Shared
  title?: string;
  // Case Study
  excerpt?: string;
  primaryMetric?: string;
  primaryMetricLabel?: string;
  secondaryMetric?: string;
  secondaryMetricLabel?: string;
  tags?: string;
  ctaText?: string;
  ctaLink?: string;
  // TIL
  date?: string;
  tag?: string;
  body?: string;
  link?: string;
  // Micro Project
  status?: string;
  stack?: string;
  summary?: string;
  learned?: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface ShowcaseSectionProps {
  heading?: string;
  label?: string;
  subheading?: string;
  showViewAll?: boolean;
  viewAllText?: string;
  viewAllLink?: string;
  items?: ShowcaseItem[];
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

// ─── Card renderer ────────────────────────────────────────────────────────────

function renderCard(item: ShowcaseItem) {
  switch (item.type) {
    case "case-study":
      return (
        <CaseStudyCard
          title={item.title ?? "Untitled Case Study"}
          excerpt={item.excerpt ?? ""}
          primaryMetric={item.primaryMetric}
          primaryMetricLabel={item.primaryMetricLabel}
          secondaryMetric={item.secondaryMetric}
          secondaryMetricLabel={item.secondaryMetricLabel}
          tags={item.tags ?? ""}
          ctaText={item.ctaText ?? "Read Case Study"}
          ctaLink={item.ctaLink ?? "#"}
          showMetrics
          showTags
        />
      );
    case "til":
      return (
        <TILCard
          title={item.title ?? "TIL"}
          date={item.date ?? new Date().toISOString().split("T")[0]}
          tag={item.tag ?? "general"}
          body={item.body ?? ""}
          link={item.link}
        />
      );
    case "micro-project":
      return (
        <MicroProjectCard
          title={item.title ?? "Untitled Project"}
          status={(item.status as MicroProjectStatus) ?? "in-progress"}
          stack={item.stack ?? ""}
          summary={item.summary ?? ""}
          learned={item.learned ?? ""}
          demoUrl={item.demoUrl}
          githubUrl={item.githubUrl}
          tags={item.tags}
        />
      );
    default:
      return null;
  }
}

// ─── Main Component ────────────────────────────────────────────────────────────

export const ShowcaseSection = React.forwardRef<
  HTMLElement,
  ShowcaseSectionProps
>(
  (
    {
      heading = "Featured Work",
      label,
      subheading,
      showViewAll = false,
      viewAllText = "View all",
      viewAllLink = "#",
      items = [],
      className,
      attributes,
      builderBlock: _builderBlock,
      builderState: _builderState,
      ...props
    },
    ref,
  ) => {
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = React.useState(0);

    const featuredItems = items.filter((item) => item.isFeatured !== false);

    // Sync active dot on scroll
    const handleScroll = React.useCallback(() => {
      const container = scrollRef.current;
      if (!container || !container.children.length) return;
      const firstCard = container.children[0] as HTMLElement;
      const cardWidth = firstCard.offsetWidth + 24; // card width + gap
      const idx = Math.round(container.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(idx, featuredItems.length - 1)));
    }, [featuredItems.length]);

    const scrollToIndex = React.useCallback((index: number) => {
      const container = scrollRef.current;
      if (!container) return;
      const card = container.children[index] as HTMLElement;
      if (!card) return;
      container.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      setActiveIndex(index);
    }, []);

    const handlePrev = () => scrollToIndex(Math.max(0, activeIndex - 1));
    const handleNext = () =>
      scrollToIndex(Math.min(featuredItems.length - 1, activeIndex + 1));

    if (!featuredItems.length) return null;

    return (
      <section
        ref={ref}
        className={cn("w-full py-20 md:py-28 overflow-hidden", className)}
        {...attributes}
        {...props}
      >
        {/* ── Header row ── */}
        <div className="container max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <SectionHeader
            label={label}
            heading={heading}
            subheading={subheading}
            alignment="left"
          />

          <div className="flex items-center gap-3 shrink-0">
            {showViewAll && (
              <a
                href={viewAllLink}
                className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
              >
                {viewAllText} →
              </a>
            )}

            {featuredItems.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label="Previous"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={activeIndex === featuredItems.length - 1}
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label="Next"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Scroll track ── */}
        <div className="relative">
          {/* Left edge fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10" />
          {/* Right edge fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto px-4 md:px-6 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {featuredItems.map((item, index) => (
              <div
                key={index}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  // Size
                  "w-[85vw] sm:w-[400px] shrink-0 min-h-[400px]",
                  // Snap
                  "snap-start",
                  // Transition
                  "transition-all duration-300",
                  // Active ring
                  activeIndex === index
                    ? "opacity-100"
                    : "opacity-60 hover:opacity-80 cursor-pointer",
                )}
              >
                <div
                  className={cn(
                    "h-full rounded-xl overflow-hidden transition-shadow duration-300",
                    activeIndex === index
                      ? "shadow-xl ring-1 ring-primary/20"
                      : "shadow-sm",
                  )}
                >
                  {renderCard(item)}
                </div>
              </div>
            ))}

            {/* Trailing spacer so last card scrolls fully into view */}
            <div className="w-4 shrink-0" aria-hidden="true" />
          </div>
        </div>

        {/* ── Dot indicators ── */}
        {featuredItems.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {featuredItems.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollToIndex(index)}
                aria-label={`Go to item ${index + 1}`}
                className={cn(
                  "rounded-full transition-all duration-300",
                  activeIndex === index
                    ? "bg-primary w-6 h-2"
                    : "bg-muted-foreground/25 hover:bg-muted-foreground/50 w-2 h-2",
                )}
              />
            ))}
          </div>
        )}
      </section>
    );
  },
);

ShowcaseSection.displayName = "ShowcaseSection";
