"use client";
import { builder, Builder, withChildren } from "@builder.io/react";

// UI Components
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";

// Builder Components
import { HeroSection } from "./components/builder/hero-section";
import { FeatureColumn } from "./components/builder/feature-column";
import { NewsletterSignup } from "./components/builder/newsletter-signup";
import { BlogPostCard } from "./components/builder/blog-post-card";
import { CaseStudyCard } from "./components/builder/case-study-card";
import { ServiceTierCard } from "./components/builder/service-tier-card";
import { StatsStrip } from "./components/builder/stats-strip";
import { FAQItem } from "./components/builder/faq-item";
import { TestimonialCard } from "./components/builder/testimonial-card";
import { SocialLinks } from "./components/builder/social-links";
import { SectionHeader } from "./components/builder/section-header";
import { MetricBadge } from "./components/builder/metric-badge";
import { TILCard } from "./components/builder/til-card";
import { MicroProjectCard } from "./components/builder/micro-project-card";
import { SiteNav } from "./components/builder/site-nav";
import { ContentNav } from "./components/builder/content-nav";
import { SiteFooter } from "./components/builder/site-footer";
import { ShowcaseSection } from "./components/builder/showcase-section";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

// ===== UI COMPONENTS =====

// Button
Builder.registerComponent(withChildren(Button), {
  name: "Button",
  inputs: [
    {
      name: "children",
      type: "string",
      defaultValue: "Click me",
    },
    {
      name: "variant",
      type: "enum",
      enum: ["default", "destructive", "outline", "secondary", "ghost", "link"],
      defaultValue: "default",
    },
    {
      name: "size",
      type: "enum",
      enum: ["default", "sm", "lg", "icon"],
      defaultValue: "default",
    },
    {
      name: "asChild",
      type: "boolean",
      defaultValue: false,
      advanced: true,
    },
  ],
});

// Card Components
Builder.registerComponent(withChildren(Card), {
  name: "Card",
  inputs: [],
});

Builder.registerComponent(withChildren(CardHeader), {
  name: "Card Header",
  inputs: [],
});

Builder.registerComponent(withChildren(CardTitle), {
  name: "Card Title",
  inputs: [
    {
      name: "children",
      type: "string",
      defaultValue: "Card Title",
    },
  ],
});

Builder.registerComponent(withChildren(CardDescription), {
  name: "Card Description",
  inputs: [
    {
      name: "children",
      type: "string",
      defaultValue: "Card description text",
    },
  ],
});

Builder.registerComponent(withChildren(CardContent), {
  name: "Card Content",
  inputs: [],
});

Builder.registerComponent(withChildren(CardFooter), {
  name: "Card Footer",
  inputs: [],
});

// Input
Builder.registerComponent(Input, {
  name: "Input",
  inputs: [
    {
      name: "type",
      type: "string",
      defaultValue: "text",
      helperText: "Input type (text, email, password, etc.)",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: "Enter text...",
    },
  ],
});

// Label
Builder.registerComponent(withChildren(Label), {
  name: "Label",
  inputs: [
    {
      name: "children",
      type: "string",
      defaultValue: "Label",
    },
    {
      name: "htmlFor",
      type: "string",
      helperText: "ID of the form element this label is for",
      advanced: true,
    },
  ],
});

// ===== BUILDER CUSTOM COMPONENTS =====

// Hero Section
Builder.registerComponent(HeroSection, {
  name: "Hero Section",
  inputs: [
    {
      name: "heading",
      type: "string",
      defaultValue: "Growth Engineering That Scales.",
      helperText: "Main heading text",
    },
    {
      name: "subheading",
      type: "longText",
      defaultValue: "I build the systems that turn marketing into a revenue engine — lead qualification, performance optimization, design systems, and GTM infrastructure.",
      helperText: "Subheading/description text",
    },
    {
      name: "primaryButtonText",
      type: "string",
      defaultValue: "Work With Me",
    },
    {
      name: "primaryButtonLink",
      type: "string",
      defaultValue: "/work-with-me",
    },
    {
      name: "secondaryButtonText",
      type: "string",
      defaultValue: "View Case Studies",
    },
    {
      name: "secondaryButtonLink",
      type: "string",
      defaultValue: "/case-studies",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "center",
      helperText: "Text alignment",
    },
    {
      name: "showSecondaryButton",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "backgroundImage",
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "svg", "webp"],
      helperText: "Optional background image",
      advanced: true,
    },
  ],
});

// Feature Column
Builder.registerComponent(FeatureColumn, {
  name: "Feature Column",
  inputs: [
    {
      name: "icon",
      type: "string",
      defaultValue: "🚀",
      helperText: "Emoji or icon character",
    },
    {
      name: "headline",
      type: "string",
      defaultValue: "Feature Headline",
    },
    {
      name: "description",
      type: "longText",
      defaultValue: "A compelling description of this feature that explains the value it provides to users.",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "center",
    },
  ],
});

// Newsletter Signup
Builder.registerComponent(NewsletterSignup, {
  name: "Newsletter Signup",
  inputs: [
    {
      name: "heading",
      type: "string",
      defaultValue: "Growth Engineering Insights",
    },
    {
      name: "description",
      type: "longText",
      defaultValue: "Weekly insights on GTM infrastructure, design systems, and web performance. Written for builders and the business owners who hire them.",
    },
    {
      name: "buttonText",
      type: "string",
      defaultValue: "Subscribe",
    },
    {
      name: "placeholderText",
      type: "string",
      defaultValue: "Enter your email",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "center",
    },
    {
      name: "showLabel",
      type: "boolean",
      defaultValue: false,
      helperText: "Show accessibility label (screen reader only)",
      advanced: true,
    },
  ],
});

// Blog Post Card
Builder.registerComponent(BlogPostCard, {
  name: "Blog Post Card",
  inputs: [
    {
      name: "image",
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "svg", "webp"],
      defaultValue: "https://placehold.co/600x400",
    },
    {
      name: "title",
      type: "string",
      defaultValue: "Blog Post Title",
    },
    {
      name: "excerpt",
      type: "longText",
      defaultValue: "A compelling excerpt that gives readers a preview of what this blog post is about and encourages them to read more.",
    },
    {
      name: "date",
      type: "string",
      defaultValue: "Feb 27, 2026",
      helperText: "Publication date",
    },
    {
      name: "category",
      type: "string",
      defaultValue: "Growth Engineering",
    },
    {
      name: "ctaText",
      type: "string",
      defaultValue: "Read More",
    },
    {
      name: "ctaLink",
      type: "string",
      defaultValue: "/blog/post",
    },
    {
      name: "showImage",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showCategory",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showDate",
      type: "boolean",
      defaultValue: true,
    },
  ],
});

// Case Study Card
Builder.registerComponent(CaseStudyCard, {
  name: "Case Study Card",
  inputs: [
    {
      name: "title",
      type: "string",
      defaultValue: "Case Study Title",
    },
    {
      name: "excerpt",
      type: "longText",
      defaultValue: "A brief description of the challenge, solution, and impact. This case study demonstrates measurable business results.",
    },
    {
      name: "primaryMetric",
      type: "string",
      defaultValue: "90%",
      helperText: "Main metric number",
    },
    {
      name: "primaryMetricLabel",
      type: "string",
      defaultValue: "spam reduction",
    },
    {
      name: "secondaryMetric",
      type: "string",
      defaultValue: "10+ hrs/week",
      helperText: "Secondary metric number",
    },
    {
      name: "secondaryMetricLabel",
      type: "string",
      defaultValue: "saved per rep",
    },
    {
      name: "tags",
      type: "string",
      defaultValue: "HubSpot, Salesforce, React",
      helperText: "Comma-separated list of tags",
    },
    {
      name: "ctaText",
      type: "string",
      defaultValue: "Read Case Study",
    },
    {
      name: "ctaLink",
      type: "string",
      defaultValue: "/case-studies/example",
    },
    {
      name: "showMetrics",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showTags",
      type: "boolean",
      defaultValue: true,
    },
  ],
});

// Service Tier Card
Builder.registerComponent(ServiceTierCard, {
  name: "Service Tier Card",
  inputs: [
    {
      name: "title",
      type: "string",
      defaultValue: "Service Tier",
    },
    {
      name: "price",
      type: "string",
      defaultValue: "$2,500",
    },
    {
      name: "priceSubtext",
      type: "string",
      defaultValue: "per month",
      helperText: "Text below price (e.g., 'per month', 'one-time')",
    },
    {
      name: "description",
      type: "longText",
      defaultValue: "A brief description of what this service tier includes and who it's best for.",
    },
    {
      name: "features",
      type: "longText",
      defaultValue: "Feature 1\nFeature 2\nFeature 3\nFeature 4",
      helperText: "One feature per line",
    },
    {
      name: "ctaText",
      type: "string",
      defaultValue: "Get Started",
    },
    {
      name: "ctaLink",
      type: "string",
      defaultValue: "/contact",
    },
    {
      name: "variant",
      type: "enum",
      enum: ["default", "highlighted"],
      defaultValue: "default",
      helperText: "Use 'highlighted' for most popular tier",
    },
    {
      name: "showFeatures",
      type: "boolean",
      defaultValue: true,
    },
  ],
});

// Section Header
Builder.registerComponent(SectionHeader, {
  name: "Section Header",
  inputs: [
    {
      name: "label",
      type: "string",
      helperText: "Small label chip above the heading (optional)",
    },
    {
      name: "heading",
      type: "string",
      defaultValue: "Section Heading",
    },
    {
      name: "subheading",
      type: "longText",
      helperText: "Optional subheading below the heading",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "left",
    },
  ],
});

// Metric Badge
Builder.registerComponent(MetricBadge, {
  name: "Metric Badge",
  inputs: [
    {
      name: "value",
      type: "string",
      defaultValue: "+25%",
      helperText: "The stat value (e.g., '+25%', '180K+')",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "Conversion Rate",
      helperText: "Short description of the metric",
    },
    {
      name: "variant",
      type: "enum",
      enum: ["positive", "neutral", "negative"],
      defaultValue: "positive",
    },
  ],
});

// TIL Card
Builder.registerComponent(TILCard, {
  name: "TIL Card",
  inputs: [
    {
      name: "title",
      type: "string",
      defaultValue: "Today I Learned...",
    },
    {
      name: "date",
      type: "string",
      defaultValue: "2026-02-27",
      helperText: "ISO date string (YYYY-MM-DD)",
    },
    {
      name: "tag",
      type: "string",
      defaultValue: "css",
      helperText: "Single category tag",
    },
    {
      name: "body",
      type: "longText",
      defaultValue: "A short, honest note about something new I picked up today.",
    },
    {
      name: "link",
      type: "string",
      helperText: "Optional link for further reading",
    },
  ],
});

// Micro Project Card
Builder.registerComponent(MicroProjectCard, {
  name: "Micro Project Card",
  inputs: [
    {
      name: "title",
      type: "string",
      defaultValue: "Project Name",
    },
    {
      name: "status",
      type: "enum",
      enum: ["shipped", "in-progress", "archived"],
      defaultValue: "in-progress",
    },
    {
      name: "stack",
      type: "string",
      defaultValue: "React, TypeScript, Tailwind",
      helperText: "Comma-separated list of technologies",
    },
    {
      name: "summary",
      type: "longText",
      defaultValue: "A short description of what this project is and why it exists.",
    },
    {
      name: "learned",
      type: "longText",
      defaultValue: "The key thing I learned or discovered building this.",
    },
    {
      name: "demoUrl",
      type: "string",
      helperText: "Optional live demo URL",
    },
    {
      name: "githubUrl",
      type: "string",
      helperText: "Optional GitHub repository URL",
    },
    {
      name: "tags",
      type: "string",
      helperText: "Comma-separated tags (optional)",
    },
  ],
});

// Stats Strip
Builder.registerComponent(StatsStrip, {
  name: "Stats Strip",
  inputs: [
    {
      name: "stat1Number",
      type: "string",
      defaultValue: "180K+",
    },
    {
      name: "stat1Label",
      type: "string",
      defaultValue: "campaigns processed",
    },
    {
      name: "stat2Number",
      type: "string",
      defaultValue: "90%",
    },
    {
      name: "stat2Label",
      type: "string",
      defaultValue: "spam reduction",
    },
    {
      name: "stat3Number",
      type: "string",
      defaultValue: "50%",
    },
    {
      name: "stat3Label",
      type: "string",
      defaultValue: "faster launches",
    },
    {
      name: "stat4Number",
      type: "string",
      defaultValue: "15+",
    },
    {
      name: "stat4Label",
      type: "string",
      defaultValue: "years of experience",
    },
    {
      name: "showStat1",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showStat2",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showStat3",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showStat4",
      type: "boolean",
      defaultValue: false,
      helperText: "4th stat is optional",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "center",
    },
  ],
});

// FAQ Item
Builder.registerComponent(FAQItem, {
  name: "FAQ Item",
  inputs: [
    {
      name: "question",
      type: "string",
      defaultValue: "What is your question?",
    },
    {
      name: "answer",
      type: "longText",
      defaultValue: "This is the answer to the question. You can provide detailed information here to help users understand the topic better.",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: false,
      helperText: "Start with this FAQ expanded",
    },
  ],
});

// Testimonial Card
Builder.registerComponent(TestimonialCard, {
  name: "Testimonial Card",
  inputs: [
    {
      name: "quote",
      type: "longText",
      defaultValue: "Working with this team transformed our approach to growth. The results speak for themselves.",
    },
    {
      name: "author",
      type: "string",
      defaultValue: "John Doe",
    },
    {
      name: "company",
      type: "string",
      defaultValue: "Acme Corp",
    },
    {
      name: "photo",
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "webp"],
      helperText: "Optional author photo",
    },
    {
      name: "showPhoto",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showCompany",
      type: "boolean",
      defaultValue: true,
    },
  ],
});

// Site Nav
Builder.registerComponent(SiteNav, {
  name: "Site Nav",
  inputs: [
    {
      name: "logoText",
      type: "string",
      defaultValue: "htmelvis",
    },
    {
      name: "logoHref",
      type: "string",
      defaultValue: "/",
    },
    {
      name: "navLinks",
      type: "list",
      subFields: [
        { name: "label", type: "string", defaultValue: "Link" },
        { name: "href", type: "string", defaultValue: "/" },
      ],
      defaultValue: [
        { label: "Work", href: "/work" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      name: "ctaText",
      type: "string",
      defaultValue: "Work With Me",
    },
    {
      name: "ctaHref",
      type: "string",
      defaultValue: "/work-with-me",
    },
    {
      name: "sticky",
      type: "boolean",
      defaultValue: true,
      helperText: "Stick to top of viewport on scroll",
    },
  ],
});

// Content Nav
Builder.registerComponent(ContentNav, {
  name: "Content Nav",
  inputs: [
    {
      name: "backLabel",
      type: "string",
      defaultValue: "Back to Blog",
      helperText: "Label for the back link (e.g. 'Back to Case Studies')",
    },
    {
      name: "backHref",
      type: "string",
      defaultValue: "/blog",
    },
    {
      name: "sectionLabel",
      type: "string",
      helperText: "Breadcrumb section label (e.g. 'Blog')",
    },
    {
      name: "currentTitle",
      type: "string",
      helperText: "Current page/post title shown in breadcrumb",
    },
    {
      name: "showPrevNext",
      type: "boolean",
      defaultValue: false,
      helperText: "Show previous/next article navigation",
    },
    {
      name: "prevLabel",
      type: "string",
      helperText: "Previous article title",
      advanced: true,
    },
    {
      name: "prevHref",
      type: "string",
      helperText: "Previous article URL",
      advanced: true,
    },
    {
      name: "nextLabel",
      type: "string",
      helperText: "Next article title",
      advanced: true,
    },
    {
      name: "nextHref",
      type: "string",
      helperText: "Next article URL",
      advanced: true,
    },
    {
      name: "sticky",
      type: "boolean",
      defaultValue: true,
      advanced: true,
    },
  ],
});

// Site Footer
Builder.registerComponent(SiteFooter, {
  name: "Site Footer",
  inputs: [
    {
      name: "logoText",
      type: "string",
      defaultValue: "htmelvis",
    },
    {
      name: "logoHref",
      type: "string",
      defaultValue: "/",
    },
    {
      name: "tagline",
      type: "string",
      defaultValue: "Growth engineering that scales.",
    },
    {
      name: "copyrightText",
      type: "string",
      helperText: "Overrides the auto-generated copyright line",
    },
    {
      name: "showSocialLinks",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "twitterUrl",
      type: "string",
      defaultValue: "https://twitter.com/htmelvis",
      advanced: true,
    },
    {
      name: "linkedinUrl",
      type: "string",
      defaultValue: "https://www.linkedin.com/in/edwardwieczorek",
      advanced: true,
    },
    {
      name: "githubUrl",
      type: "string",
      defaultValue: "https://github.com/htmelvis",
      advanced: true,
    },
    {
      name: "email",
      type: "string",
      defaultValue: "ed@htmelvis.com",
      advanced: true,
    },
    {
      name: "showEmail",
      type: "boolean",
      defaultValue: false,
      advanced: true,
    },
    {
      name: "column1Heading",
      type: "string",
      defaultValue: "Navigation",
    },
    {
      name: "column1Links",
      type: "longText",
      defaultValue: "Work | /work\nCase Studies | /case-studies\nBlog | /blog\nWork With Me | /work-with-me",
      helperText: "One link per line: Label | /path",
    },
    {
      name: "column2Heading",
      type: "string",
      defaultValue: "Resources",
    },
    {
      name: "column2Links",
      type: "longText",
      defaultValue: "TIL | /til\nMicro Projects | /micro-projects\nNewsletter | /newsletter",
      helperText: "One link per line: Label | /path",
    },
  ],
});

// Social Links
Builder.registerComponent(SocialLinks, {
  name: "Social Links",
  inputs: [
    {
      name: "twitterUrl",
      type: "string",
      defaultValue: "https://twitter.com/htmelvis",
    },
    {
      name: "linkedinUrl",
      type: "string",
      defaultValue: "https://www.linkedin.com/in/edwardwieczorek",
    },
    {
      name: "githubUrl",
      type: "string",
      defaultValue: "https://github.com/htmelvis",
    },
    {
      name: "email",
      type: "string",
      defaultValue: "ed@htmelvis.com",
    },
    {
      name: "showTwitter",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showLinkedin",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showGithub",
      type: "boolean",
      defaultValue: true,
    },
    {
      name: "showEmail",
      type: "boolean",
      defaultValue: false,
    },
    {
      name: "size",
      type: "enum",
      enum: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    {
      name: "alignment",
      type: "enum",
      enum: ["left", "center", "right"],
      defaultValue: "center",
    },
  ],
});

// Showcase Section
Builder.registerComponent(ShowcaseSection, {
  name: "Showcase Section",
  inputs: [
    {
      name: "heading",
      type: "string",
      defaultValue: "Featured Work",
    },
    {
      name: "label",
      type: "string",
      helperText: "Optional badge label above the heading (e.g. 'Selected Work')",
    },
    {
      name: "subheading",
      type: "longText",
      helperText: "Optional supporting text below the heading",
    },
    {
      name: "showViewAll",
      type: "boolean",
      defaultValue: false,
    },
    {
      name: "viewAllText",
      type: "string",
      defaultValue: "View all",
    },
    {
      name: "viewAllLink",
      type: "string",
      defaultValue: "/work",
    },
    {
      name: "items",
      type: "list",
      helperText: "Add case study, TIL, or micro project cards. Toggle isFeatured to show/hide in this showcase.",
      subFields: [
        {
          name: "type",
          type: "enum",
          enum: ["case-study", "til", "micro-project"],
          defaultValue: "case-study",
          helperText: "Card type determines which fields are used",
        },
        {
          name: "isFeatured",
          type: "boolean",
          defaultValue: true,
          helperText: "Only featured items appear in the scroll",
        },
        // Shared
        {
          name: "title",
          type: "string",
          defaultValue: "Item Title",
        },
        // Case Study fields
        {
          name: "excerpt",
          type: "longText",
          helperText: "[Case Study] Short description of the project",
        },
        {
          name: "primaryMetric",
          type: "string",
          helperText: "[Case Study] Key result number (e.g. '90%')",
        },
        {
          name: "primaryMetricLabel",
          type: "string",
          helperText: "[Case Study] Label for the primary metric",
        },
        {
          name: "secondaryMetric",
          type: "string",
          helperText: "[Case Study] Secondary result number",
        },
        {
          name: "secondaryMetricLabel",
          type: "string",
          helperText: "[Case Study] Label for the secondary metric",
        },
        {
          name: "tags",
          type: "string",
          helperText: "[Case Study / Micro Project] Comma-separated tech tags",
        },
        {
          name: "ctaText",
          type: "string",
          defaultValue: "Read Case Study",
          helperText: "[Case Study] CTA button label",
        },
        {
          name: "ctaLink",
          type: "string",
          defaultValue: "/case-studies",
          helperText: "[Case Study] CTA button URL",
        },
        // TIL fields
        {
          name: "date",
          type: "string",
          helperText: "[TIL] ISO date string (YYYY-MM-DD)",
        },
        {
          name: "tag",
          type: "string",
          helperText: "[TIL] Single category tag (e.g. 'cms', 'performance')",
        },
        {
          name: "body",
          type: "longText",
          helperText: "[TIL] The thing you learned — keep it tight",
        },
        {
          name: "link",
          type: "string",
          helperText: "[TIL] Optional external reference link",
        },
        // Micro Project fields
        {
          name: "status",
          type: "enum",
          enum: ["shipped", "in-progress", "archived"],
          defaultValue: "shipped",
          helperText: "[Micro Project] Current status badge",
        },
        {
          name: "stack",
          type: "string",
          helperText: "[Micro Project] Comma-separated tech stack",
        },
        {
          name: "summary",
          type: "longText",
          helperText: "[Micro Project] Short project description",
        },
        {
          name: "learned",
          type: "longText",
          helperText: "[Micro Project] What you learned building it",
        },
        {
          name: "demoUrl",
          type: "string",
          helperText: "[Micro Project] Optional live demo URL",
        },
        {
          name: "githubUrl",
          type: "string",
          helperText: "[Micro Project] Optional GitHub repo URL",
        },
      ],
      defaultValue: [
        {
          type: "case-study",
          isFeatured: true,
          title: "Processing 180K Direct Mail Campaigns",
          excerpt: "Engineered a complete acquisition funnel combining physical direct mail with digital personalization at scale.",
          primaryMetric: "180K+",
          primaryMetricLabel: "campaigns processed",
          secondaryMetric: "0.5%",
          secondaryMetricLabel: "conversion on cold channel",
          tags: "Next.js, Salesforce, Segment",
          ctaText: "Read Case Study",
          ctaLink: "/case-studies/direct-mail-qr-system",
        },
        {
          type: "til",
          isFeatured: true,
          title: "Builder.io symbols vs templates",
          date: "2026-02-27",
          tag: "cms",
          body: "Symbols in Builder are shared instances — editing one updates all uses. Templates are page-level starting points that diverge after creation. Use symbols for nav/footer, templates for page layouts.",
          link: "https://www.builder.io/c/docs/symbols",
        },
        {
          type: "micro-project",
          isFeatured: true,
          title: "ASCII Shader Renderer",
          status: "shipped",
          stack: "Three.js, React Three Fiber, GLSL",
          summary: "A WebGL post-processing effect that converts any 3D scene into ASCII characters in real-time, with mouse displacement and a CRT scanline aesthetic.",
          learned: "Writing custom GLSL fragment shaders and chaining post-processing passes with r3f. Floyd-Steinberg dithering is surprisingly fun to implement on the GPU.",
          demoUrl: "/lab/ascii-shader-renderer",
          githubUrl: "https://github.com/htmelvis/ascii-shader",
          tags: "webgl, creative-coding",
        },
      ],
    },
  ],
});
