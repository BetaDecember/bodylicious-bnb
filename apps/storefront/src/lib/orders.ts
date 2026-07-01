import { FREE_SHIPPING_THRESHOLD } from "./constants"
import type { Order, OrderItem, Address, ShippingMethod, PaymentMethod } from "./types"

const ORDERS_STORAGE_KEY = "bodylicious-orders"

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: "standard", name: "Standard Shipping", price: 60, estimatedDays: "5–7 business days" },
  { id: "express", name: "Express Shipping", price: 150, estimatedDays: "2–3 business days" },
]

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "cod",
    type: "cod",
    label: "Cash on Delivery",
    description: "Pay with cash when your order is delivered",
  },
  {
    id: "pay_on_delivery",
    type: "pay_on_delivery",
    label: "Pay on Delivery",
    description: "Pay via UPI or card when your order is delivered",
  },
]

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
]

function generateOrderId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = "ORD-"
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

function loadOrders(): Order[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(ORDERS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveOrders(orders: Order[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  } catch {
    // Storage full or unavailable
  }
}

export function createOrder(params: {
  items: OrderItem[]
  address: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
}): Order {
  const shippingCost = params.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : params.shippingMethod.price
  const total = params.subtotal + shippingCost

  const order: Order = {
    id: generateOrderId(),
    items: params.items,
    address: params.address,
    shippingMethod: { ...params.shippingMethod, price: shippingCost },
    paymentMethod: params.paymentMethod,
    subtotal: params.subtotal,
    shippingCost,
    total,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  }

  const orders = loadOrders()
  orders.push(order)
  saveOrders(orders)

  return order
}

export function getOrder(orderId: string): Order | null {
  const orders = loadOrders()
  return orders.find((o) => o.id === orderId) ?? null
}

export function listOrders(): Order[] {
  return loadOrders().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}
