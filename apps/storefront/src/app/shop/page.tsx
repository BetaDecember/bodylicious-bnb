import type { Metadata } from "next"
import { listProducts, listCategories } from "@/lib/products"
import { ProductGrid } from "@/components/shop/product-grid"
import { CategoryFilter } from "@/components/shop/category-filter"
import { MobileCategoryFilter } from "@/components/shop/mobile-category-filter"
import { Pagination } from "@/components/shop/pagination"
import { SortSelect } from "@/components/shop/sort-select"
import { FilterChips } from "@/components/shop/filter-chips"
import { PRODUCTS_PER_PAGE } from "@/lib/constants"
import type { StoreProductCategory } from "@/lib/types"

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse handcrafted, paraben-free bath and body products from the hills of Sikkim.",
}

function resolveCategoryIds(
  categoryHandle: string | undefined,
  categories: StoreProductCategory[],
): string[] {
  if (!categoryHandle) return []
  const matched = categories.find((c) => c.handle === categoryHandle)
  return matched ? [matched.id] : []
}

export default async function ShopPage(props: {
  searchParams: Promise<{ category?: string; page?: string; sort?: string }>
}) {
  const searchParams = await props.searchParams
  const categoryHandle = searchParams.category
  const currentPage = Math.max(1, Number(searchParams.page) || 1)
  const sort = searchParams.sort || ""

  const { product_categories } = await listCategories()
  const categoryIds = resolveCategoryIds(categoryHandle, product_categories)

  const { products, count } = await listProducts({
    limit: PRODUCTS_PER_PAGE,
    offset: (currentPage - 1) * PRODUCTS_PER_PAGE,
    category_id: categoryIds.length > 0 ? categoryIds : undefined,
    order: sort || undefined,
  })

  const totalPages = Math.ceil(count / PRODUCTS_PER_PAGE)
  const activeCategoryName = categoryHandle
    ? product_categories.find((c) => c.handle === categoryHandle)?.name
    : undefined

  const baseSearchParams: Record<string, string> = {}
  if (categoryHandle) baseSearchParams.category = categoryHandle
  if (sort) baseSearchParams.sort = sort

  return (
    <>
      <div className="relative bg-gradient-to-b from-stone/60 to-oatmeal py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232C302E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-page-in">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate">
            {activeCategoryName ?? "All Products"}
          </h1>
          <p className="mt-3 text-slate-soft text-lg">
            {count} product{count !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
            <CategoryFilter
              categories={product_categories}
              selected={categoryIds}
            />
          </aside>

          <div>
            {/* Toolbar: mobile filter + sort + active filter chips */}
            <div className="flex items-center justify-between mb-6">
              <MobileCategoryFilter
                categories={product_categories}
                selected={categoryIds}
                categoryHandle={categoryHandle}
              />
              <SortSelect currentSort={sort} searchParams={baseSearchParams} />
            </div>

            <FilterChips categoryHandle={categoryHandle} categoryName={activeCategoryName} />

            <div className="mt-6">
              <ProductGrid products={products} />

              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    basePath="/shop"
                    searchParams={baseSearchParams}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}