"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ProductGalleryProps {
  images: { url: string }[]
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const hasImages = images.length > 0

  return (
    <div className="flex flex-col gap-4">
      {/* Main image — double-bezel */}
      <div className="rounded-[1.5rem] p-[3px] bg-white/60 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04]">
        <div
          className={cn(
            "relative aspect-square rounded-[calc(1.5rem-3px)] overflow-hidden bg-stone/30 cursor-zoom-in shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(0,0,0,0.02)]",
            isZoomed && "cursor-zoom-out"
          )}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          {hasImages ? (
            <Image
              src={images[activeIndex]?.url}
              alt={`${title} - image ${activeIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={cn(
                "object-cover transition-transform duration-500",
                isZoomed ? "scale-150" : "scale-100"
              )}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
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
            </div>
          )}

          {/* Image count badge */}
          {hasImages && images.length > 1 && (
            <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-slate/70 backdrop-blur-sm text-white text-xs font-medium">
              {activeIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </div>

      {/* Thumbnails — next/image */}
      {hasImages && images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveIndex(i)
                setIsZoomed(false)
              }}
              className={cn(
                "relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200",
                i === activeIndex
                  ? "border-sage ring-2 ring-sage/20"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={img.url}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
