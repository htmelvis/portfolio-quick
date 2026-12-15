# Project: htmelvis

This is a personal portfolio website built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, and shadcn/ui. It's a simple single-page portfolio showcasing professional information.

## Code Style

- TypeScript strict mode, no `any` types
- Named exports, not default exports
- Tailwind utility classes, no custom CSS
- Functional components only, no class components


## Commands

- `pnpm dev`: Dev server (port 3000)
- `pnpm test`: Jest tests
- `pnpm lint`: ESLint + Prettier

## Architecture

This project uses Next.js **App Router** (the modern Next.js architecture):

- All routes defined in `src/app/` directory
- `layout.tsx` defines the root layout with HTML structure and global styles
- `page.tsx` files define route content
- Server Components by default (can opt into Client Components with `"use client"`)
- API routes would go in `src/app/api/` (currently none)

## Rules

- NEVER commit .env files
- Always use pnpm, not npm
- Run tests before committing

## Workflow

- Create feature branches before changes
- Run tests before every commit
- Keep PRs focused on a single concern