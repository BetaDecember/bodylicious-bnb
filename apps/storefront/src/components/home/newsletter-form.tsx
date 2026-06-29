"use client"

import { FormEvent, useState } from "react"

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
    <form onSubmit={handleSubmit} className="mt-6 max-w-md mx-auto flex gap-3">
      {status === "success" ? (
        <p className="text-sm text-sage font-medium w-full">{message}</p>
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
            className="flex-1 px-4 py-2.5 rounded-md border border-input bg-white text-sm text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-5 py-2.5 rounded-md bg-sage hover:bg-sage-dark disabled:opacity-50 text-white text-sm font-medium transition-colors"
          >
            {status === "loading" ? "Sending..." : "Subscribe"}
          </button>
        </>
      )}
      {status === "error" && (
        <p className="text-sm text-clay mt-2 w-full">{message}</p>
      )}
    </form>
  )
}
