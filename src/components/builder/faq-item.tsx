"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export interface FAQItemProps {
  question?: string;
  answer?: string;
  defaultOpen?: boolean;
  className?: string;
  attributes?: Record<string, unknown>;
  builderBlock?: unknown;
  builderState?: unknown;
}

export const FAQItem = React.forwardRef<HTMLDivElement, FAQItemProps>(
  (
    {
      question = "What is your question?",
      answer = "This is the answer to the question. You can provide detailed information here to help users understand the topic better.",
      defaultOpen = false,
      className,
      attributes,
      builderBlock,
      builderState,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = React.useState(defaultOpen);

    return (
      <div
        ref={ref}
        className={cn(
          "border-b border-border last:border-b-0",
          className
        )}
        {...attributes}
        {...props}
      >
        <button
          type="button"
          className="flex w-full items-center justify-between py-4 text-left transition-all hover:opacity-80"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span className="text-lg font-semibold">{question}</span>
          <ChevronDown
            className={cn(
              "h-5 w-5 shrink-0 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>
        
        <div
          className={cn(
            "grid transition-all duration-200 ease-in-out",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="pb-4 text-muted-foreground leading-relaxed">
              {answer}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

FAQItem.displayName = "FAQItem";
