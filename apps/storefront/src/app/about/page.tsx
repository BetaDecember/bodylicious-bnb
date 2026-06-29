import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Bodylicious BnB — handcrafted bath and body products from the hills of Sikkim.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-heading text-3xl md:text-4xl text-slate">About Bodylicious BnB</h1>
        <p className="mt-6 text-lg text-slate-soft leading-relaxed">
          Foraged, milled, and mountain-poured in the hills of Sikkim.
        </p>
        <p className="mt-4 text-slate-muted">
          Coming soon.
        </p>
      </div>
    </div>
  )
}
