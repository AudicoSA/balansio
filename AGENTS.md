# AGENTS.md - Developer Guide

## Setup Commands
```bash
npm install                          # Install dependencies
npx prisma generate                  # Generate Prisma client
npx prisma db push                   # Push schema to database (requires DATABASE_URL in .env)
```

## Development Commands
```bash
npm run dev                          # Start dev server (http://localhost:3000)
npm run build                        # Build for production
npm run start                        # Start production server
npm run lint                         # Run ESLint
```

## Tech Stack
- **Framework**: Next.js 16 (App Router, React 19)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL with Prisma ORM
- **UI Components**: Radix UI primitives
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

## Project Structure
- `app/` - Next.js App Router pages and API routes
- `components/ui/` - Reusable UI components (shadcn/ui)
- `components/sections/` - Page sections (Hero, Features, etc.)
- `lib/` - Utility functions and helpers
- `prisma/` - Database schema and migrations
- `hooks/` - Custom React hooks
- `public/` - Static assets

## Code Conventions
- Use TypeScript with strict typing
- Import paths use `@/` alias for root directory
- Components use arrow functions with named exports
- Follow existing shadcn/ui component patterns
- No comments unless complex logic requires explanation
