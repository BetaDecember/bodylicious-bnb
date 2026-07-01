"use client"

import { useState } from "react"
import { Reveal } from "@/components/motion/reveal"
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr"



export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("loading")
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000))
    setStatus("success")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <>
      <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-sage tracking-widest uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate leading-tight">
            We&apos;d Love to
            <br />
            <span className="text-sage">Hear from You</span>
          </h1>
          <p className="mt-6 text-slate-soft max-w-lg mx-auto text-lg">
            Questions, feedback, or just want to say hello? Drop us a message.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {status === "success" ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-sage/10 flex items-center justify-center">
                  <PaperPlaneTilt className="w-8 h-8 text-sage" weight="bold" />
                </div>
                <h2 className="font-heading text-2xl text-slate mb-3">Message Sent!</h2>
                <p className="text-slate-soft">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 px-6 py-3 text-sm font-semibold text-sage border border-sage/30 rounded-full hover:bg-sage/5 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-stone rounded-xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-stone rounded-xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-stone rounded-xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-stone rounded-xl text-slate placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage/50 transition-all resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 px-6 bg-sage hover:bg-sage-light text-white font-semibold rounded-full transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
