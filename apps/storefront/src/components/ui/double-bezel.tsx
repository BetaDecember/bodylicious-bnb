import { cn } from "@/lib/utils"
import { type ReactNode } from "react"

interface DoubleBezelProps {
  children: ReactNode
  className?: string
  innerClassName?: string
  as?: "div" | "article" | "li"
}

export function DoubleBezel({
  children,
  className,
  innerClassName,
  as: Tag = "div",
}: DoubleBezelProps) {
  return (
    <Tag
      className={cn(
        "rounded-[1.5rem] p-[3px] bg-white/60 ring-1 ring-black/[0.04] shadow-xl shadow-slate/[0.04]",
        "transition-all duration-500",
        className
      )}
    >
      <div
        className={cn(
          "rounded-[calc(1.5rem-3px)] h-full",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(0,0,0,0.02)]",
          innerClassName
        )}
      >
        {children}
      </div>
    </Tag>
  )
}
