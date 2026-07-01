import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Bodylicious BnB products, shipping, returns, and more.",
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}