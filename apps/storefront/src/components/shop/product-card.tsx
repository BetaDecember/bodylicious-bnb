import Link from "next/link"
import Image from "next/image"
import type { StoreProduct } from "@/lib/types"
import { cn } from "@/lib/utils"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

interface ProductCardProps {
  product: StoreProduct
}

export function ProductCard({ product }: ProductCardProps) {
  const price = product.variants[0]?.prices[0]
  const formattedPrice = price
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: price.currency_code.toUpperCase(),
        maximumFractionDigits: 0,
      }).format(price.amount / 100)
    : null

  const category = product.categories[0]

  return (
    <Link
      href={`/products/${product.handle}`}
      className="group flex flex-col"
    >
      {/* Double-bezel outer shell */}
      <div className="rounded-[1.5rem] p-[3px] bg-white/60 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04] transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-sage/10 group-hover:ring-sage/20 group-hover:-translate-y-1.5">
        {/* Inner core */}
        <div className="rounded-[calc(1.5rem-3px)] overflow-hidden bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(0,0,0,0.02)]">
          {/* Image */}
          <div className="relative aspect-[4/5] bg-stone/30 overflow-hidden">
            {product.thumbnail ? (
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="text-slate-muted text-sm text-center p-4 h-full flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-sage-light/30 flex items-center justify-center">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-sage">
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                    <path d="M3.103 6.034h17.794"/>
                    <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>
                  </svg>
                </div>
                <span className="mt-3 block">Image coming soon</span>
              </div>
            )}

            {/* Hover overlay — backdrop blur */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate/50 via-slate/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/95 backdrop-blur-md text-slate text-sm font-medium rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                View Product
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" weight="bold" />
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 flex flex-col gap-2">
            {category && (
              <span className="text-[11px] text-sage font-semibold uppercase tracking-wider">
                {category.name}
              </span>
            )}
            <h3 className="font-heading text-base md:text-lg text-slate group-hover:text-sage transition-colors duration-300 leading-snug">
              {product.title}
            </h3>
            {formattedPrice && (
              <p
                className={cn(
                  "text-sm font-medium mt-auto pt-1",
                  product.variants.length > 1 ? "text-slate-soft" : "text-slate"
                )}
              >
                {product.variants.length > 1
                  ? `From ${formattedPrice}`
                  : formattedPrice}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
