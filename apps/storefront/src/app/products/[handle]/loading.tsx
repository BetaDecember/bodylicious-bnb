export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-pulse">
        {/* Breadcrumb skeleton */}
        <div className="flex gap-2 mb-6">
          <div className="h-4 w-12 bg-stone rounded" />
          <div className="h-4 w-4 bg-stone/30 rounded" />
          <div className="h-4 w-24 bg-stone rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery skeleton */}
          <div className="space-y-4">
            <div className="aspect-square bg-stone/50 rounded-2xl" />
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-16 h-16 bg-stone/50 rounded-xl" />
              ))}
            </div>
          </div>

          {/* Info skeleton */}
          <div className="space-y-6">
            <div className="h-4 w-20 bg-stone/50 rounded" />
            <div className="h-10 w-3/4 bg-stone rounded" />
            <div className="h-12 w-32 bg-stone rounded-full" />
            <div className="space-y-3 pt-6 border-t border-stone">
              <div className="h-4 w-full bg-stone/50 rounded" />
              <div className="h-4 w-5/6 bg-stone/50 rounded" />
              <div className="h-4 w-4/6 bg-stone/50 rounded" />
            </div>
            <div className="space-y-3 pt-6 border-t border-stone">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 w-24 bg-stone/50 rounded" />
                  <div className="h-4 w-20 bg-stone/50 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
