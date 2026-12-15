"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteNavProps {
  logoText?: string;
  logoHref?: string;
  navLinks?: NavLink[];
  ctaText?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const SiteNav = React.forwardRef<HTMLElement, SiteNavProps>(
  (
    {
      logoText = "htmelvis",
      logoHref = "/",
      navLinks = [
        { label: "Work", href: "/work" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Blog", href: "/blog" },
      ],
      ctaText = "Work With Me",
      ctaHref = "/work-with-me",
      sticky = true,
      className,
      attributes,
      builderBlock: _builderBlock,
      builderState: _builderState,
      ...props
    },
    ref,
  ) => {
    const [mobileOpen, setMobileOpen] = React.useState(false);

    return (
      <header
        ref={ref}
        className={cn(
          "w-full z-50 bg-background/80 backdrop-blur-md",
          sticky && "sticky top-0",
          className,
        )}
        {...attributes}
        {...props}
      >
        <div className="container mx-auto max-w-6xl px-2 md:px-1">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a
              href={logoHref}
              className="text-lg font-bold tracking-tight text-foreground no-underline hover:text-primary transition-colors"
            >
              {logoText}
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors no-underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex">
              {ctaText && (
                <Button size="sm" asChild>
                  <a
                    href={ctaHref}
                    className="no-underline text-primary-foreground"
                  >
                    {ctaText}
                  </a>
                </Button>
              )}
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-background px-4 py-4 flex flex-col gap-4">
            {navLinks?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline py-1"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {ctaText && (
              <Button size="sm" asChild className="mt-2 w-full">
                <a
                  href={ctaHref}
                  className="no-underline text-primary-foreground"
                >
                  {ctaText}
                </a>
              </Button>
            )}
          </div>
        )}
      </header>
    );
  },
);

SiteNav.displayName = "SiteNav";
