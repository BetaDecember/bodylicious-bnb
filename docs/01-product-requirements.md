# Product Requirements Document
## Bodylicious BnB — Handcrafted Bath & Body Store

**Version:** 1.0
**Last Updated:** June 2026
**Status:** Draft

---

## 1. Executive Summary

Bodylicious BnB (Bodylicious Bath And Body) is a direct-to-consumer e-commerce store for handcrafted, paraben-free, eco-friendly bath and body products. The brand is rooted in a mountain-workshop ethos — small-batch, ingredient-transparent, and sustainability-led.

**Tagline:** *"Foraged, milled, and mountain-poured."*

This document defines the v1 scope, target users, success metrics, and feature set for the storefront and admin experience.

---

## 2. Brand Identity

### 2.1 Mission
Deliver honest, homegrown bath and body care that is kind to skin and to the earth.

### 2.2 Core Values
- **Handcrafted** — every product is small-batch made by hand
- **Thoughtful** — ingredient lists are transparent and purposeful
- **Homegrown** — rooted in Sikkim / mountain workshop tradition
- **Paraben Free** — no parabens, sulfates, or harsh synthetics
- **Eco-Friendly** — recyclable packaging, low-impact supply chain

### 2.3 Brand Personality
Earthy but clean. Warm but breathable. Feels like walking into a quiet, fragrant, wood-paneled workshop in the hills.

---

## 3. Target Audience

### 3.1 Primary Persona — "The Conscious Buyer"
- **Demographics:** 25–45 years old, urban / semi-urban, India
- **Mindset:** Reads labels, prefers natural over mass-market, willing to pay a premium for transparency
- **Channels:** Instagram, Google search, word-of-mouth
- **Pain point:** Hard to find genuinely natural products that look and feel premium

### 3.2 Secondary Persona — "The Gift Giver"
- Looks for unique, well-packaged gifts for friends and family
- Browses around festive seasons and special occasions
- Values presentation, story, and unboxing experience

### 3.3 Tertiary Persona — "The Loyalist / Subscriber"
- Has used the products, wants regular supply
- Open to subscribe-and-save model for soaps, shampoo bars, body butters
- Engages with brand content, leaves reviews

---

## 4. Goals & Success Metrics

### 4.1 Business Goals (v1)
1. Launch a working storefront accepting orders within 12 weeks
2. Reach 1,000 unique visitors in the first month post-launch
3. Achieve a 2% conversion rate in the first 3 months
4. Build a 500-person email list within 6 months
5. Average Order Value (AOV) of ₹800+

### 4.2 KPIs
- **Traffic:** sessions, source mix
- **Conversion:** checkout completion rate, cart abandonment
- **Customer:** repeat purchase rate, subscription retention
- **Operational:** order fulfillment time, support ticket volume

---

## 5. v1 Feature Scope

### 5.1 Storefront (Customer-Facing)

| Feature | Priority |
|---|---|
| Home page with hero, featured collections, bestsellers | P0 |
| Product catalog (PLP) with category browsing, filtering, sorting | P0 |
| Product detail page (PDP) with image gallery, ingredients, usage, reviews | P0 |
| Search (Postgres full-text) | P0 |
| Shopping cart (drawer + full page) | P0 |
| Guest checkout | P0 |
| Customer accounts (signup, login, profile, password reset) | P0 |
| Order history & tracking | P0 |
| Multiple saved addresses | P0 |
| Wishlist / Save for later | P1 |
| Product reviews & ratings (verified purchase) | P1 |
| Blog / Journal section (MDX) | P1 |
| Newsletter signup (double opt-in) | P1 |
| Discount / coupon codes | P1 |
| Subscription products (subscribe & save) | P1 |
| About / Our Story page | P0 |
| Contact page (form + WhatsApp + email) | P0 |
| FAQ page (accordion) | P1 |
| Shipping & Returns policy | P0 |
| Privacy policy & Terms | P0 |
| Responsive mobile design | P0 |
| SEO meta tags, sitemap, robots.txt | P0 |
| Analytics integration (Plausible / Umami) | P0 |
| Loading skeletons & empty states | P0 |
| 404 / error pages | P0 |

### 5.2 Admin Panel (Medusa Admin — built-in, customized where needed)

- Product, variant, category, collection, tag management
- Image upload (Supabase Storage)
- Inventory tracking
- Order management & fulfillment
- Customer management
- Discount code CRUD
- Review moderation
- Subscription management (custom view)
- Newsletter subscriber export
- Blog management (MDX files in repo for v1)

---

## 6. Out of Scope (v2+)

- Multi-currency / multi-region pricing
- Multi-language (i18n)
- Multi-warehouse inventory
- Loyalty / rewards program
- B2B / wholesale portal
- Native mobile app
- Live chat / chatbot
- Affiliate / referral program
- Advanced product recommendations engine
- Custom product bundle builder

---

## 7. User Stories

### 7.1 Customer
- As a buyer, I can browse products by category so I can find what I need.
- As a buyer, I can search for a product by name or ingredient.
- As a buyer, I can read a full ingredient list before purchasing.
- As a buyer, I can add products to my cart and checkout as a guest.
- As a buyer, I can create an account to view past orders and save addresses.
- As a buyer, I can save products to a wishlist for later.
- As a buyer, I can subscribe to a product for recurring delivery and a discount.
- As a buyer, I can apply a discount code at checkout.
- As a buyer, I receive an order confirmation email with tracking information.
- As a buyer, I can leave a review on a product I've purchased.
- As a subscriber, I can pause, skip, or cancel my subscription at any time.

### 7.2 Admin (Owner)
- As an admin, I can add, edit, and remove products and variants.
- As an admin, I can upload product images and reorder them.
- As an admin, I can manage inventory levels and get low-stock alerts.
- As an admin, I can view and process orders, capture payments, and mark as fulfilled.
- As an admin, I can create and manage discount codes with usage rules.
- As an admin, I can view customer details and order history.
- As an admin, I can publish and edit blog posts (via git commit for v1).
- As an admin, I can moderate customer reviews.

---

## 8. Constraints & Assumptions

### 8.1 Constraints
- Tech stack must be free / open source (per-transaction fees for payments still apply)
- Launch target: India only, INR pricing
- Single warehouse, English language only in v1
- No third-party marketplace integration (Amazon, Flipkart) in v1
- Owner is non-technical and will rely on AI assistance for development

### 8.2 Assumptions
- Products are pre-made and stocked; no made-to-order in v1
- Internet and electricity are reliable at the workshop for admin use
- Customer support will be handled by the owner via email and WhatsApp
- Product photography can be shot by the owner (real product, workshop setting)

---

## 9. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Free-tier hosting limits exceeded early | Monitor usage; upgrade path documented |
| Cold starts on Render free tier | Use Fly.io instead, or accept brief delay on first request |
| Subscription plugin instability | Evaluate community plugin in Phase 7; fallback is scheduled-order MVP |
| Limited dev capacity (AI-assisted) | Phase plan with clear milestones; favor well-documented, AI-friendly tools (Next.js, Medusa, Tailwind) |
| Payment gateway integration complexity | Start with one gateway (Razorpay likely); abstract via Medusa payment plugin |
| SEO competition with established brands | Lean into long-tail content (blog), ingredient-focused PDPs, local SEO |
| Inventory sync errors between admin and storefront | Medusa inventory module is single source of truth; train owner on admin flow |
| Privacy / DPDP Act compliance | Data export & deletion endpoints from day one; clear privacy policy |
