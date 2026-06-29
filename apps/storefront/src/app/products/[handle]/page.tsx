import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { getProductByHandle, getRelatedProducts } from "@/lib/products"
import { Breadcrumb } from "@/components/shared/breadcrumb"
import { ProductGallery } from "@/components/products/product-gallery"
import { AddToCart } from "@/components/products/add-to-cart"
import { ProductCard } from "@/components/shop/product-card"

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const params = await props.params
  const product = await getProductByHandle(params.handle)
  if (!product) return {}

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
    },
  }
}

export default async function ProductPage(props: {
  params: Promise<{ handle: string }>
}) {
  const params = await props.params
  const product = await getProductByHandle(params.handle)

  if (!product) notFound()

  const category = product.categories[0]
  const related = category
    ? await getRelatedProducts(product.id, category.handle)
    : []

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Breadcrumb
          items={[
            { label: "Shop", href: "/shop" },
            ...(category
              ? [{ label: category.name, href: `/shop?category=${category.handle}` }]
              : []),
            { label: product.title },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <ProductGallery images={product.images} title={product.title} />

        <div className="flex flex-col">
          {category && (
            <Link
              href={`/shop?category=${category.handle}`}
              className="text-xs font-medium text-sage uppercase tracking-wider hover:text-sage-dark transition-colors"
            >
              {category.name}
            </Link>
          )}

          <h1 className="mt-2 font-heading text-3xl md:text-4xl text-slate leading-tight">
            {product.title}
          </h1>

          <div className="mt-6">
            <AddToCart product={product} variants={product.variants} />
          </div>

          <div className="mt-8 border-t border-stone pt-6">
            <p className="text-slate-soft leading-relaxed">
              {product.description}
            </p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-stone pt-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-muted">Handcrafted in</dt>
              <dd className="text-slate font-medium">Sikkim, India</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-muted">Paraben-free</dt>
              <dd className="text-slate font-medium">Yes</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-muted">Eco-friendly packaging</dt>
              <dd className="text-slate font-medium">Yes</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-muted">Ships from</dt>
              <dd className="text-slate font-medium">Gangtok, Sikkim</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-stone pt-16">
          <h2 className="font-heading text-2xl md:text-3xl text-slate mb-8">
            You may also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
