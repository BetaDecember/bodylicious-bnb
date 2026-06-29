import Link from "next/link"
import type { StoreProduct } from "@/lib/types"
import { cn } from "@/lib/utils"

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
      className="group flex flex-col bg-white rounded-xl overflow-hidden border border-stone transition-all hover:shadow-md hover:border-sage/30"
    >
      <div className="aspect-[4/5] bg-stone flex items-center justify-center overflow-hidden">
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="text-slate-muted text-sm text-center p-4">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-sage-light/50 flex items-center justify-center">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-sage">
                <path d="M16 10a4 4 0 0 1-8 0"/>
                <path d="M3.103 6.034h17.794"/>
                <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>
              </svg>
            </div>
            <span>Image coming soon</span>
          </div>
        )}
      </div>

      <div className="flex-1 p-4 flex flex-col gap-1.5">
        {category && (
          <span className="text-xs text-sage font-medium uppercase tracking-wider">
            {category.name}
          </span>
        )}
        <h3 className="font-heading text-base text-slate group-hover:text-sage transition-colors leading-snug">
          {product.title}
        </h3>
        {formattedPrice && (
          <p className={cn(
            "text-sm font-medium",
            product.variants.length > 1 ? "text-slate-soft" : "text-slate"
          )}>
            {product.variants.length > 1
              ? `From ${formattedPrice}`
              : formattedPrice}
          </p>
        )}
      </div>
    </Link>
  )
}
