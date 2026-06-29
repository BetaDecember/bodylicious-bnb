"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface ProductGalleryProps {
  images: { url: string }[]
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const hasImages = images.length > 0

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square bg-stone rounded-xl overflow-hidden flex items-center justify-center">
        {hasImages ? (
          <img
            src={images[activeIndex]?.url}
            alt={`${title} - image ${activeIndex + 1}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center p-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-sage-light/40 flex items-center justify-center">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-sage">
                <path d="M16 10a4 4 0 0 1-8 0"/>
                <path d="M3.103 6.034h17.794"/>
                <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>
              </svg>
            </div>
            <p className="text-slate-muted text-sm">Product photography coming soon</p>
          </div>
        )}
      </div>

      {hasImages && images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all",
                i === activeIndex ? "border-sage" : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
