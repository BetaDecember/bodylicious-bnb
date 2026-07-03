"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

interface TOCItem {
  id: string
  label: string
}

interface TableOfContentsProps {
  items: TOCItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav aria-label="On this page" className="sticky top-24">
      <h4 className="font-heading text-sm font-semibold text-slate mb-3">
        On this page
      </h4>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              className={cn(
                "block py-1.5 text-sm text-slate-soft hover:text-sage transition-colors border-l-2 border-transparent pl-3 hover:border-sage/30",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}