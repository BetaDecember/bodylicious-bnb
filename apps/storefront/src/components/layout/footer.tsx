import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-stone border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-heading text-lg font-semibold text-slate">
              Bodylicious
              <span className="text-sage"> BnB</span>
            </Link>
            <p className="mt-3 text-sm text-slate-soft max-w-sm leading-relaxed">
              Handcrafted, paraben-free, and eco-friendly bath & body products.
              Foraged, milled, and mountain-poured in the hills of Sikkim.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-slate mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/shop" className="text-sm text-slate-soft hover:text-slate transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=bar-soaps" className="text-sm text-slate-soft hover:text-slate transition-colors">Bar Soaps</Link></li>
              <li><Link href="/shop?category=body-butters" className="text-sm text-slate-soft hover:text-slate transition-colors">Body Butters</Link></li>
              <li><Link href="/shop?category=hair-care" className="text-sm text-slate-soft hover:text-slate transition-colors">Hair Care</Link></li>
              <li><Link href="/shop?category=gift-sets" className="text-sm text-slate-soft hover:text-slate transition-colors">Gift Sets</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-slate mb-4">Help</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-slate-soft hover:text-slate transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-slate-soft hover:text-slate transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-sm text-slate-soft hover:text-slate transition-colors">FAQ</Link></li>
              <li><Link href="/shipping-returns" className="text-sm text-slate-soft hover:text-slate transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/privacy" className="text-sm text-slate-soft hover:text-slate transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-muted">
          <p>&copy; {new Date().getFullYear()} Bodylicious BnB. All rights reserved.</p>
          <p>Foraged, milled, and mountain-poured. &mdash; Sikkim, India</p>
        </div>
      </div>
    </footer>
  )
}
