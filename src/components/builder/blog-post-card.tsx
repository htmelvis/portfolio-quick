"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface BlogPostCardProps {
  image?: string;
  title?: string;
  excerpt?: string;
  date?: string;
  category?: string;
  ctaText?: string;
  ctaLink?: string;
  showImage?: boolean;
  showCategory?: boolean;
  showDate?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const BlogPostCard = React.forwardRef<HTMLDivElement, BlogPostCardProps>(
  (
    {
      image = "https://placehold.co/600x400",
      title = "Blog Post Title",
      excerpt = "A compelling excerpt that gives readers a preview of what this blog post is about and encourages them to read more.",
      date = "Feb 27, 2026",
      category = "Growth Engineering",
      ctaText = "Read More",
      ctaLink = "/blog/post",
      showImage = true,
      showCategory = true,
      showDate = true,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    return (
      <Card ref={ref} className={cn("overflow-hidden", className)} {...attributes} {...props}>
        {showImage && image && (
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          </div>
        )}
        
        <CardHeader>
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
            {showCategory && category && (
              <Badge variant="secondary">{category}</Badge>
            )}
            {showDate && date && <time dateTime={date}>{date}</time>}
          </div>
          
          <CardTitle className="line-clamp-2">{title}</CardTitle>
          <CardDescription className="line-clamp-3">{excerpt}</CardDescription>
        </CardHeader>
        
        <CardFooter>
          <Button variant="outline" asChild>
            <a href={ctaLink}>{ctaText}</a>
          </Button>
        </CardFooter>
      </Card>
    );
  }
);

BlogPostCard.displayName = "BlogPostCard";
