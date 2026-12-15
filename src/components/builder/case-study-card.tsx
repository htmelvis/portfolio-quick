"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface CaseStudyCardProps {
  title?: string;
  excerpt?: string;
  primaryMetric?: string;
  primaryMetricLabel?: string;
  secondaryMetric?: string;
  secondaryMetricLabel?: string;
  tags?: string;
  ctaText?: string;
  ctaLink?: string;
  showMetrics?: boolean;
  showTags?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const CaseStudyCard = React.forwardRef<HTMLDivElement, CaseStudyCardProps>(
  (
    {
      title = "Case Study Title",
      excerpt = "A brief description of the challenge, solution, and impact. This case study demonstrates measurable business results.",
      primaryMetric = "90%",
      primaryMetricLabel = "spam reduction",
      secondaryMetric = "10+ hrs/week",
      secondaryMetricLabel = "saved per rep",
      tags = "HubSpot, Salesforce, React",
      ctaText = "Read Case Study",
      ctaLink = "/case-studies/example",
      showMetrics = true,
      showTags = true,
      className,
      attributes,
      builderBlock: _builderBlock,
      builderState: _builderState,
      ...props
    },
    ref
  ) => {
    const tagList = tags.split(",").map((tag) => tag.trim());

    return (
      <Card ref={ref} className={cn("h-full flex flex-col", className)} {...attributes} {...props}>
        <CardHeader>
          <CardTitle className="line-clamp-2">{title}</CardTitle>
          <CardDescription className="line-clamp-3">{excerpt}</CardDescription>
        </CardHeader>
        
        {showMetrics && (primaryMetric || secondaryMetric) && (
          <CardContent className="flex-1">
            <div className="grid grid-cols-2 gap-4">
              {primaryMetric && (
                <div>
                  <div className="text-3xl font-bold text-primary">{primaryMetric}</div>
                  <div className="text-sm text-muted-foreground">{primaryMetricLabel}</div>
                </div>
              )}
              {secondaryMetric && (
                <div>
                  <div className="text-3xl font-bold text-primary">{secondaryMetric}</div>
                  <div className="text-sm text-muted-foreground">{secondaryMetricLabel}</div>
                </div>
              )}
            </div>
          </CardContent>
        )}
        
        <CardFooter className="flex flex-col items-start gap-3">
          {showTags && tags && (
            <div className="flex flex-wrap gap-2">
              {tagList.map((tag, index) => (
                <Badge key={index} variant="secondary">{tag}</Badge>
              ))}
            </div>
          )}
          
          <Button variant="outline" asChild>
            <a href={ctaLink}>{ctaText}</a>
          </Button>
        </CardFooter>
      </Card>
    );
  }
);

CaseStudyCard.displayName = "CaseStudyCard";
