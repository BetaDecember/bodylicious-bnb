import Medusa from "@medusajs/js-sdk"

export const sdk = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL ?? "http://localhost:9000",
  apiKey: process.env.MEDUSA_ADMIN_API_KEY,
  auth: { type: "session" },
})
