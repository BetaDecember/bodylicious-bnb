import Link from "next/link"
import { cn } from "@/lib/utils"

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
  searchParams?: Record<string, string>
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null

  function pageUrl(page: number) {
    const params = new URLSearchParams(searchParams)
    if (page === 1) {
      params.delete("page")
    } else {
      params.set("page", String(page))
    }
    const qs = params.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  const pages: (number | "ellipsis")[] = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis")
    }
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      {currentPage > 1 && (
        <Link
          href={pageUrl(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md text-sm text-slate-soft hover:text-slate hover:bg-stone transition-colors"
        >
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </Link>
      )}

      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span key={`e-${i}`} className="w-9 h-9 flex items-center justify-center text-xs text-slate-muted">
            &hellip;
          </span>
        ) : (
          <Link
            key={p}
            href={pageUrl(p)}
            className={cn(
              "inline-flex items-center justify-center w-9 h-9 rounded-md text-sm transition-colors",
              p === currentPage
                ? "bg-sage text-white font-medium"
                : "text-slate-soft hover:text-slate hover:bg-stone"
            )}
          >
            {p}
          </Link>
        )
      )}

      {currentPage < totalPages && (
        <Link
          href={pageUrl(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md text-sm text-slate-soft hover:text-slate hover:bg-stone transition-colors"
        >
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </Link>
      )}
    </nav>
  )
}
