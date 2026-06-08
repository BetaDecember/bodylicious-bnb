# Technical Requirements Document
## Bodylicious BnB — Handcrafted Bath & Body Store

**Version:** 1.0
**Last Updated:** June 2026
**Status:** Draft

---

## 1. Architecture Overview

Bodylicious BnB uses a **headless commerce** architecture with three primary layers, plus external services for payments, email, storage, and analytics.

```
┌──────────────────────────────────────────────────────────────┐
│                       CUSTOMERS                               │
│             (Browser, Mobile Browser, Tablet)                  │
└──────────────────────────────────────────────────────────────┘
                              │
                              │  HTTPS
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  STOREFRONT (Next.js 15)                       │
│           Vercel (CDN + Edge + Serverless)                     │
│  - App Router, Server Components, Route Handlers               │
│  - Tailwind CSS, shadcn/ui, Medusa JS SDK                     │
│  - MDX blog content, next/image, next/font                    │
└──────────────────────────────────────────────────────────────┘
                              │
                              │  REST (Medusa JS SDK)
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  BACKEND (Medusa.js v2)                        │
│            Render or Fly.io (Node.js container)                │
│  - Products, Orders, Customers, Discounts (core)               │
│  - Custom modules: Reviews, Wishlist, Subscriptions,           │
│    Newsletter                                                  │
│  - Payment & Fulfillment plugins                               │
│  - Cron worker for subscription renewals                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                │
│  - PostgreSQL (Neon free tier, serverless)                     │
│  - Supabase Storage (S3-compatible, product images)            │
│  - Optional: Redis (Upstash free tier) for cache/sessions      │
└──────────────────────────────────────────────────────────────┘

EXTERNAL SERVICES (free tier or per-transaction):
  - Razorpay   — payments + subscription billing (India, txn fees)
  - Resend     — transactional + newsletter email (3,000/mo free)
  - Plausible  — analytics (self-hosted, free)
  - Sentry     — error monitoring (optional, 5,000 events/mo free)
  - UptimeRobot — uptime monitoring (free tier)
```

---

## 2. Tech Stack (Locked Versions)

### 2.1 Storefront

| Component | Version | Purpose |
|---|---|---|
| Next.js | 15.x | React framework, App Router |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Utility-first CSS |
| shadcn/ui | latest | Copy-paste component primitives |
| Medusa JS SDK | latest | Typed API client |
| Zod | 3.x | Schema validation |
| React Hook Form | 7.x | Form management |
| Lucide Icons | latest | Icon library |
| next-themes | latest | Theme system (future dark mode) |
| next-mdx-remote | latest | MDX blog rendering |
| @vercel/analytics | latest | Optional Vercel-native analytics |
| Plausible / Umami tracker | latest | Privacy-friendly analytics |

### 2.2 Backend

| Component | Version | Purpose |
|---|---|---|
| Medusa.js | 2.x | Commerce engine |
| Node.js | 20 LTS | Runtime |
| TypeScript | 5.x | Type safety |
| PostgreSQL | 15+ | Database |
| MikroORM | latest | ORM (bundled with Medusa) |
| Redis (optional) | 7+ | Cache / sessions (Upstash free tier) |

### 2.3 Infrastructure

| Service | Purpose | Free Tier |
|---|---|---|
| Vercel | Storefront hosting | 100GB bandwidth/mo, unlimited static |
| Render or Fly.io | Backend hosting | Render sleeps on idle; Fly.io stays warm |
| Neon | PostgreSQL hosting | 0.5GB storage, 191.9 compute hrs/mo |
| Supabase Storage | Product image storage (S3) | 1GB |
| Resend | Transactional + marketing email | 3,000 emails/mo, 100/day |
| Plausible / Umami | Analytics (self-hosted) | Free if self-hosted |
| Upstash (optional) | Redis cache | 10K commands/day |
| Sentry (optional) | Error tracking | 5,000 events/mo |
| UptimeRobot (optional) | Uptime monitoring | 50 monitors free |
| GitHub | Repo + CI | Free for public/private |

### 2.4 Development Tools

| Tool | Purpose |
|---|---|
| pnpm | Package manager (faster than npm/yarn) |
| Turborepo | Monorepo orchestration (storefront + backend) |
| ESLint | Linting |
| Prettier | Code formatting |
| Husky + lint-staged | Git hooks (lint/format on commit) |
| GitHub Actions | CI/CD |
| DBeaver / pgAdmin | DB inspection |
| Postman / Insomnia / Bruno | API testing |
| VS Code | Editor (recommended) |

---

## 3. Repository Structure (Monorepo)

```
bodylicious-bnb/
├── apps/
│   ├── storefront/              # Next.js 15 app
│   │   ├── app/                 # App Router (routes)
│   │   ├── components/          # React components
│   │   ├── lib/                 # Utilities, hooks, API client
│   │   ├── content/             # MDX blog posts
│   │   ├── public/              # Static assets
│   │   ├── styles/              # Global CSS
│   │   └── ...
│   └── backend/                 # Medusa.js v2 app
│       ├── src/
│       │   ├── modules/         # Custom modules (reviews, wishlist, subscriptions, newsletter)
│       │   ├── api/             # Custom API routes
│       │   ├── workflows/       # Business workflows
│       │   ├── jobs/            # Cron jobs (subscription renewal)
│       │   ├── subscribers/     # Event subscribers
│       │   └── ...
│       └── ...
├── packages/
│   ├── ui/                      # Shared UI primitives (optional)
│   ├── types/                   # Shared TypeScript types
│   └── config/                  # Shared ESLint/TS configs
├── docs/                        # Planning documents
├── .github/
│   └── workflows/               # CI/CD
├── turbo.json
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

---

## 4. Environments

### 4.1 Local Development
- macOS / Linux / Windows (WSL2)
- Node.js 20 LTS via nvm or asdf
- pnpm 9.x via corepack
- Docker (only if using local Postgres instead of Neon dev branch)
- VS Code + recommended extensions (ESLint, Prettier, Tailwind IntelliSense)
- Git

### 4.2 Environments Matrix

| Env | Storefront | Backend | Database | Purpose |
|---|---|---|---|---|
| Local | `localhost:3000` | `localhost:9000` (admin `:7001`) | Neon dev branch | Active development |
| Preview | Vercel preview URL | Render preview / Fly preview | Neon preview branch | Per-PR testing |
| Staging | staging.bodyliciousbnb.in | Render staging | Neon staging | Pre-prod validation |
| Production | bodyliciousbnb.in | Render / Fly.io prod | Neon prod | Live traffic |

---

## 5. Security Requirements

### 5.1 Application Security
- HTTPS only — HSTS enabled (automatic on Vercel + Render/Fly)
- Input validation on all forms (Zod schemas, both client and server)
- CSRF protection (Medusa built-in on store + admin)
- Rate limiting on auth endpoints and checkout (via Medusa middleware or Upstash)
- Secrets in environment variables only — never in code, never in `.md` files
- Razorpay webhooks verified with signing secret
- Content Security Policy headers (set in `next.config.js` and Medusa middleware)

### 5.2 Data Security
- Passwords hashed via bcrypt (Medusa default)
- Payment data tokenized — never stored on our servers
- PII (addresses, phone) encrypted at rest (Neon supports TDE on paid tier; default encryption on free)
- DPDP Act (India) compliance: data export and account deletion endpoints
- Database backups via Neon PITR (7 days on free tier)

### 5.3 Operational Security
- 2FA on admin accounts (Medusa supports TOTP)
- Least-privilege DB user for app (no DDL on runtime user)
- Branch protection on `main`: PR review required, status checks required
- Dependabot weekly dependency updates
- Secrets rotation policy: every 90 days for production keys

---

## 6. Performance Requirements

| Metric | Target |
|---|---|
| Largest Contentful Paint (LCP) | < 2.5s on 4G |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time to First Byte (TTFB) | < 600ms |
| Lighthouse Performance | > 90 mobile, > 95 desktop |
| Lighthouse Accessibility | > 95 |
| Lighthouse SEO | > 95 |
| API response time (p95) | < 300ms |
| Search response time (p95) | < 200ms |

### Optimization Strategies
- `next/image` for all product images (AVIF/WebP, responsive `srcset`)
- Static generation (SSG) for product, category, blog pages
- Incremental Static Regeneration (ISR) for product inventory
- Edge caching via Vercel CDN
- DB connection pooling (Neon built-in pooler)
- Postgres query optimization: indexes on hot columns, N+1 prevention
- Bundle size budget: < 200KB JS on PDP initial load

---

## 7. Scalability

- **v1 targets:** up to 500 SKUs, 100 concurrent users, 1,000 orders/day
- **Free-tier headroom:** Neon (0.5GB) holds ~50K products, Vercel (100GB/mo) serves ~500K page views
- **Upgrade path documented** in `docs/06-implementation-plan.md` (paid tiers, managed services)

---

## 8. Observability

- **Logging:** Structured JSON to stdout; Render/Fly capture to log drains
- **Errors:** Sentry (optional) with release tracking
- **Uptime:** UptimeRobot pings `/health` every 5 min
- **Analytics:** Plausible / Umami self-hosted for traffic & ecommerce events
- **Business metrics:** Medusa analytics module + custom admin dashboard (later)
- **Alerts:** Email on Sentry error spike; PagerDuty not needed at this scale

---

## 9. Disaster Recovery

- **DB:** Neon auto-backup with PITR, 7-day retention on free tier
- **Code:** Full history in GitHub
- **Images:** Supabase Storage replicates across zones
- **Configs:** All infra-as-code or env-var-driven; reproducible from repo
- **RPO (Recovery Point Objective):** 24 hours
- **RTO (Recovery Time Objective):** 4 hours

---

## 10. Browser & Device Support

- **Desktop:** Last 2 versions of Chrome, Firefox, Safari, Edge
- **Mobile:** iOS Safari 15+, Chrome Android (last 2)
- **Tablets:** iPad, Android tablets (responsive)
- **Accessibility target:** WCAG 2.1 AA

---

## 11. Third-Party Services — Account & API Key Checklist

> All sensitive keys go in `.env` files locally and in the hosting platform's secret manager. **Never** committed to Git or stored in `.md` files. Use `.env.example` to list the variable names only.

| Service | Account | Variables to set in `.env` |
|---|---|---|
| Neon | `neon.tech` | `DATABASE_URL` |
| Supabase | `supabase.com` | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_S3_ENDPOINT`, `SUPABASE_S3_ACCESS_KEY_ID`, `SUPABASE_S3_SECRET_ACCESS_KEY`, `SUPABASE_S3_BUCKET` |
| Vercel | `vercel.com` | `NEXT_PUBLIC_MEDUSA_BACKEND_URL`, `MEDUSA_STOREFRONT_API_KEY` (CI: `VERCEL_TOKEN`) |
| Render / Fly.io | `render.com` / `fly.io` | Many — see backend `.env.example` (CI: platform API key) |
| Resend | `resend.com` | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |
| Razorpay (Phase 2) | `razorpay.com` | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` |
| Plausible | Self-host | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `PLAUSIBLE_API_KEY` |
| Sentry (optional) | `sentry.io` | `SENTRY_DSN` (frontend + backend) |
| GitHub | `github.com` | `GITHUB_TOKEN` for CI |
| Sentry / UptimeRobot | Optional | DSN / monitor URLs |

> Step-by-step account creation and key generation instructions will be provided in a follow-up guide after these planning files are written.
