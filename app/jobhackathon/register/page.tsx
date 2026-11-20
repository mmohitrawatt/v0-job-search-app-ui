import type { Metadata } from "next"
import { Suspense } from "react"
import { Bricolage_Grotesque, DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google"
import { RegisterClient } from "./register-client"
import { BRAND } from "@/lib/jobhackathon/content"

/* same three families as the landing page — see its page.tsx for why
   the variable faces take no weight list */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--jh-display",
  display: "swap",
})

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--jh-serif",
  display: "swap",
})

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--jh-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: `Register — ${BRAND.name} by ${BRAND.parent}`,
  description:
    "Register for JobHackathon as a builder, a hiring partner or a technology partner. Free to enter.",
  /* NOT PUBLIC YET — see app/jobhackathon/page.tsx */
  robots: { index: false, follow: false },
}

export default function RegisterPage() {
  return (
    <div className={`${display.variable} ${serif.variable} ${body.variable}`}>
      {/* RegisterClient reads `?as=` via useSearchParams, which needs a
          Suspense boundary so the shell can still be prerendered. */}
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#ffffeb" }} />}>
        <RegisterClient />
      </Suspense>
    </div>
  )
}
