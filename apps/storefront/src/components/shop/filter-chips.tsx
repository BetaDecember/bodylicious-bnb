import Link from "next/link"
import { X } from "@phosphor-icons/react/dist/ssr"
import type { StoreProductCategory } from "@/lib/types"

interface FilterChipsProps {
  categoryHandle: string | undefined
  categoryName: string | undefined
}

export function FilterChips({ categoryHandle, categoryName }: FilterChipsProps) {
  if (!categoryHandle || !categoryName) return null

  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="text-xs text-slate-muted">Filter:</span>
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-sage/10 text-sage rounded-full hover:bg-sage/20 transition-colors"
      >
        {categoryName}
        <X className="w-3 h-3" weight="bold" />
      </Link>
    </div>
  )
}