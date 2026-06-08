# UI/UX Design Brief
## Bodylicious BnB

**Version:** 1.0
**Last Updated:** June 2026

---

## 1. Brand Identity Recap

- **Brand:** Bodylicious BnB (Bodylicious Bath And Body)
- **Tagline:** *"Foraged, milled, and mountain-poured."*
- **Personality:** Earthy but clean. Warm but breathable. Feels like walking into a quiet, fragrant, wood-paneled workshop in the hills.
- **Core values:** Handcrafted, Thoughtful, Homegrown, Paraben Free, Eco-Friendly

The visual language translates the workshop / mountain / handmade ethos into a digital experience. We avoid generic wellness-app aesthetics and lean into material honesty — paper, stone, raw soap base.

### Design Principles
1. **Earthy but clean** — natural palette, generous whitespace
2. **Warm but breathable** — terracotta accents warm, sage greens cool, never overwhelming
3. **Material honesty** — matte finishes, subtle grain, soft edges
4. **Photography-led** — product photos are heroes; UI recedes
5. **Typography carries the story** — serif for emotion, sans for utility

---

## 2. Color Palette

### 2.1 Base / Backgrounds — "Oatmeal & Mist"

| Token | Hex | Usage |
|---|---|---|
| `bg-oatmeal` | `#FAF8F5` | Main app background (warm off-white) |
| `bg-stone` | `#EBE9E4` | Section dividers, card backgrounds, hover states |

> Mimics raw soap base, unbleached cotton, and mountain fog. Reduces eye strain, feels instantly premium and organic.

### 2.2 Primary Accent — "Sikkim Sage"

| Token | Hex | Usage |
|---|---|---|
| `accent-sage` | `#9CB89A` | Primary CTA buttons, active icons, progress bars, focus rings |
| `accent-sage-dark` | `#7FA37D` | CTA hover state, pressed state |
| `accent-sage-light` | `#C5D6C3` | Selected chips, subtle highlights |

> Ties back to the eco-friendly, homegrown roots without being a loud generic green.

### 2.3 Secondary / Warm Accent — "Terracotta Clay"

| Token | Hex | Usage |
|---|---|---|
| `accent-clay` | `#B65C4F` | Sale badges, notification dots, warm hover states, error accents |
| `accent-clay-soft` | `#D9A39A` | Decorative elements, illustrations |

> Inject warmth and contrast against the green. Sparingly used.

### 2.4 Typography / Text — "Wet Slate"

| Token | Hex | Usage |
|---|---|---|
| `text-slate` | `#2C302E` | Primary text (deep charcoal, never pure black) |
| `text-slate-soft` | `#5C605D` | Secondary text, captions |
| `text-slate-muted` | `#8A8E8B` | Placeholders, disabled text |

> Pure black is too harsh. Deep, cool-toned grey feels like wet mountain stone.

### 2.5 Functional

| Token | Hex | Usage |
|---|---|---|
| `success` | `#5C8A5C` | Success messages, "In Stock" |
| `warning` | `#C49A3D` | "Low Stock" badges |
| `error` | `#B65C4F` | Errors (uses clay for warmth) |
| `info` | `#6B8AA0` | Info banners |

> **Accessibility:** All text/background pairs meet WCAG AA contrast (≥ 4.5:1 for body text, ≥ 3:1 for large text).

---

## 3. Typography

### 3.1 Type Families
- **Display / Headlines:** Serif — evokes craft, heritage, journal
  - Primary: **Fraunces** (Google Fonts, free, OFL)
  - Fallback: `Georgia, "Times New Roman", serif`
- **Body / UI:** Sans — clean, modern, legible
  - Primary: **Inter** (Google Fonts, free, OFL)
  - Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`

### 3.2 Type Scale (modular, ratio 1.25)

| Token | Size | Line Height | Use |
|---|---|---|---|
| `text-xs` | 12px | 16px | Captions, badges, legal |
| `text-sm` | 14px | 20px | Secondary text, table cells |
| `text-base` | 16px | 24px | Body |
| `text-lg` | 18px | 28px | Large body, subheads |
| `text-xl` | 20px | 28px | Card titles |
| `text-2xl` | 24px | 32px | Section headings |
| `text-3xl` | 30px | 36px | Page titles |
| `text-4xl` | 36px | 40px | Hero subhead |
| `text-5xl` | 48px | 48px | Hero headline (mobile) |
| `text-6xl` | 60px | 60px | Hero headline (desktop) |

### 3.3 Weights
- **Fraunces:** 400 (body emphasis in serif), 500 (subheads), 600 (headlines)
- **Inter:** 400 (body), 500 (UI emphasis, buttons), 600 (labels, nav)

### 3.4 Line Length
- Body text max 70 characters per line for readability

---

## 4. Logo & Iconography

### 4.1 Logo Direction
- Wordmark or combination mark featuring "Bodylicious BnB"
- Use the Sikkim Sage green
- Should be simple enough for favicon, embroidery, and packaging
- Variations required:
  - Full color (on oatmeal background)
  - Monochrome slate (on light)
  - Monochrome white (on dark / image overlay)
  - Favicon (simplified, recognizable at 16×16)

### 4.2 Iconography
- **Style:** Outline, 1.5px stroke, rounded line caps
- **Library:** Lucide Icons (free, MIT)
- **Tone:** Match brand softness — no sharp aggressive icons
- **Sizes:** 16px (inline), 20px (UI), 24px (feature), 32px+ (illustrative)

---

## 5. Texture & UI Treatment

### 5.1 Surfaces
- **Matte, never glossy.** No glass morphism, no neon glows.
- Cards and buttons use flat fills with very soft, diffused shadows:
  - `box-shadow: 0 2px 8px rgba(44, 48, 46, 0.06);`
  - `box-shadow: 0 4px 16px rgba(44, 48, 46, 0.08);` (hover lift)
- Avoid: shiny gradients, neon, heavy drop shadows, glass blur.

### 5.2 Subtle Grain
- Apply a very faint SVG noise texture to large backgrounds (hero, footer) at 3–5% opacity
- Mimics recycled kraft paper or mountain stone
- Implementation: inline SVG `<feTurbulence>` filter, or pre-baked 200×200px PNG tile
- Applied via CSS `background-image: url('grain.svg');` with low opacity

### 5.3 Corners

| Token | Radius | Use |
|---|---|---|
| `rounded-sm` | 4px | Tags, small chips, badges |
| `rounded-md` | 6px | Buttons, inputs, small cards |
| `rounded-lg` | 8px | Cards, image containers |
| `rounded-xl` | 12px | Modals, featured cards, image hero |
| `rounded-full` | 9999px | Avatars, circular badges, pills |

### 5.4 Spacing Scale
- Base: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128
- Generous negative space — let images breathe
- Section padding: 64px top/bottom desktop, 48px mobile
- Component padding: 16–24px

---

## 6. Photography Style

### 6.1 Subject
- Real products in real settings — workshop, beakers, ribbons, wicker baskets, kraft boxes
- Honest, not over-styled; slight imperfection is welcome
- Always include a sense of origin (tools, hands, raw materials)

### 6.2 Lighting
- Soft, natural, warm — golden hour / morning window light preferred
- No harsh studio strobes
- Shadows should be gentle and long

### 6.3 Backgrounds
- Linen, raw wood, kraft paper, stone, marble
- Avoid pure white; favors oatmeal tones

### 6.4 Aspect Ratios

| Context | Ratio | Notes |
|---|---|---|
| PDP gallery | 4:5 | Vertical, zoom-friendly |
| PLP cards | 3:4 | Vertical, grid-friendly |
| Editorial / blog hero | 16:9 | Wide cinematic |
| Blog inline | 3:2 | Classic photo |
| Instagram square | 1:1 | Social |
| Story / Reel | 9:16 | Vertical social |

### 6.5 Image Treatment Rules
- Always sit on oatmeal background for catalog consistency
- Wide margins around subject (minimum 10% padding)
- Warm browns of baskets act as natural neutral in composition
- No heavy filters; favor true-to-color rendering
- Slight desaturation (–5 to –10%) in editing for cohesion

---

## 7. Component Library

Built on shadcn/ui (Radix primitives + Tailwind), customized to brand.

### 7.1 Core Components

| Component | Notes |
|---|---|
| Button | Variants: primary (sage), secondary (outline slate), ghost, link, danger (clay). Sizes: sm, md, lg. |
| Input | States: default, focus, error, disabled. Includes label, helper text, error message. |
| Textarea | Auto-grow optional. |
| Select | Native + custom (Radix). |
| Checkbox, Radio, Switch | Sage accent. |
| Card | Variants: product, blog, info, stat. |
| Badge | Variants: sale (clay), new (sage), low-stock (warning), sold-out (slate). |
| Avatar | Round. |
| Modal / Dialog | Centered, backdrop blur (subtle), max-width 480px. |
| Drawer | Slide from right (cart, mobile menu). |
| Toast | Bottom-right on desktop, top on mobile. |
| Tabs | Underline style. |
| Accordion | Used for FAQ, ingredients, shipping. |
| Carousel | Hero, gallery, related products, testimonials. |
| Breadcrumbs | Slash-separated, muted. |
| Pagination | Numeric with prev/next. |
| Skeleton | Oatmeal shimmer, no motion on reduced-motion. |
| Empty state | Illustration + message + CTA. |
| Form layouts | Multi-step checkout, single-column account forms. |

### 7.2 Custom Components

| Component | Notes |
|---|---|
| ProductCard | Image (3:4), quick-add heart, title, price, hover state with second image |
| ProductGallery | Main image + thumbnails, zoom on hover, swipe on mobile |
| IngredientList | Icon + name + brief note, accordion for full details |
| ReviewStars | Star rating with optional count breakdown |
| ReviewCard | Stars, title, body, author, date, verified purchase badge |
| SubscriptionSelector | Toggle: one-time vs. recurring, frequency picker, savings badge |
| AddressForm | India-specific: state dropdown, PIN code (6 digits), phone (10 digits), validation |
| BlogPostCard | Cover image, category, title, excerpt, read time |
| NewsletterSignup | Inline form with success state, double opt-in message |
| QuantityStepper | − / + buttons, disabled at limits |
| OrderSummary | Line items, subtotal, shipping, discount, tax, total |
| EmptyCart | Illustration, "Your cart is empty", "Continue shopping" CTA |

---

## 8. Page Wireframes (Descriptive)

### 8.1 Home Page

**Above the fold**
- Header: logo (left), nav (Shop / Journal / About / Contact), search icon, account icon, cart icon with count
- Hero: full-width product photo or atmospheric workshop image, headline *"Foraged, milled, and mountain-poured."*, subhead ("Handcrafted bath & body care from the hills of Sikkim"), primary CTA "Shop the Collection" (sage), secondary CTA "Our Story" (ghost)

**Below the fold**
1. **Featured Collections Strip** — 2–3 large cards (e.g., "Bar Soaps", "Body Butters", "Gift Sets") with image, title, "Shop now →"
2. **Bestsellers** — Section title, 4-product grid, "View all →"
3. **Brand Story** — 50/50 split: image (founder at work) + text (3–4 sentences + "Read our story" link)
4. **Ingredients Spotlight** — Title "What we leave out", 4 cards: No Parabens, No Sulfates, No Synthetic Fragrance, No Silicones — each with icon and one-line description
5. **Journal Teasers** — Title "Notes from the workshop", 3 blog post cards, "Read the journal →"
6. **Newsletter** — Inline section: "Get 10% off your first order" + email input + submit
7. **Footer** — Brand mark, contact, social links, shop links, help links, payment icons, copyright

### 8.2 Shop / Collection Page

- **Header** (sticky): logo, search, account, cart
- **Page title**: "All Products" or category name
- **Toolbar**: result count (left), sort dropdown (right)
- **Filter sidebar** (desktop, 240px; mobile: opens as drawer)
  - Category (checkbox list)
  - Price range (min/max or preset chips)
  - Scent (e.g., Lavender, Citrus, Unscented)
  - Key ingredients (e.g., Shea, Goat Milk, Himalayan Salt)
  - Collection (e.g., Bestsellers, New, Limited)
  - "Clear all" link
- **Product grid**: 3 columns desktop, 2 tablet, 1 mobile
- **Pagination** or "Load more" button

### 8.3 Product Detail Page

- **Gallery (left, 60% desktop)**
  - Main image (zoom on hover)
  - Thumbnail strip (vertical on desktop, horizontal on mobile)
- **Info column (right, 40% desktop)**
  - Breadcrumbs (Home / Shop / Category / Product)
  - Title (Fraunces, large)
  - Price, "In Stock" / "Low Stock" / "Out of Stock" badge
  - Short description (2–3 lines)
  - Variant selectors: Size (radio buttons or chips), Scent (chips)
  - Quantity stepper
  - Subscription toggle (if enabled): "One-time" vs. "Subscribe & Save 10%"
  - Frequency selector (visible when subscription selected)
  - "Add to Cart" — full-width sage button, sticky on mobile
  - Wishlist heart icon (outline / filled)
  - Trust microcopy: "Free shipping over ₹999" / "Ships in 2–3 days"
- **Below**
  - Long description section
  - Ingredients accordion (full INCI list, key callouts)
  - How to Use accordion
  - Shipping & Returns accordion
  - Reviews section: average rating, rating breakdown, sort, list, pagination, "Write a review" CTA (if eligible)
  - Related products: 4-product carousel

### 8.4 Cart Drawer (slide from right)

- Header: "Your Cart" + close button
- Item list: thumbnail, title, variant, qty stepper, price, × remove
- Subtotal, free-shipping progress bar
- "View Cart" (outline) and "Checkout" (sage) buttons
- "Continue shopping" link

### 8.5 Cart Page (`/cart`)

- Two-column on desktop (items left, summary right), stacked on mobile
- Item table (responsive cards on mobile)
- Discount code field
- Subtotal, shipping estimate, total
- "Proceed to Checkout" CTA
- Empty state if no items

### 8.6 Checkout

- **Step indicator** (top): 1 Address • 2 Shipping • 3 Payment
- **Left column (60%)**: active step form
- **Right column (40%)**: order summary card, sticky on desktop
  - Items (thumb, title, qty, price)
  - Subtotal, shipping, discount, total
- **Trust bar** below: secure payment icon, easy returns, customer support

### 8.7 Order Confirmation

- Big checkmark icon (sage)
- "Thank you for your order!"
- Order #, date, email
- Order summary
- Estimated delivery
- "View Order" (account users) / "Create Account" (guests, optional)
- "Continue Shopping" CTA
- "What happens next?" 3-step explainer: Confirmation email → Packing → Shipping with tracking

### 8.8 Account Dashboard (`/account`)

- Welcome header (e.g., "Welcome back, Asha")
- Quick stat cards: Total orders / Active subscriptions / Wishlist count
- Recent orders (last 3) with status badges and "View all"
- Quick action tiles: View Wishlist / Manage Subscriptions / Edit Profile / View Addresses
- Logout button

### 8.9 Order Detail (Customer)

- Order #, date, status timeline
- Item list with thumbnails, "Reorder" and "Write a Review" actions
- Shipping address, billing address
- Payment summary
- Tracking link (if shipped)
- "Need help?" → contact link

### 8.10 Wishlist (`/account/wishlist`)

- Page title, count
- Grid of saved products (same card as PLP)
- Per-item: "Add to Cart" and "Remove"
- "Share wishlist" (v2)

### 8.11 Subscriptions (`/account/subscriptions`)

- Page title
- Tabs: Active / Paused / Canceled
- Card per subscription: product image, title, frequency, next delivery, total, manage button
- Manage modal/page: change frequency, update address, update payment, pause, cancel

### 8.12 Journal Index (`/journal`)

- Hero image + intro paragraph
- Category filter chips
- Featured post (large card, 1)
- Grid of recent posts (3-column desktop)
- Pagination

### 8.13 Journal Post (`/journal/[slug]`)

- Cover image (full-width)
- Title, author, date, read time, category
- Body (rich MDX, well-styled typography)
- Author bio block
- Related posts (3 cards)
- "Subscribe to the journal" inline form

### 8.14 About (`/about`)

- Hero: brand statement, founder photo
- Story section: long-form text with inline images
- Values grid: 4 cards (Handcrafted, Thoughtful, Homegrown, Eco-Friendly) with icon and short description
- Workshop gallery: 4–6 image grid
- "Meet the founder" section
- CTA: "Shop the Collection"

### 8.15 Contact (`/contact`)

- Two-column: form (left) + contact info (right)
- Form: name, email, subject, message, submit
- Right: WhatsApp button, email link, address, hours, social links

### 8.16 FAQ (`/faq`)

- Page title, intro
- Accordion of categorized questions
- "Still have questions?" → contact CTA

### 8.17 Policy Pages (`/shipping-returns`, `/privacy`, `/terms`)

- Clean long-form typography
- Table of contents (right rail on desktop)
- Last updated date

### 8.18 404

- Hand-drawn illustration of soap bar on a mountain
- "Page not found"
- "This trail doesn't lead anywhere. Let's get you home."
- "Back to home" CTA

### 8.19 Admin (Medusa)

- Out of the box Medusa admin design for v1
- Customized branding in Phase 8+ if time permits

---

## 9. Responsive Design

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile (sm) | < 640px | Single column, hamburger menu, drawer cart, sticky bottom CTA on PDP |
| Tablet (md) | 640–1024px | 2-col product grid, collapsible filter drawer |
| Desktop (lg) | 1024–1280px | 3-col product grid, side filters |
| Wide (xl) | > 1280px | 3–4 col product grid, max content width 1280px |

### Mobile-First Approach
- All components designed mobile-first
- Touch targets ≥ 44px
- Sticky bottom CTA bar on PDP (Add to Cart always visible)
- Bottom sheet for filters on mobile
- Drawer for cart and account menus

---

## 10. Accessibility (WCAG 2.1 AA)

- Semantic HTML5 (`<header>`, `<main>`, `<nav>`, `<article>`, `<aside>`, `<footer>`)
- ARIA labels on icons and interactive elements
- Keyboard navigation: Tab, Enter, Esc, arrow keys
- Focus indicators visible (sage outline, 2px solid)
- Color contrast ≥ 4.5:1 body, ≥ 3:1 large text
- Form labels properly associated
- Error messages announced to screen readers (`aria-live="polite"`)
- Skip to content link
- Image alt text (required for all product images)
- `prefers-reduced-motion` respected — animations replaced with instant state changes
- Tested with browser zoom at 200%
- Tested with VoiceOver and NVDA

---

## 11. Motion & Animation

### 11.1 Tone
- Subtle, never distracting
- Materials-based: feels like the product settling, not digital effects

### 11.2 Timing
- **Micro** (hover, focus): 150ms
- **UI** (modal, drawer, accordion): 250ms
- **Page** (transitions, hero): 400ms
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (smooth out)

### 11.3 Examples
- **Button hover:** subtle bg color shift, no scale
- **Card hover:** image zoom 1.05x, soft shadow lift
- **Cart drawer:** slide from right
- **Page load:** fade in with 20px upward translate
- **Skeleton:** gentle pulse
- **Form errors:** shake 4px horizontal, 200ms

### 11.4 Reduced Motion
All animations replaced with instant state changes when `prefers-reduced-motion: reduce`.

---

## 12. Iconography Notes

Lucide icons to use consistently:

| Concept | Icon |
|---|---|
| Cart | `shopping-bag` |
| Account | `user` |
| Search | `search` |
| Wishlist (active) | `heart` (filled) |
| Wishlist (inactive) | `heart` (outline) |
| Shipping | `truck` |
| Returns | `rotate-ccw` |
| Eco | `leaf` |
| Paraben free | `ban` / `x-circle` (with custom label) |
| Close | `x` |
| Menu | `menu` |
| Chevron down | `chevron-down` |
| Star (rating) | `star` (filled) |
| Verified | `badge-check` |
| Plus / Minus | `plus`, `minus` |
| Filter | `sliders-horizontal` |
| Sort | `arrow-up-down` |

---

## 13. Sample Component Specs

### 13.1 Primary Button

```
Background:    accent-sage (#9CB89A)
Text:          white (#FFFFFF)
Font:          Inter, 500, 14px
Padding:       12px 24px
Border-radius: 6px
Hover:         accent-sage-dark (#7FA37D), shadow lift
Active:        accent-sage-dark, scale(0.98)
Focus:         2px solid accent-sage, 2px offset
Disabled:      bg-stone, text-slate-muted, cursor not-allowed
```

### 13.2 Product Card

```
Container:     bg-oatmeal, rounded-lg (8px), 1px solid bg-stone
Image:         3:4 aspect, rounded-t-lg, hover zoom 1.05x
Body:          16px padding
Category:      text-xs, text-slate-soft, uppercase, letter-spacing 0.05em
Title:         Inter 500 16px, text-slate
Price:         Inter 600 16px, text-slate
Wishlist btn:  absolute top-2 right-2, 32px circle, bg-oatmeal, heart icon
Hover:         shadow lift, show secondary image if available
Quick-add:     appears on hover (desktop), always visible on mobile
```

### 13.3 Input Field

```
Border:        1px solid bg-stone
Background:    white
Padding:       10px 14px
Border-radius: 6px
Font:          Inter 400 14px
Placeholder:   text-slate-muted
Focus:         border accent-sage, 2px ring accent-sage-light
Error:         border accent-clay, helper text accent-clay
Label:         Inter 500 14px, text-slate, 6px gap to input
Helper:        Inter 400 12px, text-slate-soft
```
