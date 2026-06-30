"use client"

import { usePathname } from "next/navigation"

interface JSONLdProps {
  type: "website" | "product" | "organization" | "breadcrumb"
  data?: Record<string, unknown>
}

export function JSONLd({ type, data }: JSONLdProps) {
  const pathname = usePathname()
  const baseUrl = "https://storefront-omega-lake.vercel.app"

  let jsonLd: Record<string, unknown> = {}

  if (type === "website") {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Bodylicious BnB",
      url: baseUrl,
      description: "Handcrafted, paraben-free, eco-friendly bath and body products from the hills of Sikkim.",
      publisher: {
        "@type": "Organization",
        name: "Bodylicious BnB",
        url: baseUrl,
      },
    }
  } else if (type === "organization") {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Bodylicious BnB",
      url: baseUrl,
      description: "Handcrafted, paraben-free, and eco-friendly bath & body products made in the hills of Sikkim.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gangtok",
        addressRegion: "Sikkim",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@bodyliciousbnb.in",
        contactType: "customer service",
      },
    }
  } else if (type === "product" && data) {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      ...data,
    }
  } else if (type === "breadcrumb" && data) {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: data.items,
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
