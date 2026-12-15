"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { SocialLinks } from "./social-links";

export interface FooterLinkGroup {
  heading: string;
  links: { label: string; href: string }[];
}

export interface SiteFooterProps {
  logoText?: string;
  logoHref?: string;
  tagline?: string;
  copyrightText?: string;
  showSocialLinks?: boolean;
  twitterUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
  showEmail?: boolean;
  column1Heading?: string;
  column1Links?: string;
  column2Heading?: string;
  column2Links?: string;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

function parseLinks(raw: string = ""): { label: string; href: string }[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, href] = line.split("|").map((s) => s.trim());
      return { label: label || "", href: href || "#" };
    });
}

export const SiteFooter = React.forwardRef<HTMLElement, SiteFooterProps>(
  (
    {
      logoText = "htmelvis",
      logoHref = "/",
      tagline = "Growth engineering that scales.",
      copyrightText,
      showSocialLinks = true,
      twitterUrl = "https://twitter.com/htmelvis",
      linkedinUrl = "https://www.linkedin.com/in/edwardwieczorek",
      githubUrl = "https://github.com/htmelvis",
      email = "ed@htmelvis.com",
      showEmail = false,
      column1Heading = "Navigation",
      column1Links = "Work | /work\nCase Studies | /case-studies\nBlog | /blog\nWork With Me | /work-with-me",
      column2Heading = "Resources",
      column2Links = "TIL | /til\nMicro Projects | /micro-projects\nNewsletter | /newsletter",
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const year = new Date().getFullYear();
    const copyright = copyrightText || `© ${year} ${logoText}. All rights reserved.`;

    const col1 = parseLinks(column1Links);
    const col2 = parseLinks(column2Links);

    return (
      <footer
        ref={ref}
        className={cn(
          "w-full border-t border-border bg-background",
          className
        )}
        {...attributes}
        {...props}
      >
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand col */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <a
                href={logoHref}
                className="text-xl font-bold tracking-tight text-foreground no-underline hover:text-primary transition-colors w-fit"
              >
                {logoText}
              </a>
              {tagline && (
                <p className="text-sm text-muted-foreground max-w-xs">
                  {tagline}
                </p>
              )}
              {showSocialLinks && (
                <SocialLinks
                  twitterUrl={twitterUrl}
                  linkedinUrl={linkedinUrl}
                  githubUrl={githubUrl}
                  email={email}
                  showEmail={showEmail}
                  alignment="left"
                  size="sm"
                />
              )}
            </div>

            {/* Nav col 1 */}
            {col1.length > 0 && (
              <div className="flex flex-col gap-3">
                {column1Heading && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {column1Heading}
                  </p>
                )}
                {col1.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {/* Nav col 2 */}
            {col2.length > 0 && (
              <div className="flex flex-col gap-3">
                {column2Heading && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {column2Heading}
                  </p>
                )}
                {col2.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">{copyright}</p>
          </div>
        </div>
      </footer>
    );
  }
);

SiteFooter.displayName = "SiteFooter";
