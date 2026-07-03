import type {
  StoreProduct,
  StoreProductCategory,
  ProductListParams,
  ProductListResponse,
  CategoryListResponse,
} from "./types"

const CATEGORIES: StoreProductCategory[] = [
  { id: "cat_bar-soaps", name: "Bar Soaps", handle: "bar-soaps", description: "Gentle, nourishing, and naturally scented" },
  { id: "cat_body-butters", name: "Body Butters", handle: "body-butters", description: "Deep moisture from shea and cocoa" },
  { id: "cat_hair-care", name: "Hair Care", handle: "hair-care", description: "Nourishing hair care from mountain botanicals" },
  { id: "cat_gift-sets", name: "Gift Sets", handle: "gift-sets", description: "Curated collections in reusable packaging" },
]

const PRODUCTS: StoreProduct[] = [
  {
    id: "prod_01",
    title: "Himalayan Lavender Bar Soap",
    handle: "himalayan-lavender-bar-soap",
    description: "Cold-processed with lavender grown in the Sikkim hills. Calming, antibacterial, and gentle on sensitive skin.",
    thumbnail: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=800&fit=crop" },
      { url: "https://images.unsplash.com/photo-1607006344380-f02093e93043?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[0]],
    collection: null,
    variants: [
      { id: "var_01a", title: "Single Bar", prices: [{ amount: 35000, currency_code: "inr" }] },
      { id: "var_01b", title: "Set of 3", prices: [{ amount: 89900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_02",
    title: "Rhododendron & Honey Soap",
    handle: "rhododendron-honey-soap",
    description: "Made with wild rhododendron nectar and raw honey from local apiaries. Rich, moisturising, and gently exfoliating.",
    thumbnail: "https://images.unsplash.com/photo-1607006344380-f02093e93043?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1607006344380-f02093e93043?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[0]],
    collection: null,
    variants: [
      { id: "var_02a", title: "Single Bar", prices: [{ amount: 35000, currency_code: "inr" }] },
      { id: "var_02b", title: "Set of 3", prices: [{ amount: 89900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_03",
    title: "Charcoal & Neem Clarifying Soap",
    handle: "charcoal-neem-soap",
    description: "Activated charcoal and neem oil deeply cleanse without stripping. Ideal for oily and acne-prone skin.",
    thumbnail: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[0]],
    collection: null,
    variants: [
      { id: "var_03a", title: "Single Bar", prices: [{ amount: 35000, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_04",
    title: "Oatmeal & Milk Gentle Soap",
    handle: "oatmeal-milk-soap",
    description: "Finely ground oats and milk create a creamy, soothing lather. Perfect for dry and sensitive skin.",
    thumbnail: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[0]],
    collection: null,
    variants: [
      { id: "var_04a", title: "Single Bar", prices: [{ amount: 35000, currency_code: "inr" }] },
      { id: "var_04b", title: "Set of 3", prices: [{ amount: 89900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_05",
    title: "Turmeric & Sandalwood Brightening Soap",
    handle: "turmeric-sandalwood-soap",
    description: "Wild turmeric and sandalwood powder gently brighten and even skin tone. A mountain wellness essential.",
    thumbnail: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[0]],
    collection: null,
    variants: [
      { id: "var_05a", title: "Single Bar", prices: [{ amount: 35000, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_06",
    title: "Shea & Calendula Body Butter",
    handle: "shea-calendula-body-butter",
    description: "Whipped shea butter infused with calendula petals grown in our garden. Deeply moisturising with a delicate floral scent.",
    thumbnail: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[1]],
    collection: null,
    variants: [
      { id: "var_06a", title: "100 ml", prices: [{ amount: 55000, currency_code: "inr" }] },
      { id: "var_06b", title: "200 ml", prices: [{ amount: 89900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_07",
    title: "Cocoa & Coconut Whipped Butter",
    handle: "cocoa-coconut-whipped-butter",
    description: "Raw cocoa butter and virgin coconut oil whipped to a light, airy texture. Rich in antioxidants, smells like paradise.",
    thumbnail: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[1]],
    collection: null,
    variants: [
      { id: "var_07a", title: "100 ml", prices: [{ amount: 55000, currency_code: "inr" }] },
      { id: "var_07b", title: "200 ml", prices: [{ amount: 89900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_08",
    title: "Mango & Honey Body Butter",
    handle: "mango-honey-body-butter",
    description: "Mango butter blended with mountain honey for intense hydration. Non-greasy, fast-absorbing, and subtly sweet.",
    thumbnail: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[1]],
    collection: null,
    variants: [
      { id: "var_08a", title: "100 ml", prices: [{ amount: 55000, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_09",
    title: "Bhringraj & Amla Hair Oil",
    handle: "bhringraj-amla-hair-oil",
    description: "Cold-pressed bhringraj and amla oils steeped with mountain herbs. Strengthens roots, reduces hair fall, promotes growth.",
    thumbnail: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[2]],
    collection: null,
    variants: [
      { id: "var_09a", title: "100 ml", prices: [{ amount: 45000, currency_code: "inr" }] },
      { id: "var_09b", title: "200 ml", prices: [{ amount: 75000, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_10",
    title: "Shikakai & Reetha Hair Wash",
    handle: "shikakai-reetha-hair-wash",
    description: "Traditional Ayurvedic hair cleanser made from shikakai and reetha pods. Chemical-free, gentle, and leaves hair silky.",
    thumbnail: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[2]],
    collection: null,
    variants: [
      { id: "var_10a", title: "200 ml", prices: [{ amount: 39900, currency_code: "inr" }] },
      { id: "var_10b", title: "500 ml", prices: [{ amount: 74900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_11",
    title: "Hibiscus & Fenugreek Hair Mask",
    handle: "hibiscus-fenugreek-hair-mask",
    description: "Dried hibiscus flowers and fenugreek ground into a nourishing hair mask. Restores shine and bounce to dull hair.",
    thumbnail: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[2]],
    collection: null,
    variants: [
      { id: "var_11a", title: "150 g", prices: [{ amount: 49900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_12",
    title: "Mountain Wellness Gift Set",
    handle: "mountain-wellness-gift-set",
    description: "A curated gift set with Lavender Soap, Shea Body Butter, and Bhringraj Hair Oil. Wrapped in handwoven khadi cloth.",
    thumbnail: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[3]],
    collection: null,
    variants: [
      { id: "var_12a", title: "Standard", prices: [{ amount: 199900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_13",
    title: "Bath Ritual Gift Set",
    handle: "bath-ritual-gift-set",
    description: "Three artisanal soaps (Lavender, Turmeric-Sandalwood, Oatmeal-Milk) with a loofah and a beeswax candle.",
    thumbnail: "https://images.unsplash.com/photo-1549488344-cbb6c34cf1ac?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1549488344-cbb6c34cf1ac?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[3]],
    collection: null,
    variants: [
      { id: "var_13a", title: "Standard", prices: [{ amount: 149900, currency_code: "inr" }] },
    ],
  },
  {
    id: "prod_14",
    title: "Complete Body Care Gift Set",
    handle: "complete-body-care-gift-set",
    description: "Everything you need: Lavender Soap, Cocoa Body Butter, Hair Oil, and a handwoven cotton pouch.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop",
    images: [
      { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop" },
    ],
    categories: [CATEGORIES[3]],
    collection: null,
    variants: [
      { id: "var_14a", title: "Standard", prices: [{ amount: 299900, currency_code: "inr" }] },
    ],
  },
]

export function getAllProducts(): StoreProduct[] {
  return PRODUCTS
}

export async function listProducts(params: ProductListParams = {}): Promise<ProductListResponse> {
  const { limit = 12, offset = 0, category_id, order } = params

  let filtered = [...PRODUCTS]

  if (category_id && category_id.length > 0) {
    filtered = filtered.filter((p) =>
      p.categories.some((c) => category_id.includes(c.id))
    )
  }

  if (order === "price-asc") {
    filtered.sort((a, b) => (a.variants[0]?.prices[0]?.amount ?? 0) - (b.variants[0]?.prices[0]?.amount ?? 0))
  } else if (order === "price-desc") {
    filtered.sort((a, b) => (b.variants[0]?.prices[0]?.amount ?? 0) - (a.variants[0]?.prices[0]?.amount ?? 0))
  } else if (order === "newest") {
    filtered.sort((a, b) => parseInt(b.id.split("_")[1]) - parseInt(a.id.split("_")[1]))
  }

  const count = filtered.length
  const paginated = filtered.slice(offset, offset + limit)

  return {
    products: paginated,
    count,
    offset,
    limit,
  }
}

export async function listCategories(): Promise<CategoryListResponse> {
  return { product_categories: CATEGORIES }
}

export async function getProductByHandle(handle: string): Promise<StoreProduct | null> {
  return PRODUCTS.find((p) => p.handle === handle) ?? null
}

export async function getRelatedProducts(
  productId: string,
  categoryHandle: string,
  limit = 4,
): Promise<StoreProduct[]> {
  return PRODUCTS.filter(
    (p) => p.id !== productId && p.categories.some((c) => c.handle === categoryHandle),
  ).slice(0, limit)
}
