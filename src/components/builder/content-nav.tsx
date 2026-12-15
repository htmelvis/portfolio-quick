"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

export interface ContentNavProps {
  backLabel?: string;
  backHref?: string;
  sectionLabel?: string;
  currentTitle?: string;
  prevLabel?: string;
  prevHref?: string;
  nextLabel?: string;
  nextHref?: string;
  showPrevNext?: boolean;
  sticky?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const ContentNav = React.forwardRef<HTMLElement, ContentNavProps>(
  (
    {
      backLabel = "Back to Blog",
      backHref = "/blog",
      sectionLabel,
      currentTitle,
      prevLabel,
      prevHref,
      nextLabel,
      nextHref,
      showPrevNext = false,
      sticky = true,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        className={cn(
          "w-full z-40 border-b border-border bg-background/80 backdrop-blur-md",
          sticky && "sticky top-0",
          className
        )}
        {...attributes}
        {...props}
      >
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <div className="flex h-12 items-center justify-between gap-4">
            {/* Back link */}
            <a
              href={backHref}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors no-underline shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{backLabel}</span>
            </a>

            {/* Breadcrumb / current context */}
            {(sectionLabel || currentTitle) && (
              <div className="flex items-center gap-2 min-w-0 text-sm text-muted-foreground">
                {sectionLabel && (
                  <>
                    <span className="hidden sm:inline">{sectionLabel}</span>
                    <span className="hidden sm:inline text-border">/</span>
                  </>
                )}
                {currentTitle && (
                  <span className="truncate text-foreground font-medium">
                    {currentTitle}
                  </span>
                )}
              </div>
            )}

            {/* Prev / Next */}
            {showPrevNext && (
              <div className="flex items-center gap-1 shrink-0">
                {prevHref ? (
                  <a
                    href={prevHref}
                    aria-label={prevLabel || "Previous"}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors no-underline px-2 py-1 rounded hover:bg-muted"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">{prevLabel || "Prev"}</span>
                  </a>
                ) : (
                  <span className="px-2 py-1 text-muted-foreground/30">
                    <ChevronLeft className="h-4 w-4" />
                  </span>
                )}

                {nextHref ? (
                  <a
                    href={nextHref}
                    aria-label={nextLabel || "Next"}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors no-underline px-2 py-1 rounded hover:bg-muted"
                  >
                    <span className="hidden sm:inline">{nextLabel || "Next"}</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="px-2 py-1 text-muted-foreground/30">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
    );
  }
);

ContentNav.displayName = "ContentNav";
