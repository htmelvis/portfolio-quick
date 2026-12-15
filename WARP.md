# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, and shadcn/ui. It's a simple single-page portfolio showcasing professional information.

## Essential Commands

### Development
- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Build production application
- `npm start` - Run production server
- `npm run lint` - Run ESLint

### Testing
There are currently no test scripts configured in this project.

## Architecture

### Technology Stack
- **Framework**: Next.js 16 (App Router)
- **React**: Version 19.2.0
- **TypeScript**: Strict mode enabled
- **Styling**: Tailwind CSS 3.4 with PostCSS
- **UI Components**: shadcn/ui
- **Font**: Next.js optimized Google Font (Inter)

### Project Structure
```
src/
├── app/               # Next.js App Router
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Home page
│   └── globals.css    # Global styles and Tailwind imports
├── components/
│   └── ui/            # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
└── lib/
    └── utils.ts       # Utility functions (cn for class merging)

public/                # Static assets (favicon.ico, logo.png)
components.json        # shadcn/ui configuration
```

### TypeScript Configuration
- Strict mode enabled
- Path alias `@/*` maps to `./src/*`
- Module resolution: bundler
- JSX preserved for Next.js

### Styling Approach
- Tailwind CSS 3.4 for utility-first styling
- shadcn/ui for pre-built, customizable components
- CSS variables for theming (light/dark mode with `.dark` class)
- Custom gradient background in globals.css
- Tailwind config includes shadcn/ui theme extensions and tailwindcss-animate plugin

### App Router Architecture
This project uses Next.js **App Router** (the modern Next.js architecture):
- All routes defined in `src/app/` directory
- `layout.tsx` defines the root layout with HTML structure and global styles
- `page.tsx` files define route content
- Server Components by default (can opt into Client Components with `"use client"`)
- API routes would go in `src/app/api/` (currently none)

## Code Standards

### TypeScript
- Do not use `@ts-ignore` - it alters compilation errors
- Leverage strict TypeScript checking

### Debugging
- Use `console.warn` instead of `console.log` to avoid linting errors
- Avoid console statements in production code

### Styling
- Follow Tailwind utility-first patterns
- Use Tailwind config for theme extensions
- Leverage CSS custom properties for theming

### Imports
- Use `@/` path alias for imports from `src/` directory
- Example: `import "@/styles/globals.css"`

## Development Workflow

### Adding New Pages
1. Create new folder in `src/app/` (e.g., `src/app/about/`)
2. Create `page.tsx` file in that folder
3. Export default React component
4. File-based routing applies automatically (e.g., `src/app/about/page.tsx` → `/about`)

### Adding Components
1. For custom components, add to `src/components/`
2. For shadcn/ui components, run `npx shadcn@latest add <component-name>`
3. shadcn/ui components are added to `src/components/ui/`
4. Import using `@/components/ui/ComponentName` or `@/components/ComponentName` pattern

### Static Assets
- Place images, icons, and other static files in `public/`
- Reference in code as `/filename.ext` (e.g., `/logo.png`)
- Use Next.js `<Image>` component for optimized images

### Using shadcn/ui Components
- Browse available components at https://ui.shadcn.com
- Install new components: `npx shadcn@latest add <component-name>`
- Components are fully customizable - edit files in `src/components/ui/`
- Use the `cn()` utility from `@/lib/utils` for conditional classes

### Environment Variables
- Environment files follow `.*.env` pattern (gitignored)
- Access via `process.env.VARIABLE_NAME`

## Key Dependencies

### Production
- `next`: ^16.0.3
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `class-variance-authority`: ^0.7.0
- `clsx`: ^2.1.0
- `lucide-react`: ^0.474.0
- `tailwind-merge`: ^2.5.2

### Development
- `typescript`: ^5
- `tailwindcss`: ^3.4.0
- `tailwindcss-animate`: ^1.0.7
- `eslint`: ^9 with TypeScript ESLint
- `typescript-eslint`: ^8
- `@eslint/js`: ^9
- `globals`: ^15
- `autoprefixer` and `postcss` for Tailwind

## Notes

- React Strict Mode is enabled in `next.config.mjs`
- No API routes currently implemented
- Single page application with potential to expand
- Dark mode supported via CSS class (`.dark`) for shadcn/ui theming
- ESLint 9 with flat config format (`eslint.config.mjs`)
- shadcn/ui components are installed locally and fully customizable
