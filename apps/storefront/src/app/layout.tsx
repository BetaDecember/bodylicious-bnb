import type { Metadata } from "next"
import { Inter, Fraunces } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://storefront-omega-lake.vercel.app"),
  title: {
    default: "Bodylicious BnB — Foraged, milled, and mountain-poured.",
    template: "%s — Bodylicious BnB",
  },
  description:
    "Handcrafted, paraben-free, eco-friendly bath and body products from the hills of Sikkim.",
  openGraph: {
    siteName: "Bodylicious BnB",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-oatmeal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
