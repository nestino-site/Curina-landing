# Curina — marketing site

Quiet, editorial B2B site for villa and luxury hospitality operators. Not the PCGL product engine; this is the credentialing surface only.

## Prerequisites

- Node.js 20+ (LTS recommended for CI)
- npm

## Setup

```bash
cp .env.example .env.local
```

Fill in environment variables. The site runs without optional services using fallbacks (Sanity: local journal seeds; Neon: JWT-only verification without revocation persistence).

## Scripts

| Command | Purpose |
|--------|---------|
| `npm run dev` | Local development (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run token:issue` | Issue a private-viewing JWT (requires `DATABASE_URL`, `CURINA_JWT_SECRET`, `SITE_URL`) |

### Private viewing token

1. Apply the SQL in `scripts/schema.sql` to your Neon database.
2. Run:

```bash
SITE_URL=http://localhost:3000 CURINA_JWT_SECRET=your-256-bit-secret DATABASE_URL=... npm run token:issue -- you@operator.com 14
```

3. Open the printed URL once; you receive an httpOnly cookie and access to `/private/*`.

### Sanity Studio

The route `/studio` explains how to run Studio with the Sanity CLI (`npm run sanity:dev` from `web/`). The Next.js app does not embed Studio (keeps builds stable). Journal falls back to bundled seed posts when Sanity env vars are unset.

## Private routes

There is no Next.js middleware on `/private/*`. `jose` is not compatible with the Edge runtime in this stack, so access control is enforced in `src/app/private/(secure)/layout.tsx` (full JWT verification and optional Neon revocation) and the session cookie is set from `src/app/api/private/session` (Node runtime).

## Deploy (Vercel)

Connect the `web` directory as the project root. Set all variables from `.env.example` in the Vercel dashboard. `cdn.sanity.io` is allowed in `next.config.ts` for images.

## Performance and accessibility

After deploy, run Lighthouse on mobile (target 95+ where feasible) and a WCAG 2.2 AA pass. No Google Analytics; Plausible is optional and cookie-free when enabled.

## Domain and trademark

Before launch: register primary domain, set up Resend sending domain, run trademark search for “Curina” in operating regions. This is operator responsibility; the repo documents intent only.
