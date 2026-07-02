"use client"

import { useState } from "react"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"
import { getAllProducts } from "@/lib/products"
import { formatPrice } from "@/lib/utils"

const allProducts = getAllProducts()

export default function SearchPage() {
  const [query, setQuery] = useState("")

  const results = query.trim()
    ? allProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.categories.some((c) => c.name.toLowerCase().includes(query.toLowerCase()))
      )
    : []

  return (
    <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <Reveal>
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl text-slate">Search</h1>
            <p className="mt-3 text-slate-soft text-lg">
              Find your favourite bath & body products
            </p>
          </div>

          <div className="max-w-xl mx-auto mb-12">
            <label htmlFor="search" className="sr-only">
              Search products
            </label>
            <input
              id="search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for soaps, butters, gift sets..."
              className="w-full px-6 py-4 text-lg bg-white border border-stone rounded-2xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all shadow-sm"
            />
          </div>

          {query.trim() && (
            <div>
              <p className="text-sm text-slate-muted mb-6">
                {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
              </p>
              {results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.handle}`}
                      className="group p-5 bg-white rounded-2xl border border-stone/50 hover:border-sage/30 hover:shadow-md transition-all duration-300"
                    >
                      <p className="text-xs font-medium text-sage uppercase tracking-wider mb-1">
                        {product.categories[0]?.name}
                      </p>
                      <h3 className="font-heading text-lg text-slate group-hover:text-sage transition-colors">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-slate-muted">
                        {formatPrice(product.variants[0]?.prices[0]?.amount ?? 0)}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-soft text-lg">No products found for &ldquo;{query}&rdquo;</p>
                  <p className="mt-2 text-sm text-slate-muted">Try searching for something else</p>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
