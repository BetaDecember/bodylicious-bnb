import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions, feedback, or just want to say hello? Reach out to the Bodylicious BnB team.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}