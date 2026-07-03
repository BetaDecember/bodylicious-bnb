"use client"

import Link from "next/link"
import { useState } from "react"
import { List, X } from "@phosphor-icons/react/dist/ssr"
import type { StoreProductCategory } from "@/lib/types"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

interface MobileCategoryFilterProps {
  categories: StoreProductCategory[]
  selected: string[]
  categoryHandle: string | undefined
}

export function MobileCategoryFilter({ categories, selected, categoryHandle }: MobileCategoryFilterProps) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="outline" size="sm" className="lg:hidden gap-2">
            <List className="w-4 h-4" weight="bold" />
            {categoryHandle ? "Filtering" : "All Categories"}
          </Button>
        }
      />
      <SheetContent side="left" className="w-72">
        <SheetHeader>
          <SheetTitle>Categories</SheetTitle>
        </SheetHeader>
        <ul className="space-y-1 mt-4 px-4">
          <li>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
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
            const href = isActive ? "/shop" : `/shop?category=${cat.handle}`
            return (
              <li key={cat.id}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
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
      </SheetContent>
    </Sheet>
  )
}