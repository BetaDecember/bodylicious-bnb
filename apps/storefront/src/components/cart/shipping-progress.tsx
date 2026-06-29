interface ShippingProgressProps {
  subtotal: number
  currencyCode: string
  freeShippingThreshold: number
}

export function ShippingProgress({ subtotal, currencyCode, freeShippingThreshold }: ShippingProgressProps) {
  const remaining = freeShippingThreshold - subtotal
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100)
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  })

  return (
    <div className="rounded-lg bg-sage-light/30 border border-sage/20 px-4 py-3">
      {remaining > 0 ? (
        <p className="text-sm text-slate">
          Add <span className="font-semibold text-sage">{formatter.format(remaining)}</span> more for free shipping!
        </p>
      ) : (
        <p className="text-sm text-sage font-medium">You qualify for free shipping!</p>
      )}
      <div className="mt-2 h-1.5 bg-stone rounded-full overflow-hidden">
        <div
          className="h-full bg-sage rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
