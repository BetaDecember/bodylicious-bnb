"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Package } from "@phosphor-icons/react/dist/ssr"

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Product error:", error)
  }, [error])

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <Package className="w-16 h-16 mx-auto mb-6 text-clay-soft" weight="duotone" />
      <h1 className="font-heading text-3xl md:text-4xl text-slate mb-3">
        We couldn&rsquo;t load this product
      </h1>
      <p className="text-slate-soft mb-8 leading-relaxed">
        The page seems to have slipped out of stock. Try again or browse the shop.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={reset}
          className="inline-flex items-center justify-center rounded-md bg-sage hover:bg-sage-dark text-white font-medium px-6 py-3 text-sm transition-colors"
        >
          Try again
        </button>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md border border-stone hover:border-slate-muted text-slate-soft hover:text-slate font-medium px-6 py-3 text-sm transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  )
}