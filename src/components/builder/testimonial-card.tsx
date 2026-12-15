"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export interface TestimonialCardProps {
  quote?: string;
  author?: string;
  company?: string;
  photo?: string;
  showPhoto?: boolean;
  showCompany?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  (
    {
      quote = "Working with this team transformed our approach to growth. The results speak for themselves.",
      author = "John Doe",
      company = "Acme Corp",
      photo,
      showPhoto = true,
      showCompany = true,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    return (
      <Card ref={ref} className={cn("h-full", className)} {...attributes} {...props}>
        <CardHeader>
          <div className="flex items-start gap-1 text-primary mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-primary stroke-primary" />
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <blockquote className="text-lg leading-relaxed italic">
            "{quote}"
          </blockquote>
          
          <div className="flex items-center gap-3">
            {showPhoto && photo && (
              <img
                src={photo}
                alt={author}
                className="h-12 w-12 rounded-full object-cover"
              />
            )}
            {showPhoto && !photo && (
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-semibold">
                {author.charAt(0)}
              </div>
            )}
            
            <div>
              <div className="font-semibold">{author}</div>
              {showCompany && company && (
                <div className="text-sm text-muted-foreground">{company}</div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

TestimonialCard.displayName = "TestimonialCard";
