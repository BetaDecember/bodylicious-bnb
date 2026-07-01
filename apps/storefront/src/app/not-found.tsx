import Link from "next/link"
import { ShoppingCartSimple } from "@phosphor-icons/react/dist/ssr"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <ShoppingCartSimple
        className="mx-auto mb-6 text-slate-muted opacity-40"
        size={64}
        weight="thin"
        aria-hidden="true"
      />
      <h1 className="font-heading text-6xl text-slate mb-4">404</h1>
      <p className="text-lg text-slate-soft mb-8">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-sage hover:bg-sage-dark text-white transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium border border-slate text-slate hover:bg-stone transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  )
}
