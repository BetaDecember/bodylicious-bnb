export default function CheckoutLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-pulse">
      <div className="h-10 md:h-12 w-40 bg-stone/60 rounded mb-2" />
      <div className="h-4 w-32 bg-stone/40 rounded mb-8" />

      {/* Progress steps skeleton */}
      <div className="flex items-center gap-4 mb-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            {i > 0 && <div className="w-8 h-px bg-stone" />}
            <div className="w-6 h-6 rounded-full bg-stone/60" />
            <div className="h-3 w-16 bg-stone/40 rounded hidden sm:block" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Form skeleton */}
        <div className="lg:col-span-2">
          <div className="h-6 w-48 bg-stone/60 rounded mb-4" />
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-12 bg-stone/40 rounded-lg" />
              <div className="h-12 bg-stone/40 rounded-lg" />
            </div>
            <div className="h-12 bg-stone/40 rounded-lg" />
            <div className="h-12 bg-stone/40 rounded-lg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-12 bg-stone/40 rounded-lg" />
              <div className="h-12 bg-stone/40 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-12 bg-stone/40 rounded-lg" />
              <div className="h-12 bg-stone/40 rounded-lg" />
            </div>
          </div>
        </div>

        {/* Order summary skeleton */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-stone bg-white p-6 space-y-4">
            <div className="h-5 w-32 bg-stone rounded" />
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-stone/50" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-3/4 bg-stone/60 rounded" />
                    <div className="h-3 w-1/4 bg-stone/40 rounded" />
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-stone pt-4 space-y-3">
              <div className="flex justify-between">
                <div className="h-3 w-24 bg-stone/50 rounded" />
                <div className="h-3 w-16 bg-stone/50 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 w-20 bg-stone/50 rounded" />
                <div className="h-3 w-16 bg-stone/50 rounded" />
              </div>
              <div className="flex justify-between border-t border-stone pt-3">
                <div className="h-4 w-12 bg-stone/60 rounded" />
                <div className="h-5 w-20 bg-stone/60 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}