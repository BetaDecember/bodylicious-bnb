import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Learn about Bodylicious BnB shipping times, return policies, and order tracking.",
}

export default function ShippingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}