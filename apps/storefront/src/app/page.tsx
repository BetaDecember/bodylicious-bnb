import { Hero } from "@/components/home/hero"

export default function Home() {
  return (
    <>
      <Hero />

      {/* Featured Collections */}
      <section className="border-t border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-slate">Our Collections</h2>
            <p className="mt-4 text-slate-soft max-w-md mx-auto">
              Every product is thoughtfully crafted with natural ingredients, in small batches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <a
                key={collection.name}
                href={collection.href}
                className="group relative aspect-[4/5] bg-stone rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-xl text-white">{collection.name}</h3>
                  <p className="mt-1 text-sm text-white/80">{collection.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-stone/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-slate">From the Hills of Sikkim</h2>
            <p className="mt-6 text-slate-soft leading-relaxed">
              Every bar, every butter, every bottle carries the spirit of our mountain home.
              We forage what we can, mill what we need, and pour every batch by hand.
              No shortcuts, no synthetics &mdash; just honest care for your skin and the earth.
            </p>
            <a
              href="/about"
              className="inline-block mt-8 text-sm font-medium text-sage hover:text-sage-dark transition-colors"
            >
              Read our story &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-heading text-2xl md:text-3xl text-slate">Notes from the Workshop</h2>
          <p className="mt-3 text-slate-soft max-w-sm mx-auto">
            Get 10% off your first order. New products, ingredient deep-dives, and workshop stories.
          </p>
          <form className="mt-6 max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-2.5 rounded-md border border-input bg-white text-sm text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-sage hover:bg-sage-dark text-white text-sm font-medium transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

const collections = [
  { name: "Bar Soaps", description: "Gentle, nourishing, and naturally scented", href: "/shop?category=bar-soaps" },
  { name: "Body Butters", description: "Deep moisture from shea and cocoa", href: "/shop?category=body-butters" },
  { name: "Gift Sets", description: "Curated collections in reusable packaging", href: "/shop?category=gift-sets" },
]
