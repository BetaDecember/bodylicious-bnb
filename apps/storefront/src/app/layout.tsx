import type { Metadata } from "next"
import { DM_Sans, Fraunces } from "next/font/google"
import "./globals.css"
import { CartShell } from "@/components/cart/cart-shell"
import { Toaster } from "sonner"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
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
      className={`${dmSans.variable} ${fraunces.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-oatmeal">
        <CartShell>
          {children}
        </CartShell>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#FAF8F5",
              border: "1px solid #E8E5E0",
              color: "#2C302E",
              fontFamily: "var(--font-sans)",
            },
          }}
          richColors
          closeButton
        />
      </body>
    </html>
  )
}
