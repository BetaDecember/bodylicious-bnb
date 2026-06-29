"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface Variant {
  id: string
  title: string
  prices: { amount: number; currency_code: string }[]
}

interface AddToCartProps {
  variants: Variant[]
}

export function AddToCart({ variants }: AddToCartProps) {
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const variant = variants[selectedVariant]
  const price = variant?.prices[0]
  const formattedPrice = price
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: price.currency_code.toUpperCase(),
        maximumFractionDigits: 0,
      }).format(price.amount / 100)
    : null

  const hasMultipleVariants = variants.length > 1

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
                onClick={() => setSelectedVariant(i)}
                className={cn(
                  "px-4 py-2.5 rounded-lg border text-sm font-medium transition-all",
                  i === selectedVariant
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
        <div className="inline-flex items-center border border-stone rounded-lg">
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
          className="flex-1 h-12 rounded-lg bg-sage hover:bg-sage-dark text-white font-medium transition-colors disabled:opacity-50"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
