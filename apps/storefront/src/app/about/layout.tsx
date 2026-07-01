import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Foraged, milled, and mountain-poured — discover the story behind Bodylicious BnB, born in the Eastern Himalayas.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}