"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { ShoppingBag, MagnifyingGlass, List, User } from "@phosphor-icons/react/dist/ssr"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/search", label: "Search" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const { totalItems, openCart } = useCart()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 40)

      // Hide on scroll down past 200px, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "pt-3"
          : "pt-0",
        isHidden && "-translate-y-full"
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500",
          isScrolled && "px-4 sm:px-6 lg:px-8"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            isScrolled
              ? "h-14 rounded-full bg-white/80 backdrop-blur-xl ring-1 ring-black/[0.04] shadow-lg shadow-slate/[0.04] px-5"
              : "h-16 md:h-18 px-2"
          )}
        >
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="lg:hidden -ml-2" aria-label="Open menu" />}
            >
              <List className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 mt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block py-3 text-sm font-medium transition-colors rounded-lg px-3",
                      pathname === link.href
                        ? "text-sage bg-sage/5"
                        : "text-slate hover:text-sage hover:bg-stone/30"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="font-heading text-xl md:text-2xl font-semibold text-slate tracking-tight">
            Bodylicious
            <span className="text-sage"> BnB</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors relative py-1",
                  pathname === link.href
                    ? "text-sage"
                    : "text-slate-soft hover:text-slate"
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sage rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Link href="/search">
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="Search">
                <MagnifyingGlass className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="Account">
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={`Shopping cart, ${totalItems} items`}
              onClick={openCart}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-clay text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center animate-in fade-in zoom-in duration-200">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
