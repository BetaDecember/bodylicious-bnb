import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { MapPin } from "@phosphor-icons/react/dist/ssr"
import { FooterNewsletter } from "@/components/layout/footer-newsletter"

export function Footer() {
  return (
    <footer className="bg-slate text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-heading text-xl font-semibold text-white">
              Bodylicious
              <span className="text-sage-light"> BnB</span>
            </Link>
            <p className="mt-4 text-sm text-white/50 max-w-sm leading-relaxed">
              Handcrafted, paraben-free, and eco-friendly bath & body products.
              Foraged, milled, and mountain-poured in the hills of Sikkim.
            </p>

            {/* Made in Sikkim badge */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 ring-1 ring-white/10">
              <MapPin className="w-3.5 h-3.5 text-sage-light" weight="fill" />
              <span className="text-xs font-medium text-white/60">Made in Sikkim, India</span>
            </div>

            {/* Social icons */}
            <div className="mt-6 flex gap-4">
              <span className="text-xs text-white/30">@bodyliciousbnb</span>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-semibold text-white mb-5">Stay in the loop</h4>
            <p className="text-sm text-white/50 mb-4 max-w-xs">
              New products, ingredient deep-dives, and 10% off your first order.
            </p>
            <FooterNewsletter />
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white mb-5">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/shop" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">All Products</Link></li>
              <li><Link href="/shop?category=bar-soaps" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Bar Soaps</Link></li>
              <li><Link href="/shop?category=body-butters" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Body Butters</Link></li>
              <li><Link href="/shop?category=hair-care" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Hair Care</Link></li>
              <li><Link href="/shop?category=gift-sets" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Gift Sets</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white mb-5">Help</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Contact</Link></li>
              <li><Link href="/faq" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">FAQ</Link></li>
              <li><Link href="/shipping-returns" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Shipping & Returns</Link></li>
              <li><Link href="/privacy" className="text-sm text-white/50 hover:text-sage-light transition-colors duration-300">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        {/* Bottom row — payment icons + copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Payment methods */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/30">We accept</span>
            <div className="flex items-center gap-2">
              {/* Cash icon */}
              <div className="px-2.5 py-1 rounded-md bg-white/5 ring-1 ring-white/10 text-[10px] font-medium text-white/50">
                Cash
              </div>
              {/* Pay on Delivery icon */}
              <div className="px-2.5 py-1 rounded-md bg-white/5 ring-1 ring-white/10 text-[10px] font-medium text-white/50">
                Pay on Delivery
              </div>
            </div>
          </div>

          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Bodylicious BnB. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
