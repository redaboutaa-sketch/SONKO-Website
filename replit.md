# SONKO Website

Production-ready bilingual (Dutch/English) B2B marketing website for SONKO — an international A-brand soft drinks trading company based in Amsterdam. The site's primary goal is converting visitors into commercial leads via a Request for Quotation (RFQ) form.

## Run & Operate

- `pnpm --filter @workspace/sonko-website run dev` — run the frontend (managed via artifact workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (managed via artifact workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `EMAIL_PROVIDER_API_KEY` — Resend API key for email notifications
- Optional env: `CONTACT_TO_EMAIL` — recipient email (defaults to `ben@sonko.nl`)
- Optional env: `EMAIL_FROM` — sender email (defaults to `noreply@sonko.nl`)
- Optional env: `GA_MEASUREMENT_ID` — Google Analytics 4 measurement ID

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, Wouter routing
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (leads table for RFQ submissions)
- Email: Resend (via `EMAIL_PROVIDER_API_KEY` secret)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/sonko-website/src/i18n/translations.ts` — All NL/EN strings (single source of truth for copy)
- `artifacts/sonko-website/src/hooks/useLocale.ts` — Derives locale from URL path
- `artifacts/sonko-website/src/App.tsx` — All routes (NL + EN), wrapped in Header/Footer/CookieBanner
- `artifacts/sonko-website/src/components/layout/` — Header, Footer, CookieBanner
- `artifacts/sonko-website/src/components/seo/SEO.tsx` — Per-page SEO (title, meta, hreflang, OG)
- `artifacts/sonko-website/src/pages/nl/` — Dutch page components
- `artifacts/sonko-website/src/pages/en/` — English page components
- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/leads.ts` — Lead/RFQ database schema
- `artifacts/api-server/src/routes/rfq.ts` — RFQ endpoint (validate, store, email)
- `attached_assets/sonko_design/uploads/` — Brand assets (logo, logistics photos)

## Architecture decisions

- Bilingual routing via URL prefix (`/nl/*`, `/en/*`). Root `/` redirects to `/nl`. Language switcher navigates to the equivalent page, not the homepage.
- Translations are a plain TS object (not a library) — lightweight and type-safe.
- RFQ form stores leads in PostgreSQL (`leads` table) before attempting email, so no lead is ever lost if email fails.
- Email sending is fire-and-forget (non-blocking) — form submission returns 201 immediately regardless of email success.
- Rate limiting is in-memory per IP (5 requests / 10 min) — sufficient for a B2B site with low form volume.
- No e-commerce, no auth, no shopping cart — this is a pure marketing + lead-gen site.

## Product

Bilingual B2B marketing website for SONKO. Pages:
- Home (hero, about, services grid, why SONKO, international network, mission, CTA band)
- Products (brand assortment)
- Services (6 service types in detail)
- About SONKO
- Why SONKO (5 benefit cards)
- How We Work (4-step process)
- Contact / RFQ form
- Privacy Policy (NL + EN)
- Cookie Policy (NL + EN)
- 404 Not Found

## User preferences

_Populate as you build._

## Gotchas

- Logo and images imported via `@assets/sonko_design/uploads/...` (Vite alias pointing to `attached_assets/`)
- Orval generates `zod.email()` / `zod.int()` for OpenAPI `format: email` and `type: integer` — these are Zod v4 methods and break typecheck. Use plain `type: string` + manual validation and `type: number` instead.
- Run `pnpm run typecheck:libs` before `pnpm --filter @workspace/api-server run typecheck` after any schema change.
- Email only sends if `EMAIL_PROVIDER_API_KEY` secret is set. Without it, leads are still saved to DB.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
