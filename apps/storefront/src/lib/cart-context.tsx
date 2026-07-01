"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { StoreProduct, StoreProductVariant } from "@/lib/types"
import { FREE_SHIPPING_THRESHOLD, DEFAULT_CURRENCY } from "@/lib/constants"

export interface CartItem {
  id: string
  variantId: string
  title: string
  variantTitle: string | null
  thumbnail: string | null
  quantity: number
  unitPrice: number
  currencyCode: string
  productHandle: string
}

interface CartState {
  items: CartItem[]
  totalItems: number
  subtotal: number
  currencyCode: string
  freeShippingThreshold: number
}

interface CartContextValue extends CartState {
  addItem: (product: StoreProduct, variant: StoreProductVariant, quantity?: number) => void
  removeItem: (variantId: string) => void
  updateQuantity: (variantId: string, quantity: number) => void
  clearCart: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_STORAGE_KEY = "bodylicious-cart"

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveCartToStorage(items: CartItem[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage full or unavailable
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setItems(loadCartFromStorage())
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      saveCartToStorage(items)
    }
  }, [items, isLoaded])

  const addItem = useCallback(
    (product: StoreProduct, variant: StoreProductVariant, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.variantId === variant.id)
        if (existing) {
          return prev.map((item) =>
            item.variantId === variant.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        }
        const price = variant.prices?.[0]
        return [
          ...prev,
          {
            id: `${product.id}-${variant.id}`,
            variantId: variant.id,
            title: product.title,
            variantTitle: variant.title,
            thumbnail: product.thumbnail ?? null,
            quantity,
            unitPrice: price?.amount ?? 0,
            currencyCode: price?.currency_code?.toUpperCase() ?? DEFAULT_CURRENCY,
            productHandle: product.handle,
          },
        ]
      })
      setIsOpen(true)
    },
    []
  )

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((item) => item.variantId !== variantId))
  }, [])

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.variantId !== variantId))
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.variantId === variantId ? { ...item, quantity } : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
      currencyCode: items[0]?.currencyCode ?? DEFAULT_CURRENCY,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isOpen,
      openCart,
      closeCart,
      toggleCart,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, isOpen, openCart, closeCart, toggleCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
