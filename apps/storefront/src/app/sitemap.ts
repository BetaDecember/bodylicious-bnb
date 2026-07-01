import { MetadataRoute } from "next"
import { listCategories, listProducts } from "@/lib/products"

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://storefront-omega-lake.vercel.app"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { url: BASE_URL, priority: 1 },
    { url: `${BASE_URL}/shop`, priority: 0.9 },
    { url: `${BASE_URL}/about`, priority: 0.5 },
    { url: `${BASE_URL}/contact`, priority: 0.5 },
    { url: `${BASE_URL}/faq`, priority: 0.5 },
    { url: `${BASE_URL}/shipping-returns`, priority: 0.3 },
    { url: `${BASE_URL}/privacy`, priority: 0.3 },
  ]

  // Add product and category pages
  let productUrls: MetadataRoute.Sitemap = []
  let categoryUrls: MetadataRoute.Sitemap = []

  try {
    const { products } = await listProducts({ limit: 100, offset: 0 })
    const { product_categories } = await listCategories()

    productUrls = products.map((p) => ({
      url: `${BASE_URL}/products/${p.handle}`,
      priority: 0.8,
    }))

    categoryUrls = product_categories.map((c) => ({
      url: `${BASE_URL}/shop?category=${c.handle}`,
      priority: 0.7,
    }))
  } catch (e) {
    // If data fetch fails, return just static pages
  }

  return [...staticPages, ...categoryUrls, ...productUrls]
}
