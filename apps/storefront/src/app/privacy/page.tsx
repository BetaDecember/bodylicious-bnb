import { TableOfContents } from "@/components/shared/table-of-contents"

const privacyTOC = [
  { id: "information-collected", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Information" },
  { id: "data-security", label: "Data Security" },
  { id: "third-party", label: "Third-Party Services" },
  { id: "your-rights", label: "Your Rights" },
  { id: "cookies", label: "Cookies" },
  { id: "changes", label: "Changes to This Policy" },
  { id: "contact", label: "Contact Us" },
]

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-oatmeal via-stone/30 to-oatmeal py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center animate-page-in">
          <p className="text-sm font-medium text-sage tracking-widest uppercase mb-4">
            Legal
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate leading-tight">
            Privacy
            <br />
            <span className="text-sage">Policy</span>
          </h1>
          <p className="mt-4 text-sm text-slate-muted">Last updated: June 2025</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
            <aside className="hidden lg:block">
              <TableOfContents items={privacyTOC} />
            </aside>

            <div className="max-w-none">
              <p className="text-slate-soft leading-relaxed">
                Bodylicious BnB (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website and purchase our products.
              </p>

              <h2 id="information-collected" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Information We Collect</h2>

              <h3 className="font-heading text-lg text-slate mt-6">Personal Information</h3>
              <p className="text-slate-soft leading-relaxed">
                When you place an order, we collect your name, email address, phone number, and shipping address. This information is necessary to fulfill your order and communicate with you about it.
              </p>

              <h3 className="font-heading text-lg text-slate mt-6">Payment Information</h3>
              <p className="text-slate-soft leading-relaxed">
                For cash on delivery orders, we do not collect any payment card information. All payment details are handled securely by our delivery partners.
              </p>

              <h3 className="font-heading text-lg text-slate mt-6">Usage Data</h3>
              <p className="text-slate-soft leading-relaxed">
                We automatically collect certain information when you visit our website, including your IP address, browser type, pages visited, and time spent on our site. This helps us improve our website and user experience.
              </p>

              <h2 id="how-we-use" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">How We Use Your Information</h2>
              <p className="text-slate-soft leading-relaxed">
                We use your information to process and fulfill orders, send order confirmations and shipping updates, respond to customer service inquiries, improve our website and products, and send marketing communications (only with your consent).
              </p>

              <h2 id="data-security" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Data Security</h2>
              <p className="text-slate-soft leading-relaxed">
                We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 id="third-party" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Third-Party Services</h2>
              <p className="text-slate-soft leading-relaxed">
                We use trusted third-party services for payment processing, email delivery, and analytics. These services have access to your information only to perform specific tasks on our behalf and are obligated not to disclose or use it for other purposes.
              </p>

              <h2 id="your-rights" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Your Rights</h2>
              <p className="text-slate-soft leading-relaxed">
                You have the right to access, correct, or delete your personal information. You can also opt out of marketing communications at any time by clicking the unsubscribe link in our emails or contacting us directly.
              </p>

              <h2 id="cookies" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Cookies</h2>
              <p className="text-slate-soft leading-relaxed">
                We use essential cookies to ensure our website functions properly. We do not use tracking cookies or share your data with advertisers.
              </p>

              <h2 id="changes" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Changes to This Policy</h2>
              <p className="text-slate-soft leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &ldquo;Last updated&rdquo; date.
              </p>

              <h2 id="contact" className="font-heading text-2xl text-slate mt-10 scroll-mt-24">Contact Us</h2>
              <p className="text-slate-soft leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@bodyliciousbnb.in" className="text-sage hover:underline">hello@bodyliciousbnb.in</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}