"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { createOrder, SHIPPING_METHODS, PAYMENT_METHODS } from "@/lib/orders"
import type { Address, ShippingMethod, PaymentMethod } from "@/lib/types"
import Link from "next/link"
import { AddressForm } from "@/components/checkout/address-form"
import { ShippingMethodPicker } from "@/components/checkout/shipping-method"
import { PaymentMethodPicker } from "@/components/checkout/payment-method"
import { OrderSummary } from "@/components/checkout/order-summary"
import { DoubleBezel } from "@/components/ui/double-bezel"
import { toast } from "sonner"

type CheckoutStep = "address" | "shipping" | "payment"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalItems, subtotal, currencyCode, freeShippingThreshold, clearCart } = useCart()

  const [step, setStep] = useState<CheckoutStep>("address")
  const [address, setAddress] = useState<Address | null>(null)
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>(SHIPPING_METHODS[0])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0])
  const [isPlacing, setIsPlacing] = useState(false)

  if (items.length === 0 && !isPlacing) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <h1 className="font-heading text-2xl text-slate mb-2">Your cart is empty</h1>
        <p className="text-slate-soft mb-6">Add some items before checking out.</p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    )
  }

  const handleAddressSubmit = (addr: Address) => {
    setAddress(addr)
    setStep("shipping")
  }

  const handlePlaceOrder = async () => {
    if (!address) return
    setIsPlacing(true)

    const shippingCost = subtotal >= 999 ? 0 : shippingMethod.price

    const order = createOrder({
      items: items.map((item) => ({
        variantId: item.variantId,
        title: item.title,
        variantTitle: item.variantTitle,
        thumbnail: item.thumbnail,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        currencyCode: item.currencyCode,
        productHandle: item.productHandle,
      })),
      address,
      shippingMethod: { ...shippingMethod, price: shippingCost },
      paymentMethod,
      subtotal,
    })

    if (!order) {
      toast.error("Failed to place order. Please try again.")
      setIsPlacing(false)
      return
    }

    clearCart()
    router.push(`/checkout/confirmation?orderId=${order.id}`)
  }

  const shippingCost = subtotal >= 999 ? 0 : shippingMethod.price

  const steps: { id: CheckoutStep; label: string; number: number }[] = [
    { id: "address", label: "Address", number: 1 },
    { id: "shipping", label: "Shipping", number: 2 },
    { id: "payment", label: "Payment", number: 3 },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="font-heading text-3xl md:text-4xl text-slate mb-2">Checkout</h1>
      <p className="text-sm text-slate-muted mb-8">{totalItems} item{totalItems !== 1 ? "s" : ""} in your order</p>

      {/* Progress steps */}
      <nav aria-label="Checkout progress" className="mb-8">
        <ol className="flex items-center gap-2 sm:gap-4">
          {steps.map((s, i) => {
            const isActive = s.id === step
            const isCompleted =
              (s.id === "address" && step !== "address") ||
              (s.id === "shipping" && step === "payment") ||
              (s.id === "payment" && isPlacing)
            const isClickable =
              s.id === "address" ||
              (s.id === "shipping" && address) ||
              (s.id === "payment" && address && step !== "address")
            return (
              <li key={s.id} className="flex items-center gap-2 sm:gap-4">
                {i > 0 && (
                  <div className={`hidden sm:block w-8 h-px ${isCompleted || isActive ? "bg-sage" : "bg-stone"}`} />
                )}
                <button
                  onClick={() => {
                    if (s.id === "address") setStep("address")
                    if (s.id === "shipping" && address) setStep("shipping")
                    if (s.id === "payment" && address) setStep("payment")
                  }}
                  disabled={!isClickable}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-sage"
                      : isCompleted
                      ? "text-slate"
                      : "text-slate-muted"
                  } ${!isClickable ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      isActive
                        ? "bg-sage text-white"
                        : isCompleted
                        ? "bg-sage/20 text-sage"
                        : "bg-stone text-slate-muted"
                    }`}
                  >
                    {isCompleted && !isActive ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    ) : (
                      s.number
                    )}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Main content */}
        <div className="lg:col-span-2">
          {step === "address" && (
            <section>
              <h2 className="font-heading text-xl text-slate mb-4">Delivery Address</h2>
              <AddressForm onSubmit={handleAddressSubmit} initialData={address ?? undefined} />
            </section>
          )}

          {step === "shipping" && (
            <section>
              <h2 className="font-heading text-xl text-slate mb-4">Shipping Method</h2>
              <ShippingMethodPicker
                selected={shippingMethod}
                onSelect={setShippingMethod}
                subtotal={subtotal}
              />
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setStep("address")}
                  className="rounded-lg border border-stone px-6 py-2.5 text-sm font-medium text-slate-soft hover:text-slate hover:border-slate-muted transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep("payment")}
                  className="rounded-lg bg-sage hover:bg-sage-dark text-white font-medium px-8 py-2.5 text-sm transition-colors"
                >
                  Continue to Payment
                </button>
              </div>
            </section>
          )}

          {step === "payment" && (
            <section>
              <h2 className="font-heading text-xl text-slate mb-4">Payment Method</h2>
              <PaymentMethodPicker selected={paymentMethod} onSelect={setPaymentMethod} />

              <div className="mt-6 rounded-lg bg-stone/50 border border-stone px-4 py-3">
                <p className="text-xs text-slate-soft leading-relaxed">
                  <strong className="text-slate">Note:</strong> Payment will be collected at the time of delivery.
                  Please keep the exact change ready for Cash on Delivery orders.
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setStep("shipping")}
                  className="rounded-lg border border-stone px-6 py-2.5 text-sm font-medium text-slate-soft hover:text-slate hover:border-slate-muted transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isPlacing}
                  className="rounded-lg bg-sage hover:bg-sage-dark text-white font-medium px-8 py-3 text-sm transition-colors disabled:opacity-50"
                >
                  {isPlacing ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Placing Order...
                    </span>
                  ) : (
                    "Place Order"
                  )}
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-1">
          <DoubleBezel className="sticky top-24">
            <div className="bg-white p-0">
            <OrderSummary
              items={items}
              subtotal={subtotal}
              shippingCost={shippingCost}
              currencyCode={currencyCode}
              freeShippingThreshold={freeShippingThreshold}
            />
            </div>
          </DoubleBezel>
        </div>
      </div>
    </div>
  )
}