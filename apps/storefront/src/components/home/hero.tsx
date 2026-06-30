"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { ArrowRight, Leaf } from "@phosphor-icons/react/dist/ssr"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-oatmeal min-h-[90vh] flex items-center"
    >
      {/* Background gradient — subtle warm wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-oatmeal via-stone/30 to-sage-light/10" />

      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-stone to-transparent opacity-40 hidden lg:block" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Content — spans 5 cols on lg */}
          <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-5">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage/10 text-sage text-xs font-semibold tracking-wider uppercase mb-8">
                <Leaf className="w-3.5 h-3.5" weight="fill" />
                Himalayan Botanicals
              </span>
            </motion.div>

            {/* Headline — oversized display type */}
            <motion.h1
              initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] text-slate leading-[1.02] tracking-tight"
            >
              Foraged, milled,{" "}
              <br className="hidden sm:block" />
              and{" "}
              <span className="text-sage italic">mountain-poured.</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-lg md:text-xl text-slate-soft leading-relaxed max-w-md"
            >
              Small-batch bath and body care from the hills of Sikkim.
              Paraben-free, eco-friendly, made with intent.
            </motion.p>

            {/* CTAs — magnetic hover */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold bg-sage hover:bg-sage-dark text-white transition-all duration-300 hover:shadow-lg hover:shadow-sage/25 active:scale-[0.98]"
              >
                Shop the Collection
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  weight="bold"
                />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold border-2 border-slate/15 text-slate hover:bg-stone/40 hover:border-slate/25 transition-all duration-300 active:scale-[0.98]"
              >
                Our Story
              </Link>
            </motion.div>

            {/* Mobile hero image — shown below CTAs on small screens */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 lg:hidden"
            >
              <div className="rounded-[1.5rem] p-[3px] bg-white/50 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.06]">
                <div className="rounded-[calc(1.5rem-3px)] overflow-hidden bg-stone/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <Image
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop&q=80"
                    alt="Natural bath and body products"
                    width={800}
                    height={600}
                    className="w-full h-[280px] sm:h-[340px] object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image — spans 7 cols on lg (desktop only) */}
          <motion.div
            style={{ y: imageY }}
            className="relative hidden lg:block lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Double-bezel card — outer shell */}
              <div className="rounded-[1.5rem] p-[3px] bg-white/50 ring-1 ring-black/[0.04] shadow-2xl shadow-slate/[0.06]">
                {/* Inner core */}
                <div className="rounded-[calc(1.5rem-3px)] overflow-hidden bg-stone/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1px_0_rgba(0,0,0,0.03)]">
                  <Image
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=1000&fit=crop&q=80"
                    alt="Natural bath and body products arranged on a wooden surface with botanicals"
                    width={800}
                    height={1000}
                    className="w-full h-[480px] lg:h-[620px] object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Floating accent card — top right */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-4 -right-4 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl shadow-sage/10 border border-stone/40 px-5 py-4"
              >
                <p className="text-xs font-semibold text-sage tracking-wider uppercase">
                  100% Natural
                </p>
                <p className="text-sm text-slate-soft mt-1">
                  No parabens, no synthetics
                </p>
              </motion.div>

              {/* Floating accent card — bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-6 -left-6 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl shadow-clay/10 border border-stone/40 px-5 py-4"
              >
                <p className="text-xs font-semibold text-clay tracking-wider uppercase">
                  Small Batch
                </p>
                <p className="text-sm text-slate-soft mt-1">
                  Made in Sikkim, India
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Grain overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-repeat" />
    </section>
  )
}
