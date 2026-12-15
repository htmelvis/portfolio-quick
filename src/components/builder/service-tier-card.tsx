"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export interface ServiceTierCardProps {
  title?: string;
  price?: string;
  priceSubtext?: string;
  description?: string;
  features?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: "default" | "highlighted";
  showFeatures?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const ServiceTierCard = React.forwardRef<HTMLDivElement, ServiceTierCardProps>(
  (
    {
      title = "Service Tier",
      price = "$2,500",
      priceSubtext = "per month",
      description = "A brief description of what this service tier includes and who it's best for.",
      features = "Feature 1\nFeature 2\nFeature 3\nFeature 4",
      ctaText = "Get Started",
      ctaLink = "/contact",
      variant = "default",
      showFeatures = true,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const featureList = features.split("\n").map((feature) => feature.trim()).filter(Boolean);
    const isHighlighted = variant === "highlighted";

    return (
      <Card 
        ref={ref} 
        className={cn(
          "h-full flex flex-col relative",
          isHighlighted && "border-primary shadow-lg",
          className
        )} 
        {...attributes} 
        {...props}
      >
        {isHighlighted && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <Badge>Most Popular</Badge>
          </div>
        )}
        
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{title}</CardTitle>
          <div className="mt-4">
            <div className="text-4xl font-bold">{price}</div>
            {priceSubtext && (
              <div className="text-sm text-muted-foreground mt-1">{priceSubtext}</div>
            )}
          </div>
          <CardDescription className="mt-4">{description}</CardDescription>
        </CardHeader>
        
        {showFeatures && features && (
          <CardContent className="flex-1">
            <ul className="space-y-3">
              {featureList.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        )}
        
        <CardFooter>
          <Button 
            className="w-full" 
            variant={isHighlighted ? "default" : "outline"}
            asChild
          >
            <a href={ctaLink}>{ctaText}</a>
          </Button>
        </CardFooter>
      </Card>
    );
  }
);

ServiceTierCard.displayName = "ServiceTierCard";
