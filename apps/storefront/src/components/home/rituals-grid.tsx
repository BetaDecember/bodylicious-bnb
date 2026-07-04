import { Reveal } from "@/components/motion/reveal"
import { RevealStagger } from "@/components/motion/reveal"
import { DoubleBezel } from "@/components/ui/double-bezel"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"
import type { ComponentType } from "react"

interface RitualCard {
  number: string
  title: string
  description: string
  icon: ComponentType<{ className?: string; weight?: string }> | ComponentType<any>
}

interface RitualsGridProps {
  cards: RitualCard[]
}

export function RitualsGrid({ cards }: RitualsGridProps) {
  return (
    <div className="relative">
      {/* Dashed connecting line on desktop */}
      <div className="hidden lg:block absolute top-12 left-4 right-4 h-px bg-[repeating-linear-gradient(to_right,var(--color-sage)_0,var(--color-sage)_6px,transparent_6px,transparent_12px)] opacity-20" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {cards.map((card) => (
          <DoubleBezel key={card.number} innerClassName="bg-white overflow-hidden">
            <div className="p-8 flex flex-col">
              {/* Ritual number */}
              <p className="font-heading text-4xl italic text-sage-light mb-4 leading-none">
                {card.number}
              </p>
              {/* Icon ornament */}
              <div className="w-12 h-12 rounded-2xl bg-sage/8 flex items-center justify-center mb-5">
                <card.icon className="w-6 h-6 text-sage" weight="duotone" />
              </div>
              {/* Copy */}
              <h3 className="font-heading text-xl md:text-2xl text-slate mb-3">
                {card.title}
              </h3>
              <p className="text-slate-soft leading-relaxed text-sm flex-1">
                {card.description}
              </p>
              {/* CTA */}
              <span className="inline-flex items-center gap-1 mt-6 text-xs font-semibold text-sage tracking-wider uppercase group hover:text-sage-dark transition-colors">
                Discover
                <ArrowRight className="w-3.5 h-3.5 ml-0.5 transition-transform duration-300 group-hover:translate-x-0.5" weight="bold" />
              </span>
            </div>
          </DoubleBezel>
        ))}
      </div>
    </div>
  )
}