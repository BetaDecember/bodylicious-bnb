import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sage tracking-widest uppercase mb-4">
            Handcrafted Bath & Body
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-slate leading-tight">
            Foraged, milled, and
            <br />
            <span className="text-sage">mountain-poured.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-soft leading-relaxed max-w-lg">
            Small-batch bath and body care from the hills of Sikkim.
            Paraben-free, eco-friendly, made with intent.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
            >
              Shop the Collection
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium border border-slate text-slate hover:bg-stone transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative grain overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" />
    </section>
  )
}
