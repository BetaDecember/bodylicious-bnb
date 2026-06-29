"use client"

import type { ShippingMethod } from "@/lib/types"
import { SHIPPING_METHODS } from "@/lib/orders"
import { cn } from "@/lib/utils"

interface ShippingMethodPickerProps {
  selected: ShippingMethod
  onSelect: (method: ShippingMethod) => void
  subtotal: number
}

export function ShippingMethodPicker({ selected, onSelect, subtotal }: ShippingMethodPickerProps) {
  const freeShipping = subtotal >= 999
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  })

  return (
    <div className="space-y-3">
      {SHIPPING_METHODS.map((method) => {
        const isFree = freeShipping && method.id === "standard"
        const displayPrice = isFree ? 0 : method.price

        return (
          <label
            key={method.id}
            className={cn(
              "flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all",
              selected.id === method.id
                ? "border-sage bg-sage/5"
                : "border-stone hover:border-slate-muted"
            )}
          >
            <input
              type="radio"
              name="shipping"
              value={method.id}
              checked={selected.id === method.id}
              onChange={() => onSelect({ ...method, price: displayPrice })}
              className="sr-only"
            />
            <div
              className={cn(
                "w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                selected.id === method.id ? "border-sage" : "border-stone"
              )}
            >
              {selected.id === method.id && (
                <div className="w-2 h-2 rounded-full bg-sage" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate">{method.name}</span>
                <span className="text-sm font-medium text-slate">
                  {isFree ? (
                    <span className="text-sage">Free</span>
                  ) : (
                    formatter.format(displayPrice)
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-muted mt-0.5">{method.estimatedDays}</p>
            </div>
          </label>
        )
      })}
      {freeShipping && (
        <p className="text-xs text-sage font-medium flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          You qualify for free standard shipping!
        </p>
      )}
    </div>
  )
}
