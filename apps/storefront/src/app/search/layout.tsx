import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Search",
  description:
    "Find your favourite bath & body products from Bodylicious BnB.",
}

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}