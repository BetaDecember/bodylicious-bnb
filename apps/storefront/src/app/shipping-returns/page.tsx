import { TableOfContents } from "@/components/shared/table-of-contents"

const shippingTOC = [
  { id: "shipping", label: "Shipping" },
  { id: "standard-shipping", label: "Standard Shipping" },
  { id: "express-shipping", label: "Express Shipping" },
  { id: "coverage", label: "Coverage" },
  { id: "order-tracking", label: "Order Tracking" },
  { id: "returns", label: "Returns" },
  { id: "eligibility", label: "Eligibility" },
  { id: "damaged", label: "Damaged or Defective" },
  { id: "how-to-return", label: "How to Initiate a Return" },
  { id: "refunds", label: "Refund Processing" },
  { id: "exchanges", label: "Exchanges" },
]

export default function ShippingReturnsPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center animate-page-in">
          <p className="text-sm font-medium text-sage tracking-widest uppercase mb-4">
            Policies
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate leading-tight">
            Shipping &
            <br />
            <span className="text-sage">Returns</span>
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
            <aside className="hidden lg:block">
              <TableOfContents items={shippingTOC} />
            </aside>

            <div className="max-w-none">
              <h2 id="shipping" className="font-heading text-2xl text-slate scroll-mt-24">Shipping</h2>

              <h3 id="standard-shipping" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Standard Shipping</h3>
              <p className="text-slate-soft leading-relaxed">
                Delivery in 5–7 business days. Free on orders above ₹999. ₹60 flat rate on orders below ₹999.
              </p>

              <h3 id="express-shipping" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Express Shipping</h3>
              <p className="text-slate-soft leading-relaxed">
                Delivery in 2–3 business days. ₹150 flat rate across India.
              </p>

              <h3 id="coverage" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Coverage</h3>
              <p className="text-slate-soft leading-relaxed">
                We currently ship across all states in India. Remote areas may take an additional 1–2 business days.
              </p>

              <h3 id="order-tracking" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Order Tracking</h3>
              <p className="text-slate-soft leading-relaxed">
                Once your order ships, you&rsquo;ll receive an email with tracking details. You can also check your order status in your account.
              </p>

              <h2 id="returns" className="font-heading text-2xl text-slate mt-12 scroll-mt-24">Returns</h2>

              <h3 id="eligibility" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Eligibility</h3>
              <p className="text-slate-soft leading-relaxed">
                We accept returns within 7 days of delivery for products that are unopened, unused, and in their original packaging.
              </p>

              <h3 id="damaged" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Damaged or Defective Products</h3>
              <p className="text-slate-soft leading-relaxed">
                If your product arrives damaged or defective, please contact us within 48 hours with photos. We&rsquo;ll arrange a free replacement or full refund.
              </p>

              <h3 id="how-to-return" className="font-heading text-lg text-slate mt-8 scroll-mt-24">How to Initiate a Return</h3>
              <p className="text-slate-soft leading-relaxed">
                Email us at <a href="mailto:hello@bodyliciousbnb.in" className="text-sage hover:underline">hello@bodyliciousbnb.in</a> with your order number and reason for return. We&rsquo;ll respond within 24 hours with instructions.
              </p>

              <h3 id="refunds" className="font-heading text-lg text-slate mt-8 scroll-mt-24">Refund Processing</h3>
              <p className="text-slate-soft leading-relaxed">
                Refunds are processed within 5–7 business days of receiving the returned item.
              </p>

              <h2 id="exchanges" className="font-heading text-2xl text-slate mt-12 scroll-mt-24">Exchanges</h2>
              <p className="text-slate-soft leading-relaxed">
                We currently don&rsquo;t offer direct exchanges. If you&rsquo;d like a different product, please initiate a return and place a new order.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}