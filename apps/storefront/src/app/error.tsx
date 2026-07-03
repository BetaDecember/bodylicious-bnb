"use client"

import { useEffect } from "react"
import Link from "next/link"
import { WarningCircle } from "@phosphor-icons/react/dist/ssr"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Global error:", error)
  }, [error])

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <WarningCircle className="w-16 h-16 mx-auto mb-6 text-clay-soft" weight="duotone" />
      <h1 className="font-heading text-3xl md:text-4xl text-slate mb-3">
        Something went wrong
      </h1>
      <p className="text-slate-soft mb-8 leading-relaxed">
        We hit an unexpected snag. The moment has been logged and we&rsquo;ll look into it.
        Please try again — or come back to the home page.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={reset}
          className="inline-flex items-center justify-center rounded-md bg-sage hover:bg-sage-dark text-white font-medium px-6 py-3 text-sm transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-stone hover:border-slate-muted text-slate-soft hover:text-slate font-medium px-6 py-3 text-sm transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  )
}