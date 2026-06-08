# Backend Schema
## Bodylicious BnB

**Version:** 1.0
**Last Updated:** June 2026

---

## 1. Architecture Recap

- **Backend:** Medusa.js v2 (Node.js, TypeScript, runs on Node 20 LTS)
- **Database:** PostgreSQL 15+ (Neon free tier, serverless)
- **Object Storage:** Supabase Storage (S3-compatible, for product images)
- **Auth:** Medusa built-in (customer + admin)

Medusa provides the core commerce entities out of the box (products, variants, orders, customers, carts, regions, fulfillment, payments, discounts). We extend with custom modules for **Reviews**, **Wishlist**, **Subscriptions**, **Newsletter**, and a simple **Blog** collection (MDX-based for v1, schema documented for future migration).

---

## 2. Entity-Relationship Overview

```
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Customer   │ 1────N  │    Order     │ 1────N  │   OrderItem  │
└──────────────┘         └──────────────┘         └──────────────┘
       │                        │                        │
       │ 1                      │ N                      │ N
       │                        ▼                        ▼
       │                 ┌──────────────┐         ┌──────────────┐
       │                 │   Address    │         │ ProductVariant│
       │                 └──────────────┘         └──────────────┘
       │                                                 │
       │ 1                                               │ N
       ├── N                                             │
       │  ┌──────────────┐         ┌──────────────┐    │ 1
       │  │   Wishlist   │ 1────N  │  WishlistItem│────┘
       │  └──────────────┘         └──────────────┘
       │
       │ 1
       ├── N  ┌──────────────┐
       │     │   Review     │ N────1 ──► ProductVariant
       │     └──────────────┘
       │
       │ 1
       └── N  ┌──────────────┐
             │ Subscription │ 1────N ──► SubscriptionItem ──► ProductVariant
             └──────────────┘
                  │ 1
                  └── N  SubscriptionEvent

┌──────────────┐  N────N  ┌──────────────┐
│   Product    │──────────│  Collection  │
└──────────────┘          └──────────────┘
       │ 1
       ├── N  ┌──────────────┐
       │     │ ProductImage │
       │     └──────────────┘
       │ 1
       └── N  ┌──────────────┐         ┌──────────────┐
             │  ProductCategory│ N──N │   Category   │
             └──────────────┘         └──────────────┘

┌──────────────────┐
│ NewsletterSubscriber│
└──────────────────┘
```

---

## 3. Core Entities (Medusa Provided)

### 3.1 Product

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| title | string | e.g., "Lavender Mountain Soap" |
| handle | string | URL slug, unique (e.g., `lavender-mountain-soap`) |
| description | text | rich text / HTML |
| subtitle | string | optional short tagline |
| status | enum | `draft`, `published`, `proposed` |
| thumbnail | string | URL (Supabase Storage) |
| weight | int | grams (for shipping calc) |
| length / width / height | int | cm |
| hs_code | string | harmonized code for customs |
| origin_country | string | ISO-2, e.g., `IN` |
| material | string | optional |
| metadata | jsonb | flexible: ingredients, usage instructions, subscription enabled, etc. |
| created_at / updated_at / deleted_at | timestamp | soft delete |

### 3.2 ProductVariant

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| product_id | UUID | FK |
| title | string | e.g., "100g" |
| sku | string | unique |
| barcode | string | optional (EAN-13) |
| price | int | **in paise** (smallest INR unit) — e.g., ₹250 = 25000 |
| inventory_quantity | int | managed via Inventory Module |
| manage_inventory | bool | default `true` |
| allow_backorder | bool | default `false` |
| options | jsonb | e.g., `{"Size": "100g", "Scent": "Lavender"}` |
| metadata | jsonb | per-variant data |

### 3.3 ProductOption

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| product_id | UUID | FK |
| title | string | e.g., "Size" |
| values | string[] | e.g., `["100g", "200g"]` |

### 3.4 ProductImage

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| product_id | UUID | FK |
| url | string | Supabase Storage public URL |
| rank | int | sort order (0 = first) |

### 3.5 ProductCategory

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | e.g., "Bar Soaps" |
| handle | string | URL slug, unique |
| parent_id | UUID | nullable, for subcategories |
| description | text | |
| rank | int | sort order |
| metadata | jsonb | |

### 3.6 ProductCollection

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| title | string | e.g., "Bestsellers" |
| handle | string | URL slug, unique |
| metadata | jsonb | |

### 3.7 ProductTag

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| value | string | e.g., "vegan", "gift-set" |

### 3.8 Customer

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| email | string | unique, lowercased |
| first_name / last_name | string | |
| phone | string | E.164 or local |
| password_hash | string | bcrypt via Medusa |
| has_account | bool | false for guest orders that registered an email |
| metadata | jsonb | preferences, source, etc. |
| created_at / updated_at / deleted_at | timestamp | |

### 3.9 Address

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| customer_id | UUID | FK, nullable (for guest orders) |
| first_name / last_name | string | |
| phone | string | |
| company | string | nullable |
| address_1 | string | |
| address_2 | string | nullable |
| city | string | |
| province | string | Indian state |
| postal_code | string | 6-digit PIN |
| country_code | string | `in` |
| is_default_shipping | bool | |
| is_default_billing | bool | |
| metadata | jsonb | |

### 3.10 Cart

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| email | string | nullable until checkout |
| customer_id | UUID | nullable |
| region_id | UUID | FK |
| currency_code | string | `inr` |
| shipping_address_id | UUID | |
| billing_address_id | UUID | |
| metadata | jsonb | |
| completed_at | timestamp | nullable; set when converted to order |
| created_at / updated_at | timestamp | |

### 3.11 LineItem (Cart / Order — same table)

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| cart_id | UUID | FK, one of cart_id / order_id is set |
| order_id | UUID | FK |
| variant_id | UUID | FK |
| title | string | snapshot at time of add |
| description | string | snapshot |
| thumbnail | string | snapshot URL |
| quantity | int | |
| unit_price | int | snapshot (allows historical accuracy) |
| subtotal | int | computed: `unit_price * quantity` |
| total | int | computed after discount |
| metadata | jsonb | e.g., subscription frequency |

### 3.12 Order

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| display_id | int | human-readable, sequential, unique |
| status | enum | `pending`, `completed`, `archived`, `canceled`, `requires_action` |
| fulfillment_status | enum | `not_fulfilled`, `partially_fulfilled`, `fulfilled`, `returned`, `partially_returned`, `canceled`, `requires_action` |
| payment_status | enum | `not_paid`, `awaiting`, `captured`, `partially_refunded`, `refunded`, `canceled`, `requires_action` |
| customer_id | UUID | nullable for guest orders |
| email | string | always set |
| region_id | UUID | FK |
| currency_code | string | `inr` |
| shipping_address_id | UUID | |
| billing_address_id | UUID | |
| subtotal | int | in paise |
| shipping_total | int | |
| tax_total | int | GST calculated at order level |
| discount_total | int | |
| gift_card_total | int | not used v1, default 0 |
| total | int | grand total |
| metadata | jsonb | tracking number, internal notes, etc. |
| created_at / updated_at | timestamp | |

### 3.13 Discount

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| code | string | unique (case-insensitive) |
| rule_id | UUID | FK → DiscountRule |
| is_dynamic | bool | auto-generated codes (rare in v1) |
| is_disabled | bool | soft toggle |
| starts_at | timestamp | |
| ends_at | timestamp | nullable, no expiry |
| usage_limit | int | nullable = unlimited |
| usage_count | int | incremented on use |
| metadata | jsonb | |

### 3.14 DiscountRule

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| description | string | |
| type | enum | `percentage`, `fixed` |
| value | int | percentage * 100 (e.g., 10% = 1000) OR fixed in paise |
| allocation | enum | `total` (applies to cart) or `item` (applies per line) |
| target_type | enum | `all`, `products`, `product_types`, `product_collections`, `customer_groups` |
| target_product_ids | UUID[] | if target_type=products |
| target_collection_ids | UUID[] | if target_type=product_collections |
| min_quantity | int | min items in cart |
| min_subtotal | int | min cart value in paise |
| metadata | jsonb | |

### 3.15 Region

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | e.g., "India" |
| currency_code | string | `inr` |
| tax_rate | float | default 0; GST handled per-product or order-level in v1 |
| tax_code | string | optional |
| countries | string[] | `["in"]` |
| automatic_taxes | bool | false for v1 |

### 3.16 ShippingOption

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | "Standard", "Express" |
| region_id | UUID | FK |
| price_type | enum | `flat`, `calculated` |
| amount | int | paise, if `flat` |
| provider_id | string | shipping provider plugin id |
| data | jsonb | provider-specific (e.g., estimated days, weight brackets) |
| is_return | bool | false (return options not needed for v1) |

### 3.17 PaymentCollection

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| order_id | UUID | FK |
| amount | int | total to collect |
| currency_code | string | `inr` |
| status | enum | `not_paid`, `awaiting`, `authorized`, `partially_captured`, `captured`, `partially_refunded`, `refunded`, `canceled` |
| provider_id | string | e.g., `razorpay` |
| data | jsonb | provider response (payment id, order id, etc.) |
| created_at / updated_at | timestamp | |

### 3.18 InventoryItem & InventoryLevel
Managed by Medusa's Inventory Module. Each ProductVariant is linked to one InventoryItem; stock levels are tracked per `stock_location_id`. The owner manages a single stock location (the workshop).

---

## 4. Custom Modules

### 4.1 Review Module

**Purpose:** Customer reviews on products, with verified-purchase check and admin moderation.

**Table: `review`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| product_id | UUID | FK → product |
| customer_id | UUID | FK → customer, nullable for guest |
| order_id | UUID | FK → order, nullable, used for verified-purchase check |
| rating | int | 1–5, CHECK constraint |
| title | string | nullable, max 120 chars |
| content | text | required, min 20 chars |
| images | string[] | Supabase Storage URLs, max 5 |
| status | enum | `pending`, `approved`, `rejected` |
| rejection_reason | text | nullable, set if rejected |
| created_at / updated_at | timestamp | |

**Indexes:**
- `idx_review_product_status` on `(product_id, status)` — for PDP reviews query
- `idx_review_customer` on `(customer_id)`

**API:**

| Method | Path | Description |
|---|---|---|
| GET | `/store/reviews?product_id=...&status=approved&limit=20&offset=0` | List approved reviews (paginated) |
| POST | `/store/reviews` | Submit review (auth required; must have delivered order) |
| GET | `/admin/reviews?status=pending` | List reviews for moderation |
| POST | `/admin/reviews/:id/approve` | Approve a review |
| POST | `/admin/reviews/:id/reject` | Reject a review (with reason) |
| DELETE | `/admin/reviews/:id` | Hard delete (rare) |

**Business Rules:**
- Customer can only review a product if they have a `delivered` order containing it
- One review per customer per product (enforced by unique index)
- Status defaults to `pending`; visible on PDP only when `approved`
- Average rating computed: `AVG(rating) WHERE status='approved'`

### 4.2 Wishlist Module

**Purpose:** Save products for later.

**Table: `wishlist`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| customer_id | UUID | FK → customer, **unique** (one wishlist per customer) |
| created_at / updated_at | timestamp | |

**Table: `wishlist_item`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| wishlist_id | UUID | FK → wishlist |
| product_id | UUID | FK → product |
| variant_id | UUID | FK → product_variant, nullable |
| added_at | timestamp | |

**Indexes / Constraints:**
- Unique: `(wishlist_id, product_id, variant_id)` — no duplicates

**API:**

| Method | Path | Description |
|---|---|---|
| GET | `/store/wishlist` | Get current customer's wishlist (auth) |
| POST | `/store/wishlist/items` | Add item (auth) |
| DELETE | `/store/wishlist/items/:id` | Remove item (auth) |
| POST | `/store/wishlist/items/move-to-cart` | Move to cart (auth) |
| GET | `/store/wishlist/count` | Header badge count (auth) |

**Guest fallback:** Frontend stores wishlist in `localStorage` until user signs in, then merges into DB.

### 4.3 Subscription Module

**Purpose:** Subscribe-and-save recurring orders.

**Table: `subscription`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| customer_id | UUID | FK → customer |
| status | enum | `active`, `paused`, `canceled`, `failed` |
| frequency | enum | `weekly`, `biweekly`, `monthly`, `bimonthly`, `quarterly` |
| next_renewal_at | timestamp | next scheduled charge |
| payment_method_id | string | tokenized (e.g., Razorpay token) |
| shipping_address_id | UUID | FK → address |
| billing_address_id | UUID | FK → address |
| discount_percent | int | % * 100 (e.g., 10% = 1000), snapshot at creation |
| metadata | jsonb | retry counts, last error, etc. |
| created_at / updated_at / canceled_at | timestamp | |

**Table: `subscription_item`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| subscription_id | UUID | FK |
| variant_id | UUID | FK → product_variant |
| quantity | int | |
| unit_price | int | snapshot in paise (locked at subscription creation) |

**Table: `subscription_event`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| subscription_id | UUID | FK |
| type | enum | `created`, `renewed`, `paused`, `resumed`, `canceled`, `payment_failed`, `payment_retried`, `payment_recovered` |
| data | jsonb | event-specific payload (order_id, error, etc.) |
| created_at | timestamp | |

**Indexes:**
- `idx_subscription_status_next_renewal` on `(status, next_renewal_at)` — for cron lookups

**API:**

| Method | Path | Description |
|---|---|---|
| POST | `/store/subscriptions` | Create subscription (auth) |
| GET | `/store/subscriptions` | List current customer's subscriptions |
| GET | `/store/subscriptions/:id` | Subscription detail |
| POST | `/store/subscriptions/:id/pause` | Pause |
| POST | `/store/subscriptions/:id/resume` | Resume |
| POST | `/store/subscriptions/:id/cancel` | Cancel (immediate or end-of-cycle) |
| PATCH | `/store/subscriptions/:id/frequency` | Change frequency |
| PATCH | `/store/subscriptions/:id/address` | Update shipping address |
| PATCH | `/store/subscriptions/:id/payment` | Update payment method |
| GET | `/admin/subscriptions` | List all (filter by status) |
| POST | `/admin/subscriptions/:id/charge` | Manual charge |

**Cron Job (`jobs/renew-subscriptions.ts`):**
- Runs daily at 02:00 IST
- Finds subscriptions where `status = 'active'` and `next_renewal_at <= NOW()`
- For each:
  1. Charge via Razorpay using stored payment method
  2. On success: create Order from subscription items, send confirmation email, set `next_renewal_at = NOW() + frequency`
  3. On failure: log event, increment retry count, schedule retry in 24h; after 3 failures, set `status = 'paused'` and email customer

**Implementation Note:** v1 will evaluate `medusa-plugin-subscriptions` or similar. If unstable, fall back to a thin custom implementation that creates a new `Order` on each renewal using the line items and address from the subscription record.

### 4.4 Blog Module

**Purpose:** Journal / blog posts. v1 uses MDX files in the Next.js repo (version-controlled, no admin UI). Schema below is documented for a future migration to a managed collection.

**Table: `blog_post`** (future)

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| title | string | |
| slug | string | unique |
| excerpt | text | |
| body | text | MDX source |
| cover_image | string | URL |
| author_id | UUID | FK → blog_author |
| category_id | UUID | FK → blog_category, nullable |
| tags | string[] | |
| status | enum | `draft`, `published`, `archived` |
| published_at | timestamp | nullable |
| seo_title | string | |
| seo_description | string | |
| reading_time_minutes | int | computed |

**Table: `blog_author`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | |
| slug | string | unique |
| bio | text | |
| avatar | string | URL |
| email | string | |

**Table: `blog_category`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | |
| slug | string | unique |
| description | text | |

**v1 Approach:**
- Posts stored as `.mdx` files in `apps/storefront/content/journal/`
- Front matter includes all post metadata
- Author info as a JSON config file (one or two authors)
- Categories as a JSON config or in front matter
- Build reads files at build time, generates static routes
- Owner commits to GitHub to publish

### 4.5 Newsletter Module

**Purpose:** Email list capture and management.

**Table: `newsletter_subscriber`**

| Field | Type | Notes |
|---|---|---|
| id | UUID | PK |
| email | string | unique, lowercased |
| status | enum | `pending`, `confirmed`, `unsubscribed` |
| source | string | `footer`, `popup`, `checkout`, `blog`, `manual` |
| confirm_token | string | nullable, used in double opt-in |
| confirmed_at | timestamp | nullable |
| unsubscribed_at | timestamp | nullable |
| resend_audience_id | string | nullable, Resend audience reference |
| created_at / updated_at | timestamp | |

**Indexes:**
- Unique: `email`
- `idx_subscriber_status` on `(status)` for admin queries

**API:**

| Method | Path | Description |
|---|---|---|
| POST | `/store/newsletter/subscribe` | Capture email, send confirm |
| GET | `/newsletter/confirm?token=...` | Web route that confirms (handled by Next.js API route, updates DB) |
| POST | `/store/newsletter/unsubscribe` | Unsubscribe |
| GET | `/admin/newsletter/subscribers` | List (paginated) |
| GET | `/admin/newsletter/subscribers/export` | CSV export |

**Sync:** Nightly job syncs `confirmed` subscribers to a Resend Audience for marketing sends. Unsubscribes in Resend are reflected back via webhook.

---

## 5. Standard API Endpoints (Medusa + Custom)

### 5.1 Store (Customer-Facing)

| Method | Path | Description |
|---|---|---|
| GET | `/store/products` | List with filters, sort, pagination |
| GET | `/store/products/:id` | Detail |
| GET | `/store/products/:id/reviews` | Custom — approved reviews |
| GET | `/store/categories` | List |
| GET | `/store/collections` | List |
| GET | `/store/regions` | For country/currency (returns India) |
| GET | `/store/shipping-options` | List |
| POST | `/store/carts` | Create cart |
| POST | `/store/carts/:id/line-items` | Add to cart |
| PUT | `/store/carts/:id/line-items/:lineId` | Update qty |
| DELETE | `/store/carts/:id/line-items/:lineId` | Remove |
| POST | `/store/carts/:id/payment-collections` | Initiate payment |
| POST | `/store/carts/:id/complete` | Convert cart to order |
| POST | `/store/customers` | Register |
| POST | `/store/customers/auth` | Login |
| POST | `/store/customers/auth/token` | Refresh token |
| GET | `/store/customers/me` | Profile |
| POST | `/store/customers/password-reset` | Request reset |
| POST | `/store/customers/reset-password` | Set new password |
| GET | `/store/orders` | Order history |
| GET | `/store/orders/:id` | Order detail |
| POST | `/store/wishlist/items` | Custom — add to wishlist |
| GET | `/store/wishlist` | Custom — list wishlist |
| POST | `/store/reviews` | Custom — submit review |
| POST | `/store/subscriptions` | Custom — create subscription |
| GET | `/store/subscriptions` | Custom — list |
| POST | `/store/subscriptions/:id/cancel` | Custom |
| POST | `/store/newsletter/subscribe` | Custom |
| POST | `/store/payment-collections/:id/capture` | Capture (handled by Razorpay plugin) |

### 5.2 Admin

| Method | Path | Description |
|---|---|---|
| GET / POST / PUT / DELETE | `/admin/products` (+ `/:id`) | CRUD (Medusa) |
| GET / POST / PUT / DELETE | `/admin/product-categories` | CRUD |
| GET / POST / PUT / DELETE | `/admin/collections` | CRUD |
| GET / POST / PUT / DELETE | `/admin/orders` (+ `/:id`) | CRUD, fulfill, refund |
| GET / POST / PUT / DELETE | `/admin/customers` | CRUD |
| GET / POST / PUT / DELETE | `/admin/discounts` (+ rules) | CRUD |
| GET / PUT | `/admin/inventory-items` | Stock management |
| GET / POST | `/admin/reviews` (+ `/:id/approve|reject`) | Custom |
| GET | `/admin/subscriptions` | Custom |
| POST | `/admin/subscriptions/:id/charge` | Custom |
| GET | `/admin/newsletter/subscribers` | Custom |
| GET / PUT | `/admin/settings/regions` | Region config |

---

## 6. Webhooks

### 6.1 Inbound (External → Our Backend)

| Source | Event | Action |
|---|---|---|
| Razorpay | `payment.captured` | Update order payment_status → captured |
| Razorpay | `payment.failed` | Update order, send email to customer, log |
| Razorpay | `subscription.charged` | Update subscription last_charged_at |
| Razorpay | `subscription.halted` | Pause subscription, email customer |
| Resend | `email.bounced` | Mark subscriber email invalid, optionally remove |
| Resend | `email.complained` | Auto-unsubscribe from marketing |
| Sentry (optional) | `issue.created` | (no-op; just monitoring) |

### 6.2 Outbound (Our Backend → External)

| Event | Channel | Recipient | Template |
|---|---|---|---|
| `order.placed` | Resend | Customer | Order confirmation |
| `order.shipped` | Resend | Customer | Shipping confirmation + tracking |
| `order.delivered` | Resend | Customer | Delivery + review CTA |
| `order.refunded` | Resend | Customer | Refund issued |
| `order.placed` | Resend | Admin | New order alert |
| `inventory.low_stock` | Resend | Admin | Low stock alert |
| `customer.registered` | Resend | Customer | Welcome + verify |
| `customer.password_reset` | Resend | Customer | Reset link |
| `review.pending` | Resend | Admin | Moderation needed |
| `review.approved` | Resend | Customer | Review live |
| `subscription.created` | Resend | Customer | Subscription welcome |
| `subscription.renewed` | Resend | Customer | Renewal receipt |
| `subscription.payment_failed` | Resend | Customer | Update payment method |
| `subscription.payment_failed` | Resend | Admin | Manual review |
| `newsletter.confirmed` | Resend | Customer | Welcome + first-order discount |

---

## 7. Third-Party Integrations

| Service | Purpose | Auth Method | Env Vars (set locally + on host) |
|---|---|---|---|
| Razorpay | Payments + subscription billing | API key + webhook secret | (see Technical Requirements § 11) |
| Resend | Transactional + marketing email | API key | |
| Supabase Storage | Image storage | S3 access keys | |
| Plausible | Analytics (self-hosted) | API key | |
| Sentry (optional) | Error tracking | DSN | |

> All secret values are stored in `.env` locally and in the platform secret manager in production. They are **never** committed to Git or written into `.md` files.

---

## 8. Database Migrations

- Medusa uses MikroORM migrations, stored in `apps/backend/src/migrations/`
- Custom modules ship their own migration files alongside
- Local: `pnpm --filter backend medusa db:generate <name>` to create, `pnpm --filter backend medusa db:migrate` to apply
- CI: migrations run as a pre-deploy step before app boot
- Production: same — `medusa db:migrate` runs in release command on Render/Fly before new version receives traffic

---

## 9. Indexes & Performance

Beyond Medusa defaults:

| Table | Index | Reason |
|---|---|---|
| product | `handle` UNIQUE | URL lookups |
| product_variant | `sku` UNIQUE | Inventory sync |
| customer | `email` UNIQUE | Auth lookups |
| order | `display_id` UNIQUE | Customer-facing order # |
| review | `(product_id, status)` | PDP reviews query |
| review | `(customer_id, product_id)` UNIQUE | One review per product per customer |
| wishlist | `customer_id` UNIQUE | One wishlist per customer |
| wishlist_item | `(wishlist_id, product_id, variant_id)` UNIQUE | No duplicates |
| subscription | `(status, next_renewal_at)` | Cron lookup |
| subscription_event | `(subscription_id, created_at DESC)` | Activity feed |
| blog_post (future) | `(slug, status, published_at DESC)` | List & detail queries |
| newsletter_subscriber | `email` UNIQUE | Dedupe |
| newsletter_subscriber | `(status)` | Admin queries |
| product (FTS) | GIN on `to_tsvector('english', title \|\| ' ' \|\| description)` | Postgres FTS |
| product_variant (FTS) | GIN on `to_tsvector('english', sku)` | SKU search |

---

## 10. Data Retention & Privacy

| Data | Retention | Reason |
|---|---|---|
| Orders | 7 years | Indian tax & accounting law |
| Customer accounts | Until deletion request + 2 years inactivity | DPDP Act |
| Newsletter unsubscribers | Tombstone (email + date) | Prevent re-add |
| Application logs | 30 days | Operational |
| Database backups (Neon PITR) | 7 days free, 30 days paid | DR |
| Image backups | Continuous (Supabase replication) | DR |
| Payment data | Not stored — tokenized via Razorpay | PCI scope reduction |

**DPDP Act (India) compliance:**
- `/store/customers/me/export` — full data export as JSON
- `/store/customers/me` DELETE — account & PII deletion (orders retained per tax law, PII redacted)
- Privacy policy published
- Cookie banner if any non-essential cookies used (analytics)
