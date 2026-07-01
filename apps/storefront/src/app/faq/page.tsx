"use client"

import { useState, useRef, useEffect } from "react"
import { CaretDown } from "@phosphor-icons/react/dist/ssr"
import { cn } from "@/lib/utils"
import Link from "next/link"



const faqs = [
  {
    q: "Are your products really natural?",
    a: "Yes. Every product is made with 100% natural ingredients — no parabens, no synthetic fragrances, no artificial colors. Each ingredient is listed on the product page.",
  },
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 5–7 business days. Express shipping delivers within 2–3 business days. We ship across India.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 7 days of delivery for unopened products. If a product arrives damaged, we'll replace it free of charge. See our Shipping & Returns page for details.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we only ship within India. We're working on expanding to more countries in the future.",
  },
  {
    q: "Are your products tested on animals?",
    a: "Never. All our products are cruelty-free and vegan-friendly.",
  },
  {
    q: "Can I subscribe to receive products regularly?",
    a: "Yes! We offer monthly and bi-monthly subscriptions for our soaps, body butters, and hair care products. You can save 10% on every subscription order.",
  },
  {
    q: "How should I store body butter?",
    a: "Store in a cool, dry place away from direct sunlight. Body butter is most effective when applied to slightly damp skin after a shower.",
  },
  {
    q: "Do you offer gift wrapping?",
    a: "Yes, we offer eco-friendly gift wrapping for all orders. You can select this option at checkout.",
  },
]

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number]
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight)
    }
  }, [isOpen])

  return (
    <div className="border border-stone rounded-xl overflow-hidden bg-white">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-stone/30 transition-colors"
      >
        <span className="font-heading text-slate pr-4">{faq.q}</span>
        <CaretDown
          className={cn(
            "h-5 w-5 text-sage shrink-0 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        style={{ maxHeight: isOpen ? height : 0 }}
        className="overflow-hidden transition-all duration-300"
      >
        <div ref={contentRef} className="px-6 pb-5">
          <p className="text-slate-soft leading-relaxed">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
        <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium text-sage tracking-widest uppercase mb-4">
              Help Center
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate leading-tight">
              Frequently Asked
              <br />
              <span className="text-sage">Questions</span>
            </h1>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  faq={faq}
                  isOpen={open === i}
                  onToggle={() => setOpen(open === i ? null : i)}
                />
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-slate-soft mb-4">Still have questions?</p>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold border-2 border-sage/20 text-sage hover:bg-sage/5 hover:border-sage/30 rounded-lg transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
    </>
  )
}
