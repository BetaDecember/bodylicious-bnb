"use client"

import { CartProvider } from "@/lib/cart-context"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export function CartShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Header />
      {/* Spacer for fixed header — matches max header height */}
      <div className="h-16 md:h-18" aria-hidden="true" />
      <main id="main-content" className="flex-1 animate-page-in">{children}</main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
