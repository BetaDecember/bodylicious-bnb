export default function CartLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-pulse">
      <div className="h-10 md:h-12 w-48 bg-stone/60 rounded mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Cart items skeleton */}
        <div className="lg:col-span-2">
          {/* Shipping progress skeleton */}
          <div className="h-16 bg-stone/40 rounded-xl mb-6" />

          {/* Item rows */}
          <div className="border-t border-stone">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="py-6 flex gap-4 border-b border-stone">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-stone/50 flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-3/4 bg-stone rounded" />
                  <div className="h-3 w-1/4 bg-stone/50 rounded" />
                  <div className="h-8 w-32 bg-stone/40 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order summary skeleton */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-stone bg-white p-6 space-y-4">
            <div className="h-5 w-32 bg-stone rounded" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="h-3 w-24 bg-stone/50 rounded" />
                <div className="h-3 w-16 bg-stone/50 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 w-24 bg-stone/50 rounded" />
                <div className="h-3 w-20 bg-stone/30 rounded" />
              </div>
            </div>
            <div className="border-t border-stone pt-4">
              <div className="flex justify-between">
                <div className="h-4 w-16 bg-stone/60 rounded" />
                <div className="h-5 w-20 bg-stone/60 rounded" />
              </div>
            </div>
            <div className="h-12 w-full bg-sage/30 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  )
}