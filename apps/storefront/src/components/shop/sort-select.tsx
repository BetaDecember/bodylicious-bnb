import Link from "next/link"
import { CaretDown } from "@phosphor-icons/react/dist/ssr"

interface SortSelectProps {
  currentSort: string
  searchParams?: Record<string, string>
}

const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
]

export function SortSelect({ currentSort, searchParams = {} }: SortSelectProps) {
  function sortUrl(sort: string) {
    const params = new URLSearchParams(searchParams)
    if (sort) {
      params.set("sort", sort)
    } else {
      params.delete("sort")
    }
    params.delete("page")
    const qs = params.toString()
    return qs ? `/shop?${qs}` : "/shop"
  }

  return (
    <div className="relative">
      <select
        value={currentSort}
        onChange={(e) => {
          window.location.href = sortUrl(e.target.value)
        }}
        className="appearance-none bg-white border border-stone rounded-lg px-4 py-2 pr-8 text-sm text-slate focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <CaretDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-soft pointer-events-none" weight="bold" />
    </div>
  )
}