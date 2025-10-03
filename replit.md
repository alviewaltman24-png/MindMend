# Mental Hygiene - Self-Reflection & Journaling App

## Overview

Mental Hygiene is a web application designed to help users manage inner conflict, negative thoughts, and emotional challenges through structured journaling exercises and AI-assisted cognitive behavioral therapy (CBT) techniques. The app provides a safe, private space for self-reflection with features including emotion check-ins, guided journaling prompts, AI-powered thought pattern analysis, and a library of thinking errors and positive alternatives.

The application focuses on authenticity and rawness rather than overly polished wellness aesthetics, with a deliberately desaturated color palette and minimal distractions to create an honest, supportive environment for confronting difficult emotions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript for type safety and maintainable component development
- Vite as the build tool and development server for fast hot module replacement (HMR)
- Wouter for lightweight client-side routing (minimal bundle size compared to React Router)

**UI Component System:**
- shadcn/ui component library with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for managing component variants
- Custom theme system supporting dark mode (primary experience) and light mode with HSL color variables

**State Management:**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Local React state for UI-specific concerns (form inputs, multi-step wizard state)
- Query client configured with custom fetch wrapper for consistent API error handling

**Design Philosophy:**
- "Raw and Real" aesthetic with intentionally desaturated colors to avoid false positivity
- Dark mode as the default experience with warm off-white backgrounds in light mode
- Generous spacing and readable typography (Inter font family) for accessibility
- Minimal, honest UI without cheerful colors or overly polished elements

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- Custom middleware for request logging and error handling
- Development-only Vite middleware integration for seamless full-stack development

**Database & ORM:**
- Drizzle ORM for type-safe database queries and schema management
- PostgreSQL via Neon serverless (using @neondatabase/serverless with WebSocket support)
- Schema-first approach with Drizzle-Zod for runtime validation
- Migration management through Drizzle Kit

**API Design:**
- RESTful endpoints for journal entries and AI suggestions
- JSON request/response format with Zod validation schemas
- Repository pattern through storage abstraction layer (IStorage interface)
- Separation of concerns: routes → storage layer → database

**Data Models:**
- `journal_entries`: Stores user journal entries with emotion, intensity, and multi-step responses
- `ai_suggestions`: Stores AI-generated thought reframes with thinking error identification and acceptance tracking
- Cascade deletion for AI suggestions when parent journal entry is deleted

### External Dependencies

**AI Integration:**
- OpenAI GPT-5 for cognitive behavioral therapy analysis
- Analyzes user thoughts to identify thinking errors (catastrophizing, all-or-nothing thinking, mind reading, etc.)
- Generates reframed thoughts and explanations using structured JSON responses
- API key authentication via environment variables

**Database Service:**
- Neon PostgreSQL serverless database
- WebSocket-based connection pooling for serverless compatibility
- Connection URL configured via DATABASE_URL environment variable

**Development Tools:**
- Replit-specific plugins for development experience (cartographer, dev banner, runtime error overlay)
- ESBuild for production server bundling
- TypeScript compiler for type checking (noEmit mode, bundler module resolution)

**Session & Authentication:**
- connect-pg-simple for PostgreSQL-backed session storage (prepared for future user authentication)

### Key Architectural Decisions

**Monorepo Structure:**
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and schemas (Drizzle models, Zod validators)
- Path aliases (`@/`, `@shared/`) for clean imports across the codebase

**Type Safety Strategy:**
- Drizzle schema as single source of truth for database structure
- Drizzle-Zod to automatically generate runtime validators from schema
- Shared types between frontend and backend prevent API contract mismatches
- TypeScript strict mode enabled across entire codebase

**Multi-Step Journaling Flow:**
- Stateful wizard component tracks current step and accumulated responses
- Four-step guided prompts: situation → emotions → automatic thoughts → pattern identification
- Responses stored as array in database, enabling flexible prompt evolution
- AI analysis triggered on completion to provide cognitive reframing suggestions

**AI Interaction Pattern:**
- Asynchronous analysis via mutation hooks (TanStack Query)
- Structured system prompts define CBT expert persona and expected JSON format
- Response format validation ensures consistent AI output structure
- User acceptance tracking for suggested reframes (future ML training data)