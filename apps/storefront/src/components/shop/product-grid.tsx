"use client"

import { ProductCard } from "@/components/shop/product-card"
import { Reveal } from "@/components/motion/reveal"
import type { StoreProduct } from "@/lib/types"

interface ProductGridProps {
  products: StoreProduct[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-stone/50 flex items-center justify-center">
          <svg className="w-10 h-10 text-slate-muted" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
        <p className="text-slate-soft text-lg">No products found in this category.</p>
        <p className="text-slate-muted mt-2">Try browsing all products or a different category.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((product, index) => (
        <Reveal key={product.id} delay={index * 0.06}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
