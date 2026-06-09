import Link from "next/link"
import type { StoreProductCategory } from "@/lib/types"
import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  categories: StoreProductCategory[]
  selected: string[]
}

export function CategoryFilter({ categories, selected }: CategoryFilterProps) {
  return (
    <div>
      <h3 className="font-heading text-sm text-slate font-semibold mb-3">
        Category
      </h3>
      <ul className="space-y-1">
        <li>
          <Link
            href="/shop"
            className={cn(
              "block px-3 py-2 rounded-md text-sm transition-colors",
              selected.length === 0
                ? "bg-sage/10 text-sage font-medium"
                : "text-slate-soft hover:text-slate hover:bg-stone"
            )}
          >
            All Products
          </Link>
        </li>
        {categories.map((cat) => {
          const isActive = selected.includes(cat.id)
          const href = isActive
            ? "/shop"
            : `/shop?category=${cat.handle}`
          return (
            <li key={cat.id}>
              <Link
                href={href}
                className={cn(
                  "block px-3 py-2 rounded-md text-sm transition-colors",
                  isActive
                    ? "bg-sage/10 text-sage font-medium"
                    : "text-slate-soft hover:text-slate hover:bg-stone"
                )}
              >
                {cat.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
