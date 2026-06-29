import type { Metadata } from "next"
import { listProducts, listCategories } from "@/lib/products"
import { ProductCard } from "@/components/shop/product-card"
import { CategoryFilter } from "@/components/shop/category-filter"
import { Pagination } from "@/components/shop/pagination"
import type { StoreProductCategory } from "@/lib/types"

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse handcrafted, paraben-free bath and body products from the hills of Sikkim.",
}

const PRODUCTS_PER_PAGE = 12

function resolveCategoryIds(
  categoryHandle: string | undefined,
  categories: StoreProductCategory[],
): string[] {
  if (!categoryHandle) return []
  const matched = categories.find((c) => c.handle === categoryHandle)
  return matched ? [matched.id] : []
}

export default async function ShopPage(props: {
  searchParams: Promise<{ category?: string; page?: string }>
}) {
  const searchParams = await props.searchParams
  const categoryHandle = searchParams.category
  const currentPage = Math.max(1, Number(searchParams.page) || 1)

  const { product_categories } = await listCategories()
  const categoryIds = resolveCategoryIds(categoryHandle, product_categories)

  const { products, count } = await listProducts({
    limit: PRODUCTS_PER_PAGE,
    offset: (currentPage - 1) * PRODUCTS_PER_PAGE,
    category_id: categoryIds.length > 0 ? categoryIds : undefined,
  })

  const totalPages = Math.ceil(count / PRODUCTS_PER_PAGE)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl text-slate">
          {categoryHandle
            ? product_categories.find((c) => c.handle === categoryHandle)?.name ?? "Shop"
            : "All Products"}
        </h1>
        <p className="mt-2 text-slate-soft">
          {count} product{count !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <CategoryFilter
            categories={product_categories}
            selected={categoryIds}
          />
        </aside>

        <div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-muted">No products found in this category.</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/shop"
                searchParams={
                  categoryHandle ? { category: categoryHandle } : {}
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
