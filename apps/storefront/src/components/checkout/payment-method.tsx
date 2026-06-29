"use client"

import type { PaymentMethod } from "@/lib/types"
import { PAYMENT_METHODS } from "@/lib/orders"
import { cn } from "@/lib/utils"

interface PaymentMethodPickerProps {
  selected: PaymentMethod
  onSelect: (method: PaymentMethod) => void
}

export function PaymentMethodPicker({ selected, onSelect }: PaymentMethodPickerProps) {
  return (
    <div className="space-y-3">
      {PAYMENT_METHODS.map((method) => (
        <label
          key={method.id}
          className={cn(
            "flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all",
            selected.id === method.id
              ? "border-sage bg-sage/5"
              : "border-stone hover:border-slate-muted"
          )}
        >
          <input
            type="radio"
            name="payment"
            value={method.id}
            checked={selected.id === method.id}
            onChange={() => onSelect(method)}
            className="sr-only"
          />
          <div
            className={cn(
              "w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0",
              selected.id === method.id ? "border-sage" : "border-stone"
            )}
          >
            {selected.id === method.id && (
              <div className="w-2 h-2 rounded-full bg-sage" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium text-slate">{method.label}</span>
            <p className="text-xs text-slate-muted mt-0.5">{method.description}</p>
          </div>
          <div className="flex-shrink-0">
            {method.type === "cod" ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/><path d="M12 2v4"/></svg>
            )}
          </div>
        </label>
      ))}
    </div>
  )
}
