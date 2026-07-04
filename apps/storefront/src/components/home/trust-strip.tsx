import { Reveal } from "@/components/motion/reveal"
import { Flower, Leaf, Truck, ArrowsClockwise } from "@phosphor-icons/react/dist/ssr"

const trustItems = [
  {
    icon: Leaf,
    heading: "Hand-poured in Sikkim",
    subtext: "Made in small batches, by hand.",
  },
  {
    icon: Truck,
    heading: "Free shipping over ₹999",
    subtext: "Across India, every order.",
  },
  {
    icon: Flower,
    heading: "100% natural ingredients",
    subtext: "No parabens. No synthetics.",
  },
  {
    icon: ArrowsClockwise,
    heading: "7-day returns",
    subtext: "If it doesn't suit you.",
  },
]

export function TrustStrip() {
  return (
    <section className="bg-sage/[0.03] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trustItems.map((item) => (
              <div key={item.heading} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="w-12 h-12 rounded-xl bg-sage-light/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-sage" weight="duotone" />
                </div>
                <p className="text-sm font-semibold text-slate">{item.heading}</p>
                <p className="text-xs text-slate-muted mt-1">{item.subtext}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}