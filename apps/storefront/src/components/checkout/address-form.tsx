"use client"

import { useState } from "react"
import type { Address } from "@/lib/types"
import { INDIAN_STATES } from "@/lib/orders"

interface AddressFormProps {
  onSubmit: (address: Address) => void
  initialData?: Address
}

interface FormErrors {
  fullName?: string
  phone?: string
  email?: string
  addressLine1?: string
  city?: string
  state?: string
  pinCode?: string
}

function validate(data: Address): FormErrors {
  const errors: FormErrors = {}

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Name must be at least 2 characters"
  }

  if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone)) {
    errors.phone = "Enter a valid 10-digit Indian phone number"
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address"
  }

  if (!data.addressLine1 || data.addressLine1.trim().length < 5) {
    errors.addressLine1 = "Enter a valid address"
  }

  if (!data.city || data.city.trim().length < 2) {
    errors.city = "Enter a valid city"
  }

  if (!data.state) {
    errors.state = "Select a state"
  }

  if (!data.pinCode || !/^\d{6}$/.test(data.pinCode)) {
    errors.pinCode = "Enter a valid 6-digit PIN code"
  }

  return errors
}

export function AddressForm({ onSubmit, initialData }: AddressFormProps) {
  const [data, setData] = useState<Address>(
    initialData ?? {
      fullName: "",
      phone: "",
      email: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pinCode: "",
    }
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleChange = (field: keyof Address, value: string) => {
    const next = { ...data, [field]: value }
    setData(next)
    if (touched[field]) {
      const errs = validate(next)
      setErrors((prev) => ({ ...prev, [field]: errs[field as keyof FormErrors] }))
    }
  }

  const handleBlur = (field: keyof Address) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const errs = validate(data)
    setErrors({ [field]: errs[field as keyof FormErrors] })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(data)
    setErrors(errs)
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      addressLine1: true,
      city: true,
      state: true,
      pinCode: true,
    })
    if (Object.keys(errs).length === 0) {
      onSubmit(data)
    }
  }

  const inputClass = (field: keyof Address) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-colors ${
      errors[field as keyof FormErrors] && touched[field] ? "border-clay" : "border-stone"
    }`

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-slate mb-1.5">
          Full Name *
        </label>
        <input
          id="fullName"
          type="text"
          value={data.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          className={inputClass("fullName")}
          placeholder="Priya Sharma"
        />
        {errors.fullName && touched.fullName && (
          <p className="mt-1 text-xs text-clay">{errors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate mb-1.5">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            maxLength={10}
            value={data.phone}
            onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
            onBlur={() => handleBlur("phone")}
            className={inputClass("phone")}
            placeholder="9876543210"
          />
          {errors.phone && touched.phone && (
            <p className="mt-1 text-xs text-clay">{errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate mb-1.5">
            Email *
          </label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            className={inputClass("email")}
            placeholder="priya@example.com"
          />
          {errors.email && touched.email && (
            <p className="mt-1 text-xs text-clay">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="addressLine1" className="block text-sm font-medium text-slate mb-1.5">
          Address Line 1 *
        </label>
        <input
          id="addressLine1"
          type="text"
          value={data.addressLine1}
          onChange={(e) => handleChange("addressLine1", e.target.value)}
          onBlur={() => handleBlur("addressLine1")}
          className={inputClass("addressLine1")}
          placeholder="House/Flat no., Building, Street"
        />
        {errors.addressLine1 && touched.addressLine1 && (
          <p className="mt-1 text-xs text-clay">{errors.addressLine1}</p>
        )}
      </div>

      <div>
        <label htmlFor="addressLine2" className="block text-sm font-medium text-slate mb-1.5">
          Address Line 2
        </label>
        <input
          id="addressLine2"
          type="text"
          value={data.addressLine2}
          onChange={(e) => handleChange("addressLine2", e.target.value)}
          className={inputClass("addressLine2")}
          placeholder="Landmark, Area (optional)"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <label htmlFor="city" className="block text-sm font-medium text-slate mb-1.5">
            City *
          </label>
          <input
            id="city"
            type="text"
            value={data.city}
            onChange={(e) => handleChange("city", e.target.value)}
            onBlur={() => handleBlur("city")}
            className={inputClass("city")}
            placeholder="Gangtok"
          />
          {errors.city && touched.city && (
            <p className="mt-1 text-xs text-clay">{errors.city}</p>
          )}
        </div>
        <div>
          <label htmlFor="state" className="block text-sm font-medium text-slate mb-1.5">
            State *
          </label>
          <select
            id="state"
            value={data.state}
            onChange={(e) => handleChange("state", e.target.value)}
            onBlur={() => handleBlur("state")}
            className={inputClass("state")}
          >
            <option value="">Select state</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.state && touched.state && (
            <p className="mt-1 text-xs text-clay">{errors.state}</p>
          )}
        </div>
        <div>
          <label htmlFor="pinCode" className="block text-sm font-medium text-slate mb-1.5">
            PIN Code *
          </label>
          <input
            id="pinCode"
            type="text"
            maxLength={6}
            value={data.pinCode}
            onChange={(e) => handleChange("pinCode", e.target.value.replace(/\D/g, "").slice(0, 6))}
            onBlur={() => handleBlur("pinCode")}
            className={inputClass("pinCode")}
            placeholder="737101"
          />
          {errors.pinCode && touched.pinCode && (
            <p className="mt-1 text-xs text-clay">{errors.pinCode}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto rounded-lg bg-sage hover:bg-sage-dark text-white font-medium px-8 py-3 text-sm transition-colors"
      >
        Continue to Shipping
      </button>
    </form>
  )
}
