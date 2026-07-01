"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"



export default function AboutPage() {
  return (
    <>
        {/* Hero */}
        <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate leading-tight">
                Born in the Mountains,
                <br />
                <span className="text-sage">Made with Care</span>
              </h1>
            </Reveal>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-lg text-slate-soft leading-relaxed">
                Bodylicious BnB was born from a simple belief: that the best care for your skin comes from nature, handled with respect. What started as a small kitchen experiment in the hills of Sikkim has grown into a workshop where every product is still made by hand, in small batches.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="font-heading text-2xl text-slate mt-14">Our Ingredients</h2>
              <p className="mt-4 text-slate-soft leading-relaxed">
                We source what we can from the land around us — wild-harvested herbs, cold-pressed oils, and botanicals that thrive in the Himalayan foothills. When we can't find it locally, we work with trusted suppliers who share our commitment to purity and sustainability.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <h2 className="font-heading text-2xl text-slate mt-14">Our Process</h2>
              <p className="mt-4 text-slate-soft leading-relaxed">
                Every bar of soap is cut and cured by hand. Every body butter is whipped to order. We don't rush the process, because we believe the time and care we put into each product is something you can feel on your skin.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <h2 className="font-heading text-2xl text-slate mt-14">Our Promise</h2>
              <p className="mt-4 text-slate-soft leading-relaxed">
                No parabens. No synthetic fragrances. No shortcuts. Just honest, effective products that are good for you and kind to the earth. Every ingredient is listed, every process is transparent, and every product is made with intention.
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-14 text-center">
              <Link href="/shop">
                <Button className="bg-sage hover:bg-sage-dark text-white px-8 py-6 text-base font-semibold rounded-full">
                  Explore Our Products
                </Button>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section className="bg-slate text-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  title: "100% Natural",
                  desc: "Every ingredient sourced from nature. No exceptions.",
                  icon: (
                    <svg className="w-8 h-8 text-sage-light" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                  ),
                },
                {
                  title: "Small Batch",
                  desc: "Made by hand, in small quantities, with care at every step.",
                  icon: (
                    <svg className="w-8 h-8 text-sage-light" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  ),
                },
                {
                  title: "Eco-Friendly",
                  desc: "Sustainable packaging and ethical sourcing, always.",
                  icon: (
                    <svg className="w-8 h-8 text-sage-light" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                  ),
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.12}>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="font-heading text-xl mb-3">{item.title}</h3>
                    <p className="text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
    </>
  )
}
