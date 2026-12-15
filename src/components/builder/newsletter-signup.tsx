"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface NewsletterSignupProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  placeholderText?: string;
  alignment?: "left" | "center" | "right";
  showLabel?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const NewsletterSignup = React.forwardRef<HTMLElement, NewsletterSignupProps>(
  (
    {
      heading = "Growth Engineering Insights",
      description = "Weekly insights on GTM infrastructure, design systems, and web performance. Written for builders and the business owners who hire them.",
      buttonText = "Subscribe",
      placeholderText = "Enter your email",
      alignment = "center",
      showLabel = false,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = React.useState("");
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Newsletter subscription logic would go here
      console.warn("Newsletter signup:", email);
    };

    const alignmentClasses = {
      left: "text-left items-start",
      center: "text-center items-center",
      right: "text-right items-end",
    };

    return (
      <section
        ref={ref}
        className={cn(
          "w-full py-12 md:py-16 px-4 md:px-6 bg-muted/50",
          className
        )}
        {...attributes}
        {...props}
      >
        <div
          className={cn(
            "container mx-auto max-w-2xl flex flex-col gap-6",
            alignmentClasses[alignment]
          )}
        >
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {heading}
            </h2>
            
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>
          
          <form 
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <div className="flex-1">
              {showLabel && (
                <Label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </Label>
              )}
              <Input
                id="newsletter-email"
                type="email"
                placeholder={placeholderText}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full"
              />
            </div>
            
            <Button type="submit" size="default">
              {buttonText}
            </Button>
          </form>
        </div>
      </section>
    );
  }
);

NewsletterSignup.displayName = "NewsletterSignup";
