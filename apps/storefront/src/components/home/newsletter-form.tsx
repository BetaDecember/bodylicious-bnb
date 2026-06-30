"use client"

import { FormEvent, useState } from "react"
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr"

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus("loading")

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error)
      }

      setStatus("success")
      setMessage("Check your email to confirm!")
      setEmail("")
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Something went wrong")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      {status === "success" ? (
        <p className="text-sm text-sage font-medium w-full py-3">{message}</p>
      ) : (
        <>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="flex-1 px-5 py-3 rounded-xl border border-stone/60 bg-white/90 text-sm text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/40 transition-all"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sage hover:bg-sage-dark disabled:opacity-50 text-white text-sm font-medium transition-all duration-300 hover:shadow-md hover:shadow-sage/20 active:scale-[0.98]"
          >
            {status === "loading" ? (
              "Sending..."
            ) : (
              <>
                Subscribe
                <PaperPlaneTilt className="w-4 h-4" weight="fill" />
              </>
            )}
          </button>
        </>
      )}
      {status === "error" && (
        <p className="text-sm text-clay mt-1 w-full">{message}</p>
      )}
    </form>
  )
}
