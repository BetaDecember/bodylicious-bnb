"use client"

import Link from "next/link"
import Image from "next/image"
import { Hero } from "@/components/home/hero"
import { NewsletterForm } from "@/components/home/newsletter-form"
import { JSONLd } from "@/components/seo/json-ld"
import { Reveal } from "@/components/motion/reveal"
import { DoubleBezel } from "@/components/ui/double-bezel"
import { ArrowRight, Leaf, Mountains, Recycle } from "@phosphor-icons/react/dist/ssr"

export default function Home() {
  return (
    <>
      <JSONLd type="website" />
      <JSONLd type="organization" />
      <Hero />

      {/* ─── Featured Collections — Asymmetric Bento Grid ─── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-16">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate">
              Our Collections
            </h2>
            <p className="mt-4 text-slate-soft max-w-lg text-lg">
              Every product is thoughtfully crafted with natural ingredients, in small batches.
            </p>
          </Reveal>

          {/* Bento grid: 1 large + 2 stacked */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Large card — Bar Soaps (spans 3 cols) */}
            <Reveal className="lg:col-span-3" delay={0}>
              <Link
                href="/shop?category=bar-soaps"
                className="group relative block h-[420px] lg:h-[480px] rounded-[1.75rem] overflow-hidden bg-stone/40 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04] transition-all duration-500 hover:shadow-2xl hover:shadow-sage/10 hover:-translate-y-1 card-noise"
              >
                <Image
                  src="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=800&h=600&fit=crop&q=80"
                  alt="Handcrafted bar soaps with botanical ingredients"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate/80 via-slate/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <span className="text-xs font-semibold text-sage-light tracking-wider uppercase">
                    5 Products
                  </span>
                  <h3 className="font-heading text-3xl md:text-4xl text-white mt-2">
                    Bar Soaps
                  </h3>
                  <p className="mt-3 text-sm text-white/70 max-w-sm">
                    Gentle, nourishing, and naturally scented with Himalayan botanicals.
                  </p>
                  <span className="inline-flex items-center mt-5 text-sm font-medium text-white group-hover:text-sage-light transition-colors duration-300">
                    Shop now
                    <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" weight="bold" />
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* Stacked cards — Body Butters + Gift Sets */}
            <div className="lg:col-span-2 grid grid-rows-2 gap-5">
              <Reveal delay={0.1}>
                <Link
                  href="/shop?category=body-butters"
                  className="group relative block h-[228px] lg:h-full rounded-[1.75rem] overflow-hidden bg-stone/40 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04] transition-all duration-500 hover:shadow-2xl hover:shadow-sage/10 hover:-translate-y-1 card-noise"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?w=600&h=400&fit=crop&q=80"
                    alt="Rich body butters in ceramic jars"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate/70 via-slate/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs font-semibold text-sage-light tracking-wider uppercase">
                      3 Products
                    </span>
                    <h3 className="font-heading text-2xl text-white mt-1">
                      Body Butters
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      Deep moisture from shea and cocoa
                    </p>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.2}>
                <Link
                  href="/shop?category=gift-sets"
                  className="group relative block h-[228px] lg:h-full rounded-[1.75rem] overflow-hidden bg-stone/40 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04] transition-all duration-500 hover:shadow-2xl hover:shadow-sage/10 hover:-translate-y-1 card-noise"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&h=400&fit=crop&q=80"
                    alt="Curated gift sets in reusable packaging"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate/70 via-slate/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs font-semibold text-sage-light tracking-wider uppercase">
                      3 Products
                    </span>
                    <h3 className="font-heading text-2xl text-white mt-1">
                      Gift Sets
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      Curated collections in reusable packaging
                    </p>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ─── Brand Story — Editorial Split ─── */}
      <section className="bg-slate text-white py-28 md:py-40 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left — Pull quote + text */}
            <Reveal>
              <span className="text-xs font-semibold text-sage-light tracking-wider uppercase">
                Our Story
              </span>
              {/* Oversized pull quote */}
              <blockquote className="mt-6 font-heading text-3xl md:text-4xl lg:text-5xl text-white leading-[1.15] tracking-tight italic">
                &ldquo;Every bar, every butter, every bottle carries the spirit of our mountain home.&rdquo;
              </blockquote>
              <p className="mt-8 text-lg text-white/60 leading-relaxed max-w-lg">
                We forage what we can, mill what we need, and pour every batch by hand.
                No shortcuts, no synthetics &mdash; just honest care for your skin and the earth.
              </p>
              <p className="mt-4 text-lg text-white/60 leading-relaxed max-w-lg">
                Nestled in the Eastern Himalayas, our workshop is surrounded by the nature
                that inspires everything we make. From wild-foraged herbs to cold-pressed oils,
                every ingredient has a story.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center mt-10 px-8 py-4 text-sm font-semibold border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/30 rounded-full transition-all duration-300 active:scale-[0.98] group"
              >
                Read our story
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" weight="bold" />
              </Link>
            </Reveal>

            {/* Right — Image with double-bezel */}
            <Reveal delay={0.15}>
              <div className="rounded-[2rem] p-[3px] bg-white/10 ring-1 ring-white/[0.08] shadow-2xl shadow-black/20">
                <div className="rounded-[calc(2rem-3px)] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <Image
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=700&h=900&fit=crop&q=80"
                    alt="Artisan crafting natural soap in a mountain workshop"
                    width={700}
                    height={900}
                    className="w-full h-[400px] lg:h-[520px] object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ─── Why Choose Us — Zigzag Layout ─── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-20">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate">
              Why Bodylicious
            </h2>
          </Reveal>

          <div className="space-y-20 lg:space-y-28">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={0.1}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    index % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image side */}
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <DoubleBezel
                      innerClassName="bg-stone/30 overflow-hidden"
                    >
                      <div className="relative h-[300px] lg:h-[360px]">
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </DoubleBezel>
                  </div>

                  {/* Text side */}
                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="w-14 h-14 rounded-2xl bg-sage/10 flex items-center justify-center mb-6">
                      <feature.icon className="w-7 h-7 text-sage" weight="duotone" />
                    </div>
                    <h3 className="font-heading text-2xl md:text-3xl text-slate mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-slate-soft leading-relaxed text-lg max-w-md">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ─── Newsletter — Full-Bleed ─── */}
      <section className="relative bg-stone/40 py-28 md:py-36 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232C302E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-heading text-4xl md:text-5xl text-slate">
              Notes from the Workshop
            </h2>
            <p className="mt-5 text-slate-soft max-w-lg mx-auto text-lg">
              Get 10% off your first order. New products, ingredient deep-dives, and workshop stories.
            </p>

            {/* Double-bezel newsletter input */}
            <div className="mt-10 max-w-xl mx-auto">
              <DoubleBezel innerClassName="bg-white/80 p-2">
                <NewsletterForm />
              </DoubleBezel>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

const features = [
  {
    title: "100% Natural Ingredients",
    description:
      "Every ingredient is sourced from nature. No parabens, no synthetics, no compromises. We believe in the power of what the earth provides.",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=700&h=500&fit=crop&q=80",
  },
  {
    title: "Handcrafted in Sikkim",
    description:
      "Made in small batches in our workshop, surrounded by the mountains we call home. Each product is poured by hand with care and intention.",
    icon: Mountains,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&h=500&fit=crop&q=80",
  },
  {
    title: "Eco-Friendly & Sustainable",
    description:
      "Sustainable packaging, ethical sourcing, and a commitment to leaving the earth better than we found it. Beauty without the footprint.",
    icon: Recycle,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&h=500&fit=crop&q=80",
  },
]
