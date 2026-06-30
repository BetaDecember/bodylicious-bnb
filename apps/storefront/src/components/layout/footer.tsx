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
              <a href="#" className="text-white/30 hover:text-sage-light transition-colors duration-300" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-white/30 hover:text-sage-light transition-colors duration-300" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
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
