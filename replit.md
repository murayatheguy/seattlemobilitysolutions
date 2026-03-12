# Seattle Mobility Solutions - Workspace

## Overview

pnpm workspace monorepo using TypeScript. Full-stack NEMT (Non-Emergency Medical Transportation) website for Seattle Mobility Solutions, Federal Way WA. Features SSR pre-rendering, OBA transit widget, booking system, and equipment rentals.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/web) with SSR pre-rendering via react-helmet-async
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── web/                # React + Vite frontend (MedRide Transport website)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Website Pages

- `/` - Home: Hero, services grid, OBA transit widget, free programs, why-choose-us, testimonials, booking form
- `/services` - Services: Wheelchair, Gurney, Ambulatory transport + equipment rentals grid
- `/about` - About: Francis & Sara Mwangi founding story, mission, team values
- `/contact` - Contact: Booking form + FAQ accordion
- `/why-choose-us` - Why Choose Us: Expanded feature sections
- `/rentals` - Equipment Rentals: Mobility equipment catalog
- `/quote` - Quote Calculator
- `/book` - Book a Ride

## SEO & Pre-rendering

- `react-helmet-async` manages all per-page `<title>`, `<meta>`, `<og:*>`, `<twitter:*>` tags
- `src/entry-server.tsx` — SSR render entry using `renderToString` + static Wouter router
- `prerender.ts` — post-build Node script; generates static HTML for all 6 routes
- `public/sitemap.xml` and `public/robots.txt` — Google crawl ready
- Schema.org `MedicalBusiness` structured data in all pages
- Build scripts: `pnpm build:ssr` (SSR bundle), then `node prerender.ts` (generate static HTML)
- **Production build command**: `pnpm --filter @workspace/web build && SSR=true pnpm --filter @workspace/web build:ssr && cd artifacts/web && node prerender.ts`

## Design System

- Navy: #0f2044, Teal: #09b89d, Off-white: #f7f9fc
- Fonts: Playfair Display (headings), Plus Jakarta Sans (body), Lora italic (accents)
- OBA Transit Widget uses VITE_OBA_API_KEY env var (gracefully degrades without it)

## API Endpoints

- `GET /api/healthz` - Health check
- `POST /api/quotes/calculate` - Calculate trip cost estimate
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - List all bookings
- `GET /api/rentals` - List rental equipment
- `POST /api/contact` - Submit contact form

## Database Tables

- `bookings` - Transport booking records
- `rental_equipment` - Available mobility equipment for rent (seeded with 10 items)
- `contact_messages` - Contact form submissions

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
