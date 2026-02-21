# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Documentation First

**Before generating any code, Claude Code MUST first check the `/docs` directory for relevant documentation.** Always read and refer to the applicable docs files before writing or modifying code. This ensures generated code aligns with project conventions, patterns, and decisions already documented.

- /docs/ui.md

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 15 project using the **App Router** with TypeScript and Tailwind CSS v4.

- **Routing**: File-based via `src/app/`. Each `page.tsx` defines a route; `layout.tsx` wraps children at its directory level.
- **Components**: Server Components by default. Add `"use client"` at the top of a file to opt into client-side rendering.
- **Styling**: Tailwind CSS v4 utility classes. Global styles and CSS variables in `src/app/globals.css`. Dark mode is supported via CSS variables.
- **Path alias**: `@/*` resolves to `./src/*` (configured in `tsconfig.json`).
- **Fonts**: Loaded via `next/font` in `src/app/layout.tsx` and applied as CSS variables.
