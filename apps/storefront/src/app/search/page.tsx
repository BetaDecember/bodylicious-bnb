"use client"

import { useState } from "react"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"



export default function SearchPage() {
  const [query, setQuery] = useState("")

  // Placeholder products for search
  const allProducts = [
    { name: "Himalayan Rose Bar Soap", handle: "himalayan-rose-bar-soap", category: "Bar Soaps", price: "₹349" },
    { name: "Wild Mint & Eucalyptus Bar Soap", handle: "wild-mint-eucalyptus-bar-soap", category: "Bar Soaps", price: "₹329" },
    { name: "Turmeric & Neem Bar Soap", handle: "turmeric-neem-bar-soap", category: "Bar Soaps", price: "₹299" },
    { name: "Lavender Oat Bar Soap", handle: "lavender-oat-bar-soap", category: "Bar Soaps", price: "₹349" },
    { name: "Charcoal & Tea Tree Bar Soap", handle: "charcoal-tea-tree-bar-soap", category: "Bar Soaps", price: "₹329" },
    { name: "Shea & Cocoa Body Butter", handle: "shea-cocoa-body-butter", category: "Body Butters", price: "₹599" },
    { name: "Mango Butter Body Cream", handle: "mango-butter-body-cream", category: "Body Butters", price: "₹549" },
    { name: "Coconut & Almond Body Butter", handle: "coconut-almond-body-butter", category: "Body Butters", price: "₹579" },
    { name: "Hibiscus Hair Oil", handle: "hibiscus-hair-oil", category: "Hair Care", price: "₹449" },
    { name: "Rice Water Shampoo Bar", handle: "rice-water-shampoo-bar", category: "Hair Care", price: "₹279" },
    { name: "Amla & Bhringraj Hair Mask", handle: "amla-bhringraj-hair-mask", category: "Hair Care", price: "₹399" },
    { name: "Essentials Gift Set", handle: "essentials-gift-set", category: "Gift Sets", price: "₹1,299" },
    { name: "Bridal Gift Set", handle: "bridal-gift-set", category: "Gift Sets", price: "₹2,499" },
    { name: "Mini Sampler Set", handle: "mini-sampler-set", category: "Gift Sets", price: "₹699" },
  ]

  const results = query.trim()
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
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
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for soaps, butters, gift sets..."
              className="w-full px-6 py-4 text-lg bg-white border border-stone rounded-2xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all shadow-sm"
              autoFocus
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
                      key={product.handle}
                      href={`/products/${product.handle}`}
                      className="group p-5 bg-white rounded-2xl border border-stone/50 hover:border-sage/30 hover:shadow-md transition-all duration-300"
                    >
                      <p className="text-xs font-medium text-sage uppercase tracking-wider mb-1">
                        {product.category}
                      </p>
                      <h3 className="font-heading text-lg text-slate group-hover:text-sage transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-slate-muted">{product.price}</p>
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
