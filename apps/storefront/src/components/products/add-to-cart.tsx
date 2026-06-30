"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import type { StoreProduct, StoreProductVariant } from "@/lib/types"

interface AddToCartProps {
  product: StoreProduct
  variants: StoreProductVariant[]
}

export function AddToCart({ product, variants }: AddToCartProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const { addItem } = useCart()

  const variant = variants[selectedVariantIndex]
  const price = variant?.prices?.[0]
  const formattedPrice = price
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: price.currency_code.toUpperCase(),
        maximumFractionDigits: 0,
      }).format(price.amount / 100)
    : null

  const hasMultipleVariants = variants.length > 1

  const handleAddToCart = () => {
    if (variant) {
      addItem(product, variant, quantity)
      setJustAdded(true)
      toast.success("Added to bag", {
        description: `${product.title}${hasMultipleVariants ? ` (${variant.title})` : ""} × ${quantity}`,
      })
      setTimeout(() => setJustAdded(false), 2000)
    }
  }

  return (
    <div className="space-y-5">
      {hasMultipleVariants && (
        <div>
          <label className="block text-sm font-medium text-slate mb-2">
            Select option
          </label>
          <div className="flex flex-wrap gap-2">
            {variants.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariantIndex(i)}
                className={cn(
                  "px-4 py-2.5 rounded-full border text-sm font-medium transition-all duration-200",
                  i === selectedVariantIndex
                    ? "border-sage bg-sage/10 text-sage"
                    : "border-stone text-slate-soft hover:border-slate-muted hover:text-slate"
                )}
              >
                {v.title}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate mb-2">
          Quantity
        </label>
        <div className="inline-flex items-center border border-stone rounded-full">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center text-slate-soft hover:text-slate transition-colors"
            aria-label="Decrease quantity"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
          </button>
          <span className="w-12 text-center text-sm font-medium text-slate">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="w-10 h-10 flex items-center justify-center text-slate-soft hover:text-slate transition-colors"
            aria-label="Increase quantity"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-2">
        {formattedPrice && (
          <span className="font-heading text-2xl text-slate">
            {formattedPrice}
          </span>
        )}
        <button
          type="button"
          onClick={handleAddToCart}
          className={cn(
            "flex-1 h-12 rounded-full font-medium transition-all duration-300 active:scale-[0.98]",
            justAdded
              ? "bg-sage-dark text-white"
              : "bg-sage hover:bg-sage-dark text-white hover:shadow-lg hover:shadow-sage/20"
          )}
        >
          {justAdded ? (
            <span className="inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Added!
            </span>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>
    </div>
  )
}
