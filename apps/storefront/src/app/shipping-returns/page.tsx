export default function ShippingReturnsPage() {
  return (
    <>
        <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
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
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-none">
              <h2 className="font-heading text-2xl text-slate">Shipping</h2>

              <h3 className="font-heading text-lg text-slate mt-8">Standard Shipping</h3>
              <p className="text-slate-soft leading-relaxed">
                Delivery in 5–7 business days. Free on orders above ₹999. ₹60 flat rate on orders below ₹999.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">Express Shipping</h3>
              <p className="text-slate-soft leading-relaxed">
                Delivery in 2–3 business days. ₹150 flat rate across India.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">Coverage</h3>
              <p className="text-slate-soft leading-relaxed">
                We currently ship across all states in India. Remote areas may take an additional 1–2 business days.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">Order Tracking</h3>
              <p className="text-slate-soft leading-relaxed">
                Once your order ships, you'll receive an email with tracking details. You can also check your order status in your account.
              </p>

              <h2 className="font-heading text-2xl text-slate mt-12">Returns</h2>

              <h3 className="font-heading text-lg text-slate mt-8">Eligibility</h3>
              <p className="text-slate-soft leading-relaxed">
                We accept returns within 7 days of delivery for products that are unopened, unused, and in their original packaging. To be eligible for a return, the item must be in the same condition you received it.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">Damaged or Defective Products</h3>
              <p className="text-slate-soft leading-relaxed">
                If your product arrives damaged or defective, please contact us within 48 hours with photos. We'll arrange a free replacement or full refund.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">How to Initiate a Return</h3>
              <p className="text-slate-soft leading-relaxed">
                Email us at <a href="mailto:hello@bodyliciousbnb.in" className="text-sage hover:underline">hello@bodyliciousbnb.in</a> with your order number and reason for return. We'll respond within 24 hours with instructions.
              </p>

              <h3 className="font-heading text-lg text-slate mt-8">Refund Processing</h3>
              <p className="text-slate-soft leading-relaxed">
                Refunds are processed within 5–7 business days of receiving the returned item. The refund will be credited to your original payment method (for pre-paid orders) or as store credit (for COD orders).
              </p>

              <h2 className="font-heading text-2xl text-slate mt-12">Exchanges</h2>
              <p className="text-slate-soft leading-relaxed">
                We currently don't offer direct exchanges. If you'd like a different product, please initiate a return and place a new order.
              </p>
            </div>
          </div>
        </section>
    </>
  )
}
