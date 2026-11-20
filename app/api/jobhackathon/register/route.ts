import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase"

/* ──────────────────────────────────────────────────────────────────────────
   POST /api/jobhackathon/register
   ──────────────────────────────────────────────────────────────────────────
   One endpoint, three shapes, picked by `kind`. Validation is hand-rolled
   with human-readable messages, matching the other form routes in this repo.

   A duplicate email is treated as success, not an error — someone who
   registers twice should be told they are in, not shown a failure.
   ────────────────────────────────────────────────────────────────────────── */

type Kind = "participant" | "company" | "sponsor"

const MAX = 4000

const str = (v: unknown, limit = 300): string | null => {
  if (typeof v !== "string") return null
  const t = v.trim().slice(0, limit)
  return t.length ? t : null
}

const email = (v: unknown): string | null => {
  const t = str(v, 320)?.toLowerCase() ?? null
  if (!t) return null
  // deliberately permissive: catches typos, does not police valid addresses
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t) ? t : null
}

const arr = (v: unknown, limit = 40): string[] =>
  Array.isArray(v)
    ? v
        .filter((x): x is string => typeof x === "string")
        .map((x) => x.trim().slice(0, 120))
        .filter(Boolean)
        .slice(0, limit)
    : []

const bool = (v: unknown): boolean => v === true || v === "true"

const int = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : Number.parseInt(String(v ?? ""), 10)
  return Number.isFinite(n) && n > 0 && n < 100 ? n : null
}

const bad = (message: string) => NextResponse.json({ error: message }, { status: 400 })

/** A unique-violation means they already signed up. That is a success. */
const isDuplicate = (code?: string) => code === "23505"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return bad("We could not read that submission. Please try again.")
    }

    const kind = str((body as Record<string, unknown>).kind, 20) as Kind | null
    if (!kind || !["participant", "company", "sponsor"].includes(kind)) {
      return bad("Please tell us whether you are registering as a builder, a company or a sponsor.")
    }

    const b = body as Record<string, unknown>
    if (!bool(b.consent)) {
      return bad("Please accept the terms so we know we can contact you about the event.")
    }

    const meta = {
      source: str(b.source, 500),
      user_agent: req.headers.get("user-agent")?.slice(0, 500) ?? null,
      consent: true,
    }

    const supabase = createServerClient()

    /* ── participant ── */
    if (kind === "participant") {
      const name = str(b.name, 150)
      const mail = email(b.email)
      if (!name) return bad("Please tell us your name.")
      if (!mail) return bad("Please enter an email address we can reach you on.")

      const { error } = await supabase.from("jobhackathon_participants").insert({
        name,
        email: mail,
        phone: str(b.phone, 32),
        current_status: str(b.currentStatus, 80),
        organisation: str(b.organisation, 200),
        location: str(b.location, 150),
        github: str(b.github, 300),
        linkedin: str(b.linkedin, 300),
        portfolio: str(b.portfolio, 300),
        skills: arr(b.skills),
        ai_experience: str(b.aiExperience, 40),
        track: str(b.track, 40),
        team_preference: str(b.teamPreference, 40),
        team_name: str(b.teamName, 150),
        team_size: int(b.teamSize),
        notes: str(b.notes, MAX),
        ...meta,
      })

      if (error && !isDuplicate(error.code)) {
        console.error("JobHackathon participant insert error:", JSON.stringify(error))
        return NextResponse.json({ error: "Submission failed. Please try again." }, { status: 500 })
      }
      return NextResponse.json({ success: true, kind, duplicate: Boolean(error) }, { status: 201 })
    }

    /* ── company / sponsor share a contact block ── */
    const companyName = str(b.companyName, 200)
    const contactName = str(b.contactName, 150)
    const workEmail = email(b.workEmail)

    if (!companyName) return bad("Please tell us your company name.")
    if (!contactName) return bad("Please tell us who we should speak to.")
    if (!workEmail) return bad("Please enter a work email address.")

    const shared = {
      company_name: companyName,
      website: str(b.website, 300),
      contact_name: contactName,
      work_email: workEmail,
      contact_role: str(b.contactRole, 150),
      phone: str(b.phone, 32),
      notes: str(b.notes, MAX),
      ...meta,
    }

    if (kind === "company") {
      const { error } = await supabase.from("jobhackathon_companies").insert({
        ...shared,
        hiring_areas: arr(b.hiringAreas),
        ai_roles: str(b.aiRoles, MAX),
        team_size: str(b.teamSize, 60),
        wants_hiring: bool(b.wantsHiring),
        wants_challenge: bool(b.wantsChallenge),
        wants_sponsorship: bool(b.wantsSponsorship),
        challenge_idea: str(b.challengeIdea, MAX),
      })

      if (error && !isDuplicate(error.code)) {
        console.error("JobHackathon company insert error:", JSON.stringify(error))
        return NextResponse.json({ error: "Submission failed. Please try again." }, { status: 500 })
      }
      return NextResponse.json({ success: true, kind, duplicate: Boolean(error) }, { status: 201 })
    }

    const { error } = await supabase.from("jobhackathon_sponsors").insert({
      ...shared,
      partnership_types: arr(b.partnershipTypes),
      budget_range: str(b.budgetRange, 80),
      technology_offer: str(b.technologyOffer, MAX),
      requirements: str(b.requirements, MAX),
    })

    if (error && !isDuplicate(error.code)) {
      console.error("JobHackathon sponsor insert error:", JSON.stringify(error))
      return NextResponse.json({ error: "Submission failed. Please try again." }, { status: 500 })
    }
    return NextResponse.json({ success: true, kind, duplicate: Boolean(error) }, { status: 201 })
  } catch (err) {
    console.error("JobHackathon register error:", err)
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
  }
}
