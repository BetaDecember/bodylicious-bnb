"use client"

import { useState } from "react"
import { toast } from "sonner"
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr"

export function FooterNewsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || status === "loading") return
    setStatus("loading")
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error("Failed")
      setStatus("success")
      setEmail("")
      toast.success("You're on the list!", {
        description: "Welcome to the Bodylicious community.",
      })
    } catch {
      toast.error("Something went wrong", {
        description: "Please try again.",
      })
      setStatus("idle")
    }
  }

  if (status === "success") {
    return (
      <p className="text-sm text-sage-light">Thank you! You&apos;re on the list.</p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        className="flex-1 px-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="px-4 py-2.5 bg-sage hover:bg-sage-light text-white text-sm font-medium rounded-full transition-colors duration-300 disabled:opacity-50 flex items-center gap-2"
      >
        <PaperPlaneTilt className="w-4 h-4" weight="bold" />
        <span className="hidden sm:inline">Subscribe</span>
      </button>
    </form>
  )
}
