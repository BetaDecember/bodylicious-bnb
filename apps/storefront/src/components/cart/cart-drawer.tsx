"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "motion/react"
import { useCart } from "@/lib/cart-context"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ShippingProgress } from "@/components/cart/shipping-progress"
import { toast } from "sonner"

export function CartDrawer() {
  const { items, totalItems, subtotal, currencyCode, freeShippingThreshold, removeItem, updateQuantity, isOpen, closeCart } = useCart()

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  })

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full max-w-md flex flex-col gap-0 p-0">
        <SheetHeader className="px-6 py-4 border-b border-stone">
          <SheetTitle className="font-heading text-lg text-slate">
            Shopping Bag ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-16 h-16 mb-4 rounded-full bg-stone flex items-center justify-center">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                <path d="M3 6h18"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <p className="text-slate font-medium mb-1">Your bag is empty</p>
            <p className="text-sm text-slate-muted mb-6">Add something beautiful to get started.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ShippingProgress subtotal={subtotal} currencyCode={currencyCode} freeShippingThreshold={freeShippingThreshold} />

              <ul className="divide-y divide-stone mt-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.li
                      key={item.variantId}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0, marginTop: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="py-4 flex gap-4"
                    >
                    <div className="w-16 h-16 rounded-lg bg-stone flex-shrink-0 overflow-hidden flex items-center justify-center">
                      {item.thumbnail ? (
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted">
                          <path d="M16 10a4 4 0 0 1-8 0"/>
                          <path d="M3.103 6.034h17.794"/>
                          <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.productHandle}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-slate hover:text-sage transition-colors leading-snug block truncate"
                      >
                        {item.title}
                      </Link>
                      {item.variantTitle && (
                        <p className="text-xs text-slate-muted mt-0.5">{item.variantTitle}</p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 border border-stone rounded-full">
                          <button
                            onClick={() => item.quantity > 1 && updateQuantity(item.variantId, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-7 h-7 flex items-center justify-center text-slate-muted hover:text-slate transition-colors rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
                            aria-label={`Decrease quantity of ${item.title}`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                          </button>
                          <span className="w-7 text-center text-sm text-slate">{item.quantity}</span>
                          <button
                            onClick={() => {
                              if (item.quantity >= 10) return
                              updateQuantity(item.variantId, item.quantity + 1)
                              if (item.quantity + 1 === 1) {
                                toast.success("Added to bag", {
                                  description: `${item.title} added to your bag.`,
                                })
                              }
                            }}
                            disabled={item.quantity >= 10}
                            className="w-7 h-7 flex items-center justify-center text-slate-muted hover:text-slate transition-colors rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
                            aria-label={`Increase quantity of ${item.title}`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                          </button>
                        </div>
                        <p className="text-sm font-medium text-slate">{formatter.format(item.unitPrice * item.quantity)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        removeItem(item.variantId)
                        toast.success("Removed from bag", {
                          description: `${item.title} has been removed.`,
                        })
                      }}
                      className="self-start text-slate-muted hover:text-clay transition-colors"
                      aria-label={`Remove ${item.title}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="border-t border-stone px-6 py-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-soft">Subtotal</span>
                <span className="text-base font-heading font-semibold text-slate">{formatter.format(subtotal)}</span>
              </div>
              <p className="text-xs text-slate-muted">Shipping &amp; taxes calculated at checkout</p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block w-full text-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
              >
                Proceed to Checkout
              </Link>
              <button
                onClick={closeCart}
                className="block w-full text-center text-sm text-slate-soft hover:text-sage transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
