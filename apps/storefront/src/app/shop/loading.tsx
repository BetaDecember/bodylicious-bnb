export default function ShopLoading() {
  return (
    <>
      {/* Hero header skeleton */}
      <div className="bg-gradient-to-b from-stone/60 to-oatmeal py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-pulse">
          <div className="h-10 md:h-12 w-48 bg-stone/60 rounded" />
          <div className="h-5 w-32 bg-stone/40 rounded mt-4" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          {/* Sidebar skeleton */}
          <div className="hidden lg:block space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-8 bg-stone rounded-full" />
            ))}
          </div>

          {/* Product grid skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-stone/50">
                <div className="aspect-[4/5] bg-stone/50" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-16 bg-stone/50 rounded" />
                  <div className="h-5 w-3/4 bg-stone rounded" />
                  <div className="h-4 w-20 bg-stone/50 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
