# App Flow
## Bodylicious BnB

**Version:** 1.0
**Last Updated:** June 2026

---

## 1. Site Map

### 1.1 Storefront (Public + Customer)
```
/
├── / (Home)
├── /shop
│   ├── /shop (all, with filters)
│   ├── /shop?category=[slug] (category filter)
│   ├── /shop?collection=[slug] (collection filter)
│   └── /shop?q=[query] (search results)
├── /products/[handle] (Product Detail)
├── /cart
├── /checkout
│   ├── /checkout (Address step)
│   ├── /checkout/shipping
│   ├── /checkout/payment
│   └── /checkout/confirmation/[orderId]
├── /account
│   ├── /account/login
│   ├── /account/register
│   ├── /account/forgot-password
│   ├── /account/reset-password?token=...
│   ├── /account/verify?token=...
│   ├── /account (dashboard)
│   ├── /account/profile
│   ├── /account/orders
│   ├── /account/orders/[id]
│   ├── /account/addresses
│   ├── /account/wishlist
│   ├── /account/subscriptions
│   ├── /account/subscriptions/[id]
│   └── /account/reviews
├── /journal
│   ├── /journal (index with filters)
│   ├── /journal/category/[slug]
│   └── /journal/[slug]
├── /about
├── /contact
├── /faq
├── /shipping-returns
├── /privacy
├── /terms
├── /404
└── /500
```

### 1.2 Admin (Medusa Admin at `/app`)
```
/app
├── /app/login
├── /app (dashboard)
├── /app/orders
├── /app/orders/[id]
├── /app/products
├── /app/products/[id]
├── /app/categories
├── /app/collections
├── /app/inventory
├── /app/customers
├── /app/customers/[id]
├── /app/discounts
├── /app/discounts/[id]
├── /app/settings
├── /app/settings/users
└── /app/settings/regions
```

---

## 2. Customer Flows

### 2.1 First-Time Visitor → Purchase (Guest)

```
[Entry: Home, Social, Search, Direct]
        │
        ▼
   Home Page
   - Hero (image, tagline, "Shop the Collection" CTA)
   - Featured collections (2–3 cards)
   - Bestsellers (4-product grid)
   - Brand story teaser
   - Ingredients spotlight
   - Journal teasers (3 posts)
   - Newsletter signup
        │
        ▼
   Browse / Shop
   - Category chips
   - Filters (price, scent, ingredients, collection)
   - Sort (Featured, Price ↑↓, Newest)
   - Product grid (3 col desktop, 2 col tablet, 1 col mobile)
        │
        ▼
   Product Detail (PDP)
   - Image gallery (zoom on hover)
   - Title, price, "In Stock" badge
   - Short description
   - Variant selectors (Size, Scent)
   - Quantity stepper
   - One-time vs. Subscription toggle (if applicable)
   - "Add to Cart" (sticky on mobile)
   - Wishlist heart icon
   - Accordions: Ingredients, How to Use, Shipping & Returns
   - Review snippet (avg rating + 3 reviews + "See all")
        │
        ▼
   Cart Drawer (slide-in)
   - Item list (thumb, title, variant, qty, price, remove)
   - Subtotal
   - Free shipping progress bar
   - "View Cart" and "Checkout" buttons
   - "Continue Shopping" link
        │
        ▼
   Checkout Step 1: Address
   - Email (also captures for guest)
   - First name, last name, phone
   - Address 1, Address 2, City, State (dropdown), PIN code
   - "Continue as Guest" (default) | "Sign in for saved addresses"
        │
        ▼
   Checkout Step 2: Shipping
   - Standard (5–7 days) — ₹X
   - Express (2–3 days) — ₹Y
   - Order summary on right
   - "Continue to Payment"
        │
        ▼
   Checkout Step 3: Payment
   - Order summary
   - Discount code field
   - "Place Order" → redirected to Razorpay
        │
        ▼
   Razorpay Gateway
   - UPI / Card / Netbanking / Wallet
   - 3DS / OTP flow
   - Returns to /checkout/confirmation/[orderId]
        │
        ▼
   Order Confirmation
   - Order #, status, summary
   - "View Order" / "Continue Shopping" CTAs
   - Email sent with receipt + tracking info
```

### 2.2 Account Creation Flow

```
[Sign Up CTA from header, PDP, or post-checkout]
        │
        ▼
   Register
   - First name, last name, email, password
   - "Create Account" → sends verification email
        │
        ▼
   Email Verification
   - Click link → /account/verify?token=...
   - Redirect to /account dashboard
        │
        ▼
   Account Dashboard
   - Welcome header
   - Quick stats (orders, subscriptions, wishlist count)
   - Recent orders (last 3)
   - Quick links
```

### 2.3 Login Flow

```
[Click "Login" in header]
        │
        ▼
   Login Page
   - Email, password
   - "Forgot password?" link
   - "Sign in" → redirect to /account
        │
   [If "Forgot password" clicked]
        │
        ▼
   Forgot Password
   - Enter email → sends reset link
        │
        ▼
   Reset Password
   - Click email link → /account/reset-password?token=...
   - Set new password (twice) → redirect to /account
```

### 2.4 Wishlist Flow

```
[Click heart icon on PDP or PLP]
        │
        ├── Logged in: POST /store/wishlist/items → add to DB
        │
        └── Logged out: 
              - Save to localStorage
              - Show toast: "Saved! Sign in to keep it on all devices"
              - On login: merge localStorage items into DB wishlist
        │
        ▼
   /account/wishlist
   - Grid of saved products
   - Per-item: image, title, price, "Add to Cart", "Remove"
   - "Share wishlist" (optional, v2)
```

### 2.5 Review Submission Flow

```
[Open PDP for product user has purchased]
        │
        ├── Show "Write a Review" only if user is logged in
        │     and has a delivered order containing this product
        ▼
   Review Form (modal or page)
   - Rating (1–5 stars, clickable)
   - Title (optional)
   - Body (required, min 20 chars)
   - Optional photo upload (Supabase Storage)
   - "Submit" → status: pending
        │
        ▼
   Confirmation
   - "Thanks! Your review will appear after moderation."
   - Email confirmation sent
        │
        ▼
   Admin Moderation
   - Approve → published on PDP
   - Reject → hidden, optional reason email
   - "Your review is live" email on approval
```

### 2.6 Subscription Flow

```
[PDP with subscription option enabled]
        │
        ├── One-time purchase (default)
        └── Subscribe & Save
              - Frequency: every 30 / 60 / 90 days
              - Discount: ~10–15% off per delivery
              - Shows first delivery date
        │
        ▼
   Add to Cart (subscription)
        │
        ▼
   Subscription created on first order checkout
   - Subscription record + first Order record created
   - Customer receives confirmation email
        │
        ▼
   /account/subscriptions
   - List of active, paused, canceled
   - Per subscription:
     - Items, frequency, next delivery date
     - Payment method on file
     - Shipping address
     - Actions: Pause / Resume / Cancel / Change frequency / Update payment
```

### 2.7 Discount Code Flow

```
[Cart page or Checkout: "Have a code?"]
        │
        ▼
   Enter code
   - Validate via Medusa API
   - Valid → apply discount, recalculate totals
   - Invalid → inline error
     - "Code expired"
     - "Minimum cart value not met"
     - "Code already used"
     - "Code not valid for these products"
        │
        ▼
   Discount line appears in summary
   - "SUMMER15 (−₹120)" with × to remove
```

### 2.8 Newsletter Signup Flow

```
[Footer form / Exit-intent popup / Checkout opt-in]
        │
        ▼
   Enter email
   - Submit → status: pending
   - UI: "Check your email to confirm"
        │
        ▼
   Confirmation Email
   - Click "Confirm subscription" → /newsletter/confirm?token=...
   - Status: confirmed → synced to Resend Audiences
        │
        ▼
   Welcome Email
   - Brand intro, first-order discount code
```

### 2.9 Search Flow

```
[Click search icon in header]
        │
        ▼
   Search bar (autocomplete dropdown, debounced 200ms)
   - Top 5 product matches
   - Top 3 blog post matches
   - Category suggestions
        │
        ▼
   Enter / Search submit → /shop?q=...
   - Search results page
   - Product grid filtered by query
   - Empty state: "No matches. Try..."
```

---

## 3. Admin Flows

### 3.1 Admin Login
```
/app → email + password + optional TOTP 2FA
        │
        ▼
   Admin Dashboard
   - Orders today
   - Revenue this week
   - Low stock alerts
   - Recent signups
   - Pending reviews
   - Active subscriptions
```

### 3.2 Product Management
```
Products → "New Product"
        │
        ▼
   Product Form
   - Title, handle (auto), description (rich text)
   - Subtitle (optional)
   - Status: Draft / Published
   - Thumbnail
   - Images: multi-upload, drag to reorder, set alt text
   - Options: e.g., Size, Scent
   - Variants: auto-generated from options
     - Per variant: SKU, price, inventory, weight, barcode
   - Categories (multi)
   - Collections (multi)
   - Tags (multi)
   - Ingredients list (multi-line)
   - Usage instructions (multi-line)
   - SEO meta: title, description
   - Subscription enabled? + discount %
        │
        ▼
   Save / Publish
```

### 3.3 Order Management
```
Orders → list (filter: status, date, customer)
        │
        ▼
   Order Detail
   - Items, customer, address, payment status
   - Timeline of events
   - Actions:
     - Capture payment
     - Mark as fulfilled (enter tracking #)
     - Refund (full or partial)
     - Cancel
     - Edit (admin only, with reason)
   - Send custom email to customer
   - Trigger: "Order Shipped" email with tracking
```

### 3.4 Discount Management
```
Discounts → "New Discount"
        │
        ▼
   Discount Form
   - Code (auto-generate option)
   - Type: Percentage / Fixed / Free Shipping
   - Value
   - Applies to: All / Specific products / Specific collections
   - Conditions: min cart, customer groups
   - Usage: total limit, per-customer limit
   - Validity: starts_at, ends_at
   - Active toggle
```

### 3.5 Customer Management
```
Customers → list (search by email/name)
        │
        ▼
   Customer Detail
   - Profile (name, email, phone)
   - Addresses (CRUD)
   - Order history
   - Wishlist preview
   - Subscriptions
   - Reviews
   - Notes (admin-only)
   - Customer group (for future B2B)
   - Lifetime value (computed)
```

### 3.6 Blog Post Management (v1: MDX in repo)
- Owner writes MDX file in `apps/storefront/content/journal/`
- Front matter: title, slug, excerpt, cover image, author, category, tags, publishedAt, status
- Commit + push → auto-deploy → live on /journal
- Image uploaded to Supabase Storage, URL referenced in front matter

### 3.7 Reviews Moderation
```
/app → Reviews (custom section)
        │
        ├── Pending tab
        ├── Approved tab
        └── Rejected tab
        │
        ▼
   Review Detail
   - Product, customer (verified purchase badge)
   - Rating, content, images
   - Actions: Approve / Reject (with reason) / Delete
```

### 3.8 Subscription Management
```
/app → Subscriptions (custom section)
        │
        ├── Active
        ├── Paused
        ├── Failed (payment)
        └── Canceled
        │
        ▼
   Subscription Detail
   - Customer, items, frequency
   - Next renewal date
   - Payment method
   - Event log
   - Actions: Manual charge, Pause, Resume, Cancel
```

---

## 4. Error & Edge Case Flows

| Scenario | Behavior |
|---|---|
| Stock out during checkout | Block checkout, suggest "Notify me when back" |
| Payment fails | Show error, allow retry, cart preserved, log attempt |
| Discount code invalid | Inline error, do not block checkout |
| Email already registered (signup) | "Email already in use, sign in?" link |
| Network error during order | Show retry; webhook reconciles state |
| Subscription charge fails | Email customer, retry up to 3x, then pause subscription |
| Image fails to load | Fallback placeholder (oatmeal bg, soap icon) |
| 404 | Custom page with "Take me home" CTA |
| 500 | Friendly error page, Sentry alert to admin |
| Empty cart checkout attempt | Redirect to /cart with message |
| Out-of-stock on wishlist | "Notify me when back" button |
| Search no results | Suggest popular categories, recent products |
| Expired password reset link | Show error, "Request a new link" CTA |
| Email verification expired | "Resend verification" button |
| Subscription cancellation during active order | Confirm dialog, completes current order, then stops |

---

## 5. Notifications & Emails

| Trigger | Email | Recipient | Template |
|---|---|---|---|
| Order placed | Order confirmation | Customer | Receipt, items, address, tracking placeholder |
| Order shipped | Shipping confirmation | Customer | Tracking link, carrier, ETA |
| Order delivered | Delivery confirmation | Customer | "How was it?" + review CTA |
| Order refunded | Refund issued | Customer | Amount, reason |
| Subscription created | Subscription welcome | Customer | First delivery date, manage link |
| Subscription renewed | Renewal receipt | Customer | Charged amount, next date |
| Subscription renewal failed | Payment failed | Customer | Update payment link |
| Subscription paused/resumed | Status change | Customer | Confirmation |
| Subscription canceled | Cancellation confirmation | Customer | Final order, re-subscribe CTA |
| Account created | Welcome + verify email | Customer | Verify link, brand intro |
| Password reset | Reset link | Customer | Expiry 1 hour |
| Review approved | "Your review is live" | Customer | Product link |
| Newsletter signup | Confirm subscription | Customer | Double opt-in link |
| Back in stock (waitlist) | Restock notification | Customer | Direct PDP link |
| New order placed | Order alert | Admin (owner) | Order summary |
| Low stock | Low stock alert | Admin (owner) | Product, current qty |
| New review pending | Moderation alert | Admin (owner) | Review link |
| Subscription payment failed | Manual review needed | Admin (owner) | Customer, amount, retry count |
