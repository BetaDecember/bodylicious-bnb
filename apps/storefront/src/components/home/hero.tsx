"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { ArrowRight, Leaf, CaretDown } from "@phosphor-icons/react/dist/ssr"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-oatmeal min-h-[100svh] flex items-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-oatmeal via-stone/30 to-sage-light/10" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-stone to-transparent opacity-30 hidden lg:block" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* ─── TEXT COLUMN ─── */}
          <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-5">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage/10 ring-1 ring-sage/15 text-sage text-xs font-semibold tracking-wider uppercase mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
                <Leaf className="w-3.5 h-3.5" weight="fill" />
                Himalayan Botanicals
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-[6rem] text-slate leading-[0.98] tracking-[-0.025em] text-balance"
            >
              Foraged, milled,{" "}
              <br className="hidden sm:block" />
              and{" "}
              <span className="text-sage italic">mountain&ndash;poured.</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 text-lg md:text-xl text-slate-soft leading-relaxed max-w-md"
            >
              Small-batch bath and body care from the hills of Sikkim.
              Paraben-free, eco-friendly, made with intent.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-col sm:flex-row gap-4 items-start"
            >
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold bg-sage hover:bg-sage-dark text-white transition-all duration-300 hover:shadow-lg hover:shadow-sage/25 active:scale-[0.98] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-oatmeal"
              >
                Shop the Collection
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  weight="bold"
                />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold border-2 border-slate/12 text-slate hover:bg-stone/30 hover:border-slate/20 transition-all duration-300 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-oatmeal"
              >
                Our Story
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-muted hover:text-sage transition-colors hidden sm:inline-flex pt-1"
              >
                Browse the ritual
                <ArrowRight className="w-3.5 h-3.5 ml-0.5 transition-transform duration-300 group-hover:translate-x-1" weight="bold" />
              </Link>
            </motion.div>

            {/* ─── Mobile hero image ─── */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 lg:hidden"
            >
              <div className="rounded-[1.5rem] p-[3px] bg-white/50 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.06]">
                <div className="rounded-[calc(1.5rem-3px)] overflow-hidden bg-stone/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <Image
                    src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=600&fit=crop&q=85"
                    alt="Handcrafted bar soaps with Himalayan lavender, on a natural wood surface"
                    width={800}
                    height={600}
                    className="w-full h-[280px] sm:h-[360px] object-cover"
                    priority
                    fetchPriority="high"
                  />
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* ─── DESKTOP HERO IMAGE ─── */}
          <motion.div
            style={{ y: imageY }}
            className="relative hidden lg:block lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.0, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="rounded-[1.5rem] p-[3px] bg-white/50 ring-1 ring-black/[0.04] shadow-2xl shadow-slate/[0.06]">
                <div className="rounded-[calc(1.5rem-3px)] overflow-hidden bg-stone/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1px_0_rgba(0,0,0,0.03)]">
                  <Image
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=1000&fit=crop&q=85"
                    alt="Hand holding artisanal bar soap on a textured wooden surface, Himalayan botanicals scattered around"
                    width={800}
                    height={1000}
                    className="w-full h-[480px] lg:h-[620px] object-cover"
                    priority
                    fetchPriority="high"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* ─── SCROLL INDICATOR ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-xs text-slate-muted/50"
      >
        <span className="tracking-widest uppercase font-medium">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <CaretDown className="w-4 h-4" weight="bold" />
        </motion.span>
      </motion.div>

    </section>
  )
}