export interface StoreProductVariant {
  id: string
  title: string
  prices: { amount: number; currency_code: string }[]
}

export interface StoreProduct {
  id: string
  title: string
  handle: string
  description: string
  thumbnail: string | null
  images: { url: string }[]
  categories: { id: string; name: string; handle: string }[]
  collection: { id: string; title: string; handle: string } | null
  variants: StoreProductVariant[]
}

export interface StoreProductCategory {
  id: string
  name: string
  handle: string
  description: string | null
}

export interface ProductListResponse {
  products: StoreProduct[]
  count: number
  offset: number
  limit: number
}

export interface CategoryListResponse {
  product_categories: StoreProductCategory[]
}

export interface ProductListParams {
  limit?: number
  offset?: number
  category_id?: string[]
  q?: string
  order?: string
}

export interface Address {
  fullName: string
  phone: string
  email: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pinCode: string
}

export interface ShippingMethod {
  id: string
  name: string
  price: number
  estimatedDays: string
}

export interface PaymentMethod {
  id: string
  type: "cod" | "pay_on_delivery"
  label: string
  description: string
}

export interface OrderItem {
  variantId: string
  title: string
  variantTitle: string | null
  thumbnail: string | null
  quantity: number
  unitPrice: number
  currencyCode: string
  productHandle: string
}

export interface Order {
  id: string
  items: OrderItem[]
  address: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shippingCost: number
  total: number
  status: "confirmed" | "processing" | "shipped" | "delivered"
  createdAt: string
}
