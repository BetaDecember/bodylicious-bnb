"use client"

import Image from "next/image"
import type { CartItem } from "@/lib/cart-context"
import { ShippingProgress } from "@/components/cart/shipping-progress"

interface OrderSummaryProps {
  items: CartItem[]
  subtotal: number
  shippingCost: number
  currencyCode: string
  freeShippingThreshold: number
}

export function OrderSummary({
  items,
  subtotal,
  shippingCost,
  currencyCode,
  freeShippingThreshold,
}: OrderSummaryProps) {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  })

  const total = subtotal + shippingCost

  return (
    <div className="rounded-xl border border-stone bg-white p-6 space-y-4">
      <h2 className="font-heading text-lg text-slate">Order Summary</h2>

      <ShippingProgress
        subtotal={subtotal}
        currencyCode={currencyCode}
        freeShippingThreshold={freeShippingThreshold}
      />

      <ul className="divide-y divide-stone max-h-60 overflow-y-auto">
        {items.map((item) => (
          <li key={item.variantId} className="py-3 flex gap-3">
            <div className="w-12 h-12 rounded-lg bg-stone flex-shrink-0 overflow-hidden flex items-center justify-center">
              {item.thumbnail ? (
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted">
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                  <path d="M3.103 6.034h17.794"/>
                  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate leading-snug truncate">{item.title}</p>
              <p className="text-xs text-slate-muted mt-0.5">
                {item.variantTitle && `${item.variantTitle} · `}Qty: {item.quantity}
              </p>
            </div>
            <p className="text-sm font-medium text-slate whitespace-nowrap">
              {formatter.format(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="space-y-2 text-sm border-t border-stone pt-4">
        <div className="flex justify-between">
          <span className="text-slate-soft">Subtotal</span>
          <span className="text-slate">{formatter.format(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-soft">Shipping</span>
          <span className={shippingCost === 0 ? "text-sage font-medium" : "text-slate"}>
            {shippingCost === 0 ? "Free" : formatter.format(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between pt-2 border-t border-stone">
          <span className="font-medium text-slate">Total</span>
          <span className="font-heading text-lg font-semibold text-slate">{formatter.format(total)}</span>
        </div>
      </div>

      <p className="text-xs text-slate-muted text-center">
        Tax included. Shipping calculated at checkout.
      </p>
    </div>
  )
}
