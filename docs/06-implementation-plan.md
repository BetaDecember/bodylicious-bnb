# Implementation Plan
## Bodylicious BnB

**Version:** 1.0
**Last Updated:** June 2026

**Estimated Timeline:** 10–12 weeks (working part-time with AI assistance)

---

## 1. Phased Roadmap

| Phase | Focus | Duration | Milestone |
|---|---|---|---|
| 0 | Setup & Foundations | Week 1 | Monorepo running locally, CI green |
| 1 | Core Storefront & Catalog | Weeks 2–3 | Users can browse and view products |
| 2 | Cart & Checkout | Weeks 3–4 | Users can complete a guest purchase |
| 3 | Customer Accounts | Week 5 | Signup, login, order history |
| 4 | Content (Blog, About, FAQ) | Week 6 | Informational pages live |
| 5 | Reviews & Wishlist | Week 7 | Engagement features |
| 6 | Discounts | Week 8 | Coupon system working |
| 7 | Subscriptions | Week 9 | Recurring orders |
| 8 | Newsletter & Analytics | Week 10 | Marketing & tracking |
| 9 | Polish, SEO, Performance | Week 11 | Lighthouse 90+, accessible |
| 10 | Launch Prep | Week 12 | Production deploy, DNS, go-live |

> Phases 1–2 and 3–4 can run partly in parallel if desired. Adjust as you go.

---

## 2. Phase 0 — Setup & Foundations (Week 1)

### 2.1 Accounts to Create
- [ ] GitHub (sign in or create)
- [ ] Neon — `https://neon.tech`
- [ ] Supabase — `https://supabase.com`
- [ ] Vercel — `https://vercel.com`
- [ ] Render or Fly.io — `https://render.com` / `https://fly.io`
- [ ] Resend — `https://resend.com`
- [ ] (Optional) Plausible / Umami — self-host
- [ ] (Optional) Sentry — `https://sentry.io`

### 2.2 Tasks
- [ ] Create new GitHub repo: `bodylicious-bnb`
- [ ] Initialize monorepo with pnpm + Turborepo
- [ ] Set up `apps/storefront` (Next.js 15, TypeScript, Tailwind, shadcn/ui)
- [ ] Set up `apps/backend` (Medusa.js v2)
- [ ] Create `docs/` folder (this planning, already done)
- [ ] Add `README.md` with quick start
- [ ] Add `.gitignore` (Node, .env, dist, etc.)
- [ ] Add `.env.example` files for both apps (variable names only, no values)
- [ ] Configure ESLint, Prettier, Husky, lint-staged
- [ ] Set up Neon project → get `DATABASE_URL`
- [ ] Set up Supabase project → create `product-images` bucket (public read)
- [ ] Connect repo to Vercel → auto-deploy on push
- [ ] Connect repo to Render/Fly.io → auto-deploy backend
- [ ] Add GitHub Actions: lint + typecheck on every PR
- [ ] Verify: storefront on `:3000`, backend on `:9000`, admin on `:7001` all start locally

### 2.3 Definition of Done
- Both apps start locally with `pnpm dev`
- CI pipeline is green on first commit
- `.env.example` lists every required variable (names only)
- Vercel preview + Render preview both deploy successfully
- A simple "Hello" page on storefront, Medusa admin reachable on backend

---

## 3. Phase 1 — Core Storefront & Catalog (Weeks 2–3)

### 3.1 Backend
- [ ] Seed initial Region (India, INR)
- [ ] Seed default Shipping Options (Standard ₹60, Express ₹150, free over ₹999)
- [ ] Configure tax strategy: GST-inclusive pricing (display final price; tax broken out at checkout if needed)
- [ ] Configure S3 plugin for Supabase Storage
- [ ] Create product categories: Bar Soaps, Body Butters, Bath Salts, Hair Care, Gift Sets
- [ ] Add 8–10 sample products via admin (use real products if photography ready)
- [ ] Upload product images to Supabase Storage
- [ ] Add ingredient lists, usage instructions via product metadata
- [ ] Verify search via `GET /store/products?q=...` works

### 3.2 Storefront
- [ ] Implement layout: Header (logo, nav, search, account, cart), Footer, mobile menu
- [ ] Apply color palette and typography tokens
- [ ] Build Home page: hero, featured collections, bestsellers, brand story teaser, journal teasers, newsletter
- [ ] Build `/shop` (PLP): category filter, sort, pagination, responsive grid
- [ ] Build `/products/[handle]` (PDP): gallery, variant selector, qty, add to cart, wishlist heart, accordions
- [ ] Implement search with Postgres FTS (header search + results page)
- [ ] Breadcrumbs
- [ ] Loading skeletons
- [ ] 404 page
- [ ] Empty states

### 3.3 Definition of Done
- Customer can browse the catalog, see details, and search
- All pages responsive and accessible (basic)
- Lighthouse Performance > 80 (mobile)

---

## 4. Phase 2 — Cart & Checkout (Weeks 3–4)

### 4.1 Cart
- [ ] Cart drawer (slide-in) with item management
- [ ] Persistent cart: localStorage for guests, DB for logged-in
- [ ] Cart page `/cart` with full details
- [ ] Free-shipping progress bar
- [ ] "Continue shopping" and "Checkout" CTAs

### 4.2 Checkout
- [ ] Multi-step checkout: Address → Shipping → Payment
- [ ] India-specific address form (state dropdown, 6-digit PIN, 10-digit phone with validation)
- [ ] Guest checkout (default) with optional account creation on success
- [ ] Order summary (sticky on desktop, collapsible on mobile)
- [ ] Discount code field (functional in Phase 6; placeholder for now)
- [ ] Trust badges (secure payment, easy returns)
- [ ] Integrate Razorpay (or Stripe — final decision before this phase)
- [ ] Payment success / failure handling with retry
- [ ] Order confirmation page `/checkout/confirmation/[orderId]`
- [ ] Order confirmation email (Resend) with receipt + tracking placeholder

### 4.3 Definition of Done
- A real test order completes end-to-end with payment
- Order appears in Medusa admin with correct status
- Customer receives confirmation email
- Order confirmation page shows correct details

---

## 5. Phase 3 — Customer Accounts (Week 5)

### 5.1 Backend
- [ ] Configure customer auth (email + password)
- [ ] Email verification flow
- [ ] Password reset flow
- [ ] Customer groups (optional, for future B2B)

### 5.2 Storefront
- [ ] `/account/login` and `/account/register` pages
- [ ] Auth context/hook for client state
- [ ] Header account menu (login state, dropdown)
- [ ] `/account` dashboard with quick stats
- [ ] `/account/profile` — edit name, email, phone, change password
- [ ] `/account/orders` — list with status, link to detail
- [ ] `/account/orders/[id]` — detail with reorder, review CTAs
- [ ] `/account/addresses` — CRUD addresses, set defaults
- [ ] Logout

### 5.3 Definition of Done
- User can sign up, verify email, log in, log out
- User can view past orders
- User can manage addresses
- Password reset works end-to-end

---

## 6. Phase 4 — Content (Week 6)

### 6.1 Static Pages
- [ ] `/about` — brand story, values, founder, workshop gallery
- [ ] `/contact` — form + WhatsApp + email + address
- [ ] `/faq` — accordion, categorized
- [ ] `/shipping-returns` — policy
- [ ] `/privacy` — privacy policy
- [ ] `/terms` — terms of service

### 6.2 Blog
- [ ] Set up MDX in Next.js (`@next/mdx` or `next-mdx-remote`)
- [ ] Blog index `/journal` with category filter chips
- [ ] Blog post page `/journal/[slug]`
- [ ] Blog cards in shared components
- [ ] Seed 3–4 sample posts (e.g., "Why paraben-free matters", "Our soap-making process", "Ingredient spotlight: shea butter")
- [ ] RSS feed (`/journal/rss.xml`)
- [ ] Sitemap integration

### 6.3 Definition of Done
- All static pages live with real content
- Blog index and post pages rendering
- SEO meta tags on every page
- RSS feed valid

---

## 7. Phase 5 — Reviews & Wishlist (Week 7)

### 7.1 Reviews
- [ ] Create Review module (entity, migrations, service, API)
- [ ] Admin: list, approve, reject
- [ ] Storefront: review list on PDP with rating breakdown (avg, count, distribution)
- [ ] Review submission form (verified-purchase check)
- [ ] "Pending moderation" message after submit
- [ ] "Your review is live" email (Resend)

### 7.2 Wishlist
- [ ] Create Wishlist module
- [ ] Heart icon on PLP and PDP (filled state when saved)
- [ ] `/account/wishlist` page
- [ ] "Add to Cart" and "Remove" actions
- [ ] Login prompt for guests (with localStorage fallback + merge on login)
- [ ] Wishlist count badge in header

### 7.3 Definition of Done
- Logged-in customers can submit reviews
- Reviews appear on PDP after admin approval
- Customers can save and manage wishlist
- Localstorage → DB merge works

---

## 8. Phase 6 — Discounts (Week 8)

- [ ] Configure Medusa discount module (built-in)
- [ ] Admin: create, edit, disable discount codes
- [ ] Discount validation at checkout
- [ ] Apply to cart, recalculate totals
- [ ] Support: percentage, fixed amount, free shipping
- [ ] Conditions: minimum cart value, specific products, specific collections
- [ ] Usage limits (total and per-customer) and expiry
- [ ] "Coupon applied" / error messaging
- [ ] Test edge cases: expired, max uses reached, min not met, wrong product

### 8.1 Definition of Done
- Admin can create and disable codes
- Customers can apply valid codes at checkout
- Invalid codes show clear, friendly error messages
- All edge cases tested

---

## 9. Phase 7 — Subscriptions (Week 9)

- [ ] **Evaluate** community Medusa subscription plugin (e.g., `medusa-plugin-subscriptions`) — start a spike
- [ ] If stable: integrate and configure
- [ ] If unstable: build thin custom module (see Schema doc § 4.3) with:
  - Subscription / SubscriptionItem / SubscriptionEvent entities
  - APIs for create, pause, resume, cancel, change frequency
  - Razorpay subscription OR tokenized card billing (one-time at each renewal)
- [ ] Cron job: daily, find due subscriptions, charge, create Order
- [ ] PDP UI: one-time vs. subscription toggle with savings messaging
- [ ] Cart: subscription line item indicator
- [ ] `/account/subscriptions` page: list, manage each
- [ ] Emails: subscription confirmation, renewal receipt, payment failed
- [ ] Retry logic for failed payments (3 attempts over 7 days)
- [ ] Admin: subscription list, manual charge

### 9.1 Definition of Done
- Customer can subscribe to a product
- Subscription renews automatically (tested with test gateway in sandbox)
- Customer can pause / resume / cancel
- Failed payments retry and notify customer
- Order is created on each renewal with same address and items

---

## 10. Phase 8 — Newsletter & Analytics (Week 10)

### 10.1 Newsletter
- [ ] Newsletter subscriber module
- [ ] Footer signup form
- [ ] Exit-intent popup (optional, use a lightweight library)
- [ ] Checkout email opt-in
- [ ] Double opt-in email
- [ ] Resend Audiences sync (nightly job)
- [ ] Unsubscribe link in all marketing emails
- [ ] Admin: subscriber list, export CSV

### 10.2 Analytics
- [ ] Self-host Plausible or Umami (Fly.io or small VPS)
- [ ] Add tracker script to storefront
- [ ] Track key events: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`
- [ ] Revenue goal setup
- [ ] Privacy policy updated to mention analytics

### 10.3 Definition of Done
- Newsletter signups confirmed and synced to Resend
- Analytics tracking purchases and funnel
- Dashboard shows traffic, conversion, revenue

---

## 11. Phase 9 — Polish, SEO, Performance (Week 11)

### 11.1 SEO
- [ ] Per-page meta titles and descriptions
- [ ] OpenGraph + Twitter cards
- [ ] Structured data (Product, Organization, BreadcrumbList, Article for blog)
- [ ] `sitemap.xml` generated dynamically
- [ ] `robots.txt`
- [ ] Canonical URLs
- [ ] Image alt text audit
- [ ] Submit to Google Search Console

### 11.2 Performance
- [ ] Lighthouse audit on key pages (Home, PLP, PDP, Checkout)
  - Targets: Perf > 90 mobile, > 95 desktop
- [ ] Image optimization audit (AVIF/WebP, lazy loading, sizes)
- [ ] Bundle size analysis (target < 200KB initial JS on PDP)
- [ ] Font subsetting and preloading
- [ ] Edge caching review
- [ ] Database query optimization (N+1 check with `EXPLAIN ANALYZE`)
- [ ] Add Redis (Upstash) for session storage if needed

### 11.3 Accessibility
- [ ] Axe / Lighthouse accessibility audit (target > 95)
- [ ] Keyboard navigation testing
- [ ] Screen reader test (VoiceOver / NVDA)
- [ ] Focus states review
- [ ] Color contrast verification
- [ ] Form labels and error messages
- [ ] Skip-to-content link

### 11.4 Definition of Done
- All Lighthouse scores hit targets on mobile and desktop
- All accessibility issues resolved
- SEO audit clean
- Core Web Vitals green in Search Console (after warm-up)

---

## 12. Phase 10 — Launch Prep (Week 12)

- [ ] Final QA pass on all flows (use a manual QA checklist per phase)
- [ ] Test on real devices: iPhone, Android phones, iPad
- [ ] Test all email templates (Gmail, Outlook, Apple Mail, mobile clients)
- [ ] Load test checkout (k6 or simple script targeting `/store/carts`)
- [ ] Set up uptime monitoring (UptimeRobot) for storefront and backend `/health`
- [ ] Configure error monitoring (Sentry, optional)
- [ ] Verify Neon backup / point-in-time recovery
- [ ] Buy / configure domain (Namecheap, Cloudflare, etc.)
- [ ] Configure DNS: storefront (Vercel), backend (Render/Fly), email (Resend DKIM/SPF/DMARC)
- [ ] Set up Razorpay live keys (keep test keys until ready)
- [ ] Privacy policy and terms reviewed (legal optional but recommended)
- [ ] Cookie banner (if using non-essential cookies for analytics)
- [ ] Prepare launch announcement (email list, social, friends & family)
- [ ] Soft launch to 10–20 friends / family
- [ ] Public launch 🚀

---

## 13. Testing Strategy

- **Unit tests:** Vitest (frontend), Jest (backend) — focus on business logic
- **Component tests:** React Testing Library for key components: ProductCard, CartDrawer, CheckoutForm, ReviewForm
- **Integration tests:** API tests for custom modules (Reviews, Wishlist, Subscriptions, Newsletter)
- **E2E tests:** Playwright (optional for v1; consider it for v2 to save time)
- **Visual regression:** Skip for v1
- **Manual QA:** Detailed checklist per phase, executed by owner before merge to `main`

---

## 14. Local Development Workflow

```bash
# Clone and install
git clone https://github.com/[user]/bodylicious-bnb.git
cd bodylicious-bnb
pnpm install

# Copy env templates
cp apps/storefront/.env.example apps/storefront/.env.local
cp apps/backend/.env.example apps/backend/.env

# Fill in values (see Technical Requirements § 11 for what to set)

# Start everything
pnpm dev

# URLs:
# Storefront: http://localhost:3000
# Backend:    http://localhost:9000
# Admin:      http://localhost:7001
```

Common commands:
```bash
pnpm dev              # Start all apps
pnpm build            # Build all
pnpm lint             # Lint all
pnpm typecheck        # Type-check all
pnpm test             # Run all tests

# Filtered to one app
pnpm --filter storefront dev
pnpm --filter backend medusa db:migrate
```

---

## 15. Deployment

### 15.1 Storefront (Vercel)
- Auto-deploy on push to `main` → production
- Preview deploy on every PR
- Env vars set in Vercel dashboard
- Custom domain configured via Vercel DNS

### 15.2 Backend (Render or Fly.io)
- **Render:** Web service, auto-deploy from `main`, release command runs `medusa db:migrate` before new version boots
- **Fly.io:** Dockerfile, `fly deploy`, similar migration step in release command
- Env vars set in platform dashboard

### 15.3 Database (Neon)
- Production branch (separate from main)
- Connection pooling enabled
- Backups: 7-day PITR on free tier

### 15.4 CI/CD (GitHub Actions)
- **On PR:** lint, typecheck, unit tests
- **On merge to main:** same + auto-deploy to staging
- **Manual:** promote staging to production (or auto-promote on tag)

---

## 16. Post-Launch (Week 13+)

- [ ] Monitor errors and performance daily for first 2 weeks
- [ ] Collect customer feedback (in-app survey, email)
- [ ] Iterate on PDP and checkout based on analytics
- [ ] Plan v2 features based on usage data
- [ ] Set up regular dependency updates (Dependabot weekly)
- [ ] Back up database weekly and verify restores
- [ ] Document lessons learned

---

## 17. Risks & Open Questions

| Item | Owner | Status | Notes |
|---|---|---|---|
| Subscription plugin stability | Dev (evaluate in Phase 7) | Open | Spike in week 9 before committing |
| Razorpay vs Stripe final decision | Owner + Dev | Open | Decide before Phase 2 |
| Logo design | Owner | Open | Needed before Phase 1 polish (week 2) |
| Initial product photography | Owner | Open | Needed before Phase 1 launch (week 2) |
| Domain name | Owner | Open | Needed by Phase 10 |
| Legal review of policies | Owner | Open | Optional but recommended |
| GST handling | Owner + Dev | Open | Confirm inclusive vs. exclusive pricing with CA |
| Real product images vs. placeholders | Owner | Open | Placeholders okay for Phase 1; real by Phase 2 |

---

## 18. Communication & Cadence

- **Weekly check-in:** Owner reviews progress with AI assistant, asks questions
- **Task tracking:** Use GitHub Issues for bugs and tasks (lightweight, no extra tool)
- **Decisions:** Document significant decisions in `docs/decisions/` (lightweight ADRs, optional)
- **AI assistance:** Used for code generation, debugging, content drafting, copy review

---

## 19. File / Folder Conventions

### 19.1 Storefront
- `app/` — App Router pages and layouts
- `components/ui/` — shadcn primitives (auto-generated)
- `components/[feature]/` — feature components (e.g., `product/`, `cart/`, `checkout/`)
- `lib/` — utilities, API client, hooks
- `content/journal/` — MDX blog posts
- `public/` — static assets, fonts, grain texture
- `styles/globals.css` — Tailwind base + CSS variables for tokens

### 19.2 Backend
- `src/modules/[name]/` — custom modules (models, service, api)
- `src/api/` — custom API routes
- `src/workflows/` — multi-step business workflows
- `src/jobs/` — cron jobs
- `src/subscribers/` — event subscribers
- `src/migrations/` — MikroORM migrations
- `medusa-config.ts` — main Medusa config
- `.env` — secrets (gitignored)

---

## 20. Versioning & Releases

- **Git:** `main` is always deployable
- **Branches:** `feature/<name>`, `fix/<name>`
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **Tags:** `v0.1.0` for each phase completion
- **Changelog:** Auto-generated from commits, or hand-written in `CHANGELOG.md`

---

## 21. Appendix — Useful AI Prompts

When working with AI to implement features, use prompts like:

- *"Generate a Next.js 15 App Router page for `/products/[handle]` that fetches from Medusa and renders a ProductCard component. Use Tailwind and shadcn."*
- *"Write a Medusa v2 custom module for Reviews with entity, service, and admin/store API routes."*
- *"Explain how to configure S3 file uploads in Medusa v2 with Supabase Storage."*
- *"Generate a TypeScript type for a Medusa cart with line items, addresses, and totals."*
- *"Write a Playwright test for the guest checkout flow."*

Always review AI output for correctness, accessibility, and security before merging.
