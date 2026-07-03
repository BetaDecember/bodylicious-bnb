"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { motion } from "motion/react"
import { getOrder } from "@/lib/orders"
import { DoubleBezel } from "@/components/ui/double-bezel"
import type { Order } from "@/lib/types"

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (orderId) {
      const found = getOrder(orderId)
      setOrder(found)
    }
    setLoading(false)
  }, [orderId])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <p className="text-slate-muted">Loading order details...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <h1 className="font-heading text-2xl text-slate mb-2">Order not found</h1>
        <p className="text-slate-soft mb-6">We couldn&apos;t find this order.</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  })

  const orderDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Success header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-16 mx-auto mb-4 rounded-full bg-sage/20 flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sage"><path d="M20 6 9 17l-5-5"/></svg>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-3xl text-slate mb-2"
        >
          Order Confirmed!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-slate-soft"
        >
          Thank you for your order. We&apos;ll send you a confirmation shortly.
        </motion.p>
      </div>

      {/* Order details card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="card-noise"
      >
        <DoubleBezel>
        <div className="bg-white overflow-hidden">
        {/* Order header */}
        <div className="px-6 py-4 border-b border-stone bg-stone/30">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-xs text-slate-muted uppercase tracking-wider">Order ID</p>
              <p className="font-heading text-lg text-slate font-semibold">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-muted uppercase tracking-wider">Date</p>
              <p className="text-sm text-slate">{orderDate}</p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="px-6 py-4 border-b border-stone">
          <h2 className="text-sm font-medium text-slate mb-3">Items Ordered</h2>
          <ul className="space-y-3">
            {order.items.map((item) => (
              <li key={item.variantId} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted"><path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/></svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate">{item.title}</p>
                    <p className="text-xs text-slate-muted">
                      {item.variantTitle && `${item.variantTitle} · `}Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-medium text-slate">{formatter.format(item.unitPrice * item.quantity)}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Totals */}
        <div className="px-6 py-4 border-b border-stone">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-soft">Subtotal</span>
              <span className="text-slate">{formatter.format(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-soft">Shipping ({order.shippingMethod.name})</span>
              <span className={order.shippingCost === 0 ? "text-sage font-medium" : "text-slate"}>
                {order.shippingCost === 0 ? "Free" : formatter.format(order.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone">
              <span className="font-medium text-slate">Total</span>
              <span className="font-heading text-lg font-semibold text-slate">{formatter.format(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Delivery details */}
        <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h3 className="text-xs text-slate-muted uppercase tracking-wider mb-2">Delivery Address</h3>
            <div className="text-sm text-slate leading-relaxed">
              <p className="font-medium">{order.address.fullName}</p>
              <p>{order.address.addressLine1}</p>
              {order.address.addressLine2 && <p>{order.address.addressLine2}</p>}
              <p>{order.address.city}, {order.address.state} {order.address.pinCode}</p>
              <p className="mt-1">{order.address.phone}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xs text-slate-muted uppercase tracking-wider mb-2">Payment &amp; Shipping</h3>
            <div className="text-sm text-slate space-y-1">
              <p><span className="text-slate-muted">Payment:</span> {order.paymentMethod.label}</p>
              <p><span className="text-slate-muted">Shipping:</span> {order.shippingMethod.name}</p>
              <p><span className="text-slate-muted">Estimated delivery:</span> {order.shippingMethod.estimatedDays}</p>
            </div>
          </div>
        </div>
        </div>
        </DoubleBezel>
      </motion.div>

      {/* What's next */}
      <div className="mt-8 rounded-lg bg-sage-light/30 border border-sage/20 px-6 py-4">
        <h3 className="font-heading text-base text-slate mb-2">What happens next?</h3>
        <ul className="text-sm text-slate-soft space-y-1.5">
          <li className="flex items-start gap-2">
            <span className="text-sage mt-0.5">1.</span>
            We&apos;ll process your order within 24 hours
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sage mt-0.5">2.</span>
            You&apos;ll receive a confirmation email at {order.address.email}
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sage mt-0.5">3.</span>
            {order.paymentMethod.type === "cod"
              ? "Keep the exact change ready for delivery"
              : "Our delivery partner will share a UPI QR code at delivery"}
          </li>
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium border border-stone text-slate hover:bg-stone transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <p className="text-slate-muted">Loading order details...</p>
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  )
}
