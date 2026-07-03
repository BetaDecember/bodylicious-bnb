"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/lib/cart-context"
import { ShoppingBag } from "@phosphor-icons/react/dist/ssr"
import { ShippingProgress } from "@/components/cart/shipping-progress"
import { DoubleBezel } from "@/components/ui/double-bezel"

export default function CartPage() {
  const { items, totalItems, subtotal, currencyCode, freeShippingThreshold, removeItem, updateQuantity, clearCart } = useCart()
  const [confirmClear, setConfirmClear] = useState(false)

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  })

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-stone flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-slate-muted" weight="duotone" />
        </div>
        <h1 className="font-heading text-2xl text-slate mb-2">Your cart is empty</h1>
        <p className="text-slate-soft mb-6">Add something beautiful to get started.</p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="font-heading text-3xl md:text-4xl text-slate mb-8">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="mb-4">
            <ShippingProgress subtotal={subtotal} currencyCode={currencyCode} freeShippingThreshold={freeShippingThreshold} />
          </div>

          <ul className="divide-y divide-stone border-t border-stone">
            {items.map((item) => (
              <li key={item.variantId} className="py-6 flex gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-stone flex-shrink-0 overflow-hidden flex items-center justify-center">
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ShoppingBag className="w-6 h-6 text-slate-muted" weight="duotone" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.productHandle}`}
                        className="text-sm sm:text-base font-medium text-slate hover:text-sage transition-colors leading-snug"
                      >
                        {item.title}
                      </Link>
                      {item.variantTitle && (
                        <p className="text-xs text-slate-muted mt-0.5">{item.variantTitle}</p>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-heading font-semibold text-slate whitespace-nowrap">
                      {formatter.format(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1 border border-stone rounded-full">
                      <button
                        onClick={() => item.quantity > 1 && updateQuantity(item.variantId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 flex items-center justify-center text-slate-muted hover:text-slate transition-colors rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                      </button>
                      <span className="w-8 text-center text-sm text-slate">{item.quantity}</span>
                      <button
                        onClick={() => item.quantity < 10 && updateQuantity(item.variantId, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        className="w-8 h-8 flex items-center justify-center text-slate-muted hover:text-slate transition-colors rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.variantId)}
                      className="text-xs text-slate-muted hover:text-clay transition-colors"
                      aria-label={`Remove ${item.title}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between">
            {confirmClear ? (
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-soft">Remove all {totalItems} items?</span>
                <button
                  onClick={() => {
                    clearCart()
                    setConfirmClear(false)
                  }}
                  className="text-xs font-medium text-clay hover:text-clay-soft transition-colors"
                >
                  Yes, clear
                </button>
                <button
                  onClick={() => setConfirmClear(false)}
                  className="text-xs font-medium text-slate-soft hover:text-slate transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmClear(true)}
                className="text-sm text-slate-muted hover:text-clay transition-colors"
              >
                Clear Cart
              </button>
            )}
            <Link
              href="/shop"
              className="text-sm text-sage hover:text-sage-dark transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="lg:col-span-1">
          <DoubleBezel className="sticky top-24 card-noise">
            <div className="bg-white p-6 space-y-4">
            <h2 className="font-heading text-lg text-slate">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-soft">Subtotal ({totalItems} items)</span>
                <span className="text-slate font-medium">{formatter.format(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-soft">Shipping</span>
                <span className="text-slate-muted">Calculated at checkout</span>
              </div>
            </div>
            <div className="border-t border-stone pt-4">
              <div className="flex justify-between">
                <span className="text-base font-medium text-slate">Total</span>
                <span className="font-heading text-lg font-semibold text-slate">{formatter.format(subtotal)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="block w-full text-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
            >
              Proceed to Checkout
            </Link>
            </div>
          </DoubleBezel>
        </div>
      </div>
    </div>
  )
}