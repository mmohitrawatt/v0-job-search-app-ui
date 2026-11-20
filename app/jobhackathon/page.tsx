import type { Metadata } from "next"
import { Bricolage_Grotesque, DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google"
import { JobHackathonClient } from "./jobhackathon-client"
import { BRAND, SEO } from "@/lib/jobhackathon/content"

/* Three families, each with one job:
     DM Sans            — headlines, set very tight
     DM Serif Display   — the italic accent on one phrase per headline
     Plus Jakarta Sans  — body copy, labels and the tabular gutter */
/* DM Sans and Plus Jakarta Sans are variable fonts — passing a weight list
   makes Turbopack resolve several font files for one query and the build
   fails. Omitting weight pulls the full variable range instead. */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--jh-display",
  display: "swap",
})

/* DM Serif Display is static, and it is only ever used italic here. */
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
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "AI hackathon",
    "AI engineering jobs",
    "hiring hackathon India",
    "LLM hackathon",
    "RAG challenge",
    "AI agents hackathon",
    "Jobingen",
    "JobHackathon",
  ],
  alternates: { canonical: SEO.url },
  openGraph: {
    type: "website",
    url: SEO.url,
    siteName: `${BRAND.name} by ${BRAND.parent}`,
    title: SEO.title,
    description: SEO.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
  },
  /* NOT PUBLIC YET — flip both of these to true on launch day, and
     delete this comment. Keeps the page out of search results even if a
     preview URL gets shared around. */
  robots: { index: false, follow: false },
}

/* Event structured data. Only fields we can state honestly are emitted —
   no startDate / location is published until those are confirmed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${BRAND.name} — ${BRAND.positioning}`,
  description: SEO.description,
  url: SEO.url,
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  organizer: {
    "@type": "Organization",
    name: BRAND.parent,
    url: "https://ai.jobingen.com",
  },
}

export default function JobHackathonPage() {
  return (
    <div className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JobHackathonClient />
    </div>
  )
}
