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
