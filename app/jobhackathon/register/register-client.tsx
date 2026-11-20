"use client"

/* ──────────────────────────────────────────────────────────────────────────
   JobHackathon — registration

   Three audiences, three flows, one endpoint. The role comes from `?as=`
   so every CTA on the landing page can drop someone straight into the
   right flow; without it, they pick.

   Deliberately not a Google Form: a persistent step rail, per-field
   validation that only fires after a blur or a failed submit, real
   loading / error / success states, and no step that asks for something
   it does not need.
   ────────────────────────────────────────────────────────────────────────── */

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { REG_CSS } from "./styles"
import {
  AI_EXPERIENCE,
  BRAND,
  BUDGET_RANGES,
  CONTACT,
  CURRENT_STATUS,
  HIRING_AREAS,
  PARTNERSHIP_TYPES,
  SKILL_OPTIONS,
  TEAM_PREFERENCE,
  TRACKS,
} from "@/lib/jobhackathon/content"

/* ─── types ─────────────────────────────────────────────────────────────── */

type Role = "participant" | "company" | "sponsor"
type Values = Record<string, string | boolean | string[]>
type Errors = Record<string, string>

const ROLES: { key: Role; title: string; body: string }[] = [
  {
    key: "participant",
    title: "I want to build",
    body: "Enter a challenge, submit a project, get evaluated and become visible to companies.",
  },
  {
    key: "company",
    title: "I want to hire",
    body: "Discover builders through real submissions, or put your own problem in the arena.",
  },
  {
    key: "sponsor",
    title: "I want to partner",
    body: "Back a challenge, provide technology or cloud support, or stand behind the finale.",
  },
]

const STEP_LABELS: Record<Role, { b: string; s: string }[]> = {
  participant: [
    { b: "About you", s: "Name and how to reach you" },
    { b: "Your work", s: "Where your code lives" },
    { b: "The arena", s: "Track, skills and team" },
  ],
  company: [
    { b: "Your company", s: "Who you are" },
    { b: "What you need", s: "Hiring and challenges" },
  ],
  sponsor: [
    { b: "Your company", s: "Who you are" },
    { b: "Partnership", s: "How you want to help" },
  ],
}

/* ─── small field components ────────────────────────────────────────────── */

function Tick() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 6.3 4.7 9 10 3.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Warn() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.8v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="11.1" r=".9" fill="currentColor" />
    </svg>
  )
}

function Field({
  name,
  label,
  optional,
  hint,
  error,
  children,
}: {
  name: string
  label: string
  optional?: boolean
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="jhr-f" data-err={Boolean(error)}>
      <label htmlFor={name}>
        {label}
        {optional ? <em>optional</em> : null}
      </label>
      {hint ? (
        <p className="jhr-hint" id={`${name}-hint`}>
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p className="jhr-err" id={`${name}-err`} role="alert">
          <Warn />
          {error}
        </p>
      ) : null}
    </div>
  )
}

/* ─── the flow ──────────────────────────────────────────────────────────── */

export function RegisterClient() {
  const router = useRouter()
  const params = useSearchParams()
  const asParam = params.get("as")
  const initialRole = (["participant", "company", "sponsor"] as const).includes(asParam as Role)
    ? (asParam as Role)
    : null

  const [role, setRole] = useState<Role | null>(initialRole)
  const [step, setStep] = useState(0)
  const [v, setV] = useState<Values>({})
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const steps = role ? STEP_LABELS[role] : []
  const lastStep = steps.length - 1

  const set = useCallback((k: string, val: string | boolean | string[]) => {
    setV((p) => ({ ...p, [k]: val }))
    setErrors((p) => (p[k] ? { ...p, [k]: "" } : p))
  }, [])

  const s = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : "")
  const list = (k: string) => (Array.isArray(v[k]) ? (v[k] as string[]) : [])
  const toggle = (k: string, val: string) => {
    const cur = list(k)
    set(k, cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val])
  }

  /* ── validation per step ── */
  const validate = useCallback(
    (which: number): Errors => {
      const e: Errors = {}
      const req = (k: string, msg: string) => {
        if (!s(k).trim()) e[k] = msg
      }
      const mail = (k: string, msg: string) => {
        const val = s(k).trim()
        if (!val) e[k] = msg
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val))
          e[k] = "That does not look like a complete email address."
      }

      if (role === "participant") {
        if (which === 0) {
          req("name", "We need a name to put on your submission.")
          mail("email", "We need an email to send challenge details to.")
        }
        if (which === 2) {
          if (!s("track")) e.track = "Pick the track you want to compete in."
          if (!v.consent) e.consent = "Please accept the terms to register."
        }
      } else {
        if (which === 0) {
          req("companyName", "Please tell us your company name.")
          req("contactName", "Please tell us who we should speak to.")
          mail("workEmail", "Please add a work email we can reply to.")
        }
        if (which === 1) {
          if (role === "company") {
            const any = v.wantsHiring || v.wantsChallenge || v.wantsSponsorship
            if (!any) e.intent = "Pick at least one way you would like to take part."
          }
          if (role === "sponsor" && list("partnershipTypes").length === 0) {
            e.partnershipTypes = "Pick at least one kind of partnership."
          }
          if (!v.consent) e.consent = "Please accept the terms to continue."
        }
      }
      return e
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [role, v],
  )

  const next = () => {
    const e = validate(step)
    if (Object.keys(e).length) {
      setErrors(e)
      const first = document.getElementById(Object.keys(e)[0])
      first?.scrollIntoView({ behavior: "smooth", block: "center" })
      first?.focus?.()
      return
    }
    setStep((p) => Math.min(p + 1, lastStep))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const back = () => {
    if (step === 0) {
      setRole(null)
      setErrors({})
      return
    }
    setStep((p) => p - 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const submit = async () => {
    const e = validate(step)
    if (Object.keys(e).length) {
      setErrors(e)
      return
    }
    setSending(true)
    setFailed(null)
    try {
      const res = await fetch("/api/jobhackathon/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v,
          kind: role,
          consent: true,
          source: typeof window !== "undefined" ? window.location.search || null : null,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setFailed(data?.error || "Submission failed. Please try again.")
        return
      }
      setDone(true)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch {
      setFailed("We could not reach the server. Check your connection and try again.")
    } finally {
      setSending(false)
    }
  }

  const pickRole = (r: Role) => {
    setRole(r)
    setStep(0)
    setErrors({})
    router.replace(`/jobhackathon/register?as=${r}`, { scroll: false })
  }

  /* ── rail ── */
  const rail = useMemo(
    () => (
      <aside className="jhr-rail">
        <Link href="/jobhackathon" className="jhr-rail-logo">
          <b>{BRAND.wordmark}</b>
          <i>{BRAND.byline}</i>
        </Link>

        {role && !done ? (
          <ol className="jhr-steps">
            {steps.map((st, i) => (
              <li
                key={st.b}
                className={`jhr-stepi ${i === step ? "on" : ""} ${i < step ? "done" : ""}`}
              >
                <i>{i < step ? <Tick /> : String(i + 1).padStart(2, "0")}</i>
                <div>
                  <b>{st.b}</b>
                  <span>{st.s}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : null}

        <div className="jhr-rail-foot">
          Registration is free. We only contact you about {BRAND.name}.
          {CONTACT.confirmed ? (
            <>
              {" "}
              Questions? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </>
          ) : null}
        </div>
      </aside>
    ),
    [role, done, steps, step],
  )

  /* ═══ success ═══════════════════════════════════════════════════════ */
  if (done) {
    return (
      <>
        <style>{REG_CSS}</style>
        <div className="jhr">
          <div className="jhr-shell">
            {rail}
            <main className="jhr-main">
              <div className="jhr-done">
                <div className="jhr-done-mark">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 12.5 9.5 18 20 7"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <span className="jhr-eb">Registered</span>
                <h1 style={{ marginTop: 14 }}>
                  You&rsquo;re in.
                  <br />
                  <em className="jhr-it">Now build something.</em>
                </h1>

                <p>
                  {role === "participant"
                    ? "Your builder profile is saved. Challenge briefs, rules and the exact dates go out by email as soon as each one is confirmed."
                    : "Thanks — your details are with us. Someone from the JobHackathon team will be in touch to work through the options with you."}
                </p>

                <ul className="jhr-next">
                  {(role === "participant"
                    ? [
                        { b: "Watch your inbox", s: "Briefs and dates arrive there first." },
                        { b: "Read the rubric", s: "Know what reviewers look for before you start." },
                        { b: "Sharpen your repo", s: "A clean README is part of the evaluation." },
                      ]
                    : [
                        { b: "We'll reach out", s: "Expect a reply from the team." },
                        { b: "Think about the problem", s: "The best challenges come from real backlogs." },
                        { b: "Loop in your hiring lead", s: "They'll want to review submissions too." },
                      ]
                  ).map((n, i) => (
                    <li key={n.b}>
                      <i>{String(i + 1).padStart(2, "0")}</i>
                      <div>
                        <b>{n.b}</b>
                        <span>{n.s}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="jhr-actions">
                  <Link href="/jobhackathon" className="jhr-btn jhr-btn-p">
                    Back to JobHackathon
                  </Link>
                  <Link href="/" className="jhr-btn jhr-btn-s">
                    Explore {BRAND.parent}
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>
      </>
    )
  }

  /* ═══ role picker ═══════════════════════════════════════════════════ */
  if (!role) {
    return (
      <>
        <style>{REG_CSS}</style>
        <div className="jhr">
          <div className="jhr-shell">
            {rail}
            <main className="jhr-main">
              <div className="jhr-pane">
                <span className="jhr-eb">Register</span>
                <h1 className="jhr-h1" style={{ marginTop: 14 }}>
                  Which side of the arena
                  <br />
                  <em className="jhr-it">are you on?</em>
                </h1>
                <p className="jhr-sub">
                  Pick one and we will only ask for what that actually needs. Takes about two
                  minutes.
                </p>

                <div className="jhr-roles">
                  {ROLES.map((r, i) => (
                    <button
                      key={r.key}
                      type="button"
                      className="jhr-role"
                      onClick={() => pickRole(r.key)}
                    >
                      <span className="jhr-role-n">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <h3>{r.title}</h3>
                        <p>{r.body}</p>
                      </span>
                      <span className="jhr-role-ar" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>
      </>
    )
  }

  /* ═══ panes ═════════════════════════════════════════════════════════ */

  const consentBox = (
    <label className="jhr-consent" htmlFor="consent">
      <input
        id="consent"
        type="checkbox"
        checked={Boolean(v.consent)}
        onChange={(e) => set("consent", e.target.checked)}
      />
      <span className="jhr-opt-box">
        <Tick />
      </span>
      <p>
        I agree to be contacted about {BRAND.name} and I understand that participation does not
        guarantee a job, an interview or a placement — hiring decisions are made independently by
        each company.
        {errors.consent ? (
          <span className="jhr-err" style={{ marginTop: 7 }} role="alert">
            <Warn />
            {errors.consent}
          </span>
        ) : null}
      </p>
    </label>
  )

  let pane: React.ReactNode = null

  /* ── participant ── */
  if (role === "participant") {
    if (step === 0) {
      pane = (
        <div className="jhr-fields">
          <div className="jhr-row">
            <Field name="name" label="Full name" error={errors.name}>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={s("name")}
                onChange={(e) => set("name", e.target.value)}
              />
            </Field>
            <Field name="email" label="Email" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={s("email")}
                onChange={(e) => set("email", e.target.value)}
              />
            </Field>
          </div>

          <div className="jhr-row">
            <Field name="phone" label="Phone" optional>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91"
                value={s("phone")}
                onChange={(e) => set("phone", e.target.value)}
              />
            </Field>
            <Field name="location" label="City" optional>
              <input
                id="location"
                type="text"
                placeholder="Where you are based"
                value={s("location")}
                onChange={(e) => set("location", e.target.value)}
              />
            </Field>
          </div>

          <Field name="currentStatus" label="Where you are right now" optional>
            <select
              id="currentStatus"
              value={s("currentStatus")}
              onChange={(e) => set("currentStatus", e.target.value)}
            >
              <option value="">Select one</option>
              {CURRENT_STATUS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field name="organisation" label="College or company" optional>
            <input
              id="organisation"
              type="text"
              autoComplete="organization"
              placeholder="Where you study or work"
              value={s("organisation")}
              onChange={(e) => set("organisation", e.target.value)}
            />
          </Field>
        </div>
      )
    }

    if (step === 1) {
      pane = (
        <div className="jhr-fields">
          <Field
            name="github"
            label="GitHub"
            optional
            hint="The single most useful link you can give us. Reviewers do open it."
          >
            <input
              id="github"
              type="url"
              placeholder="https://github.com/you"
              value={s("github")}
              onChange={(e) => set("github", e.target.value)}
            />
          </Field>

          <div className="jhr-row">
            <Field name="linkedin" label="LinkedIn" optional>
              <input
                id="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/you"
                value={s("linkedin")}
                onChange={(e) => set("linkedin", e.target.value)}
              />
            </Field>
            <Field name="portfolio" label="Portfolio or site" optional>
              <input
                id="portfolio"
                type="url"
                placeholder="https://"
                value={s("portfolio")}
                onChange={(e) => set("portfolio", e.target.value)}
              />
            </Field>
          </div>

          <fieldset>
            <legend className="jhr-legend" style={{ marginBottom: 10 }}>
              How far along are you with AI?
              <em>optional</em>
            </legend>
            <div className="jhr-opts jhr-opts-2">
              {AI_EXPERIENCE.map((a) => (
                <label className="jhr-opt" key={a.value}>
                  <input
                    type="radio"
                    name="aiExperience"
                    value={a.value}
                    checked={s("aiExperience") === a.value}
                    onChange={() => set("aiExperience", a.value)}
                  />
                  <span className="jhr-opt-box round">
                    <Tick />
                  </span>
                  <span>
                    <b>{a.label}</b>
                    <span>{a.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )
    }

    if (step === 2) {
      pane = (
        <div className="jhr-fields">
          <fieldset>
            <legend className="jhr-legend" style={{ marginBottom: 10 }}>
              Which track do you want?
            </legend>
            <div className="jhr-opts">
              {TRACKS.map((t) => (
                <label className="jhr-opt" key={t.slug}>
                  <input
                    type="radio"
                    name="track"
                    value={t.slug}
                    checked={s("track") === t.slug}
                    onChange={() => set("track", t.slug)}
                  />
                  <span className="jhr-opt-box round">
                    <Tick />
                  </span>
                  <span>
                    <b>
                      {t.n} — {t.title}
                    </b>
                    <span>{t.summary}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.track ? (
              <p className="jhr-err" style={{ marginTop: 9 }} role="alert">
                <Warn />
                {errors.track}
              </p>
            ) : null}
          </fieldset>

          <fieldset>
            <legend className="jhr-legend" style={{ marginBottom: 4 }}>
              Primary skills
              <em>optional</em>
            </legend>
            <p className="jhr-hint" style={{ marginBottom: 10 }}>
              Pick what you actually reach for. {list("skills").length} selected.
            </p>
            <div className="jhr-pills">
              {SKILL_OPTIONS.map((sk) => (
                <button
                  type="button"
                  key={sk}
                  className="jhr-pill"
                  aria-pressed={list("skills").includes(sk)}
                  onClick={() => toggle("skills", sk)}
                >
                  {sk}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="jhr-legend" style={{ marginBottom: 10 }}>
              Solo or team?
              <em>optional</em>
            </legend>
            <div className="jhr-opts jhr-opts-2">
              {TEAM_PREFERENCE.map((t) => (
                <label className="jhr-opt" key={t.value}>
                  <input
                    type="radio"
                    name="teamPreference"
                    value={t.value}
                    checked={s("teamPreference") === t.value}
                    onChange={() => set("teamPreference", t.value)}
                  />
                  <span className="jhr-opt-box round">
                    <Tick />
                  </span>
                  <span>
                    <b>{t.label}</b>
                    <span>{t.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {s("teamPreference") === "team" ? (
            <div className="jhr-row">
              <Field name="teamName" label="Team name" optional>
                <input
                  id="teamName"
                  type="text"
                  value={s("teamName")}
                  onChange={(e) => set("teamName", e.target.value)}
                />
              </Field>
              <Field name="teamSize" label="How many of you?" optional>
                <input
                  id="teamSize"
                  type="number"
                  min={1}
                  max={10}
                  value={s("teamSize")}
                  onChange={(e) => set("teamSize", e.target.value)}
                />
              </Field>
            </div>
          ) : null}

          <Field name="notes" label="Anything else we should know?" optional>
            <textarea
              id="notes"
              value={s("notes")}
              placeholder="A project you're proud of, a constraint we should know about, a question."
              onChange={(e) => set("notes", e.target.value)}
            />
          </Field>

          {consentBox}
        </div>
      )
    }
  }

  /* ── company + sponsor share step 0 ── */
  if (role !== "participant" && step === 0) {
    pane = (
      <div className="jhr-fields">
        <div className="jhr-row">
          <Field name="companyName" label="Company name" error={errors.companyName}>
            <input
              id="companyName"
              type="text"
              autoComplete="organization"
              value={s("companyName")}
              onChange={(e) => set("companyName", e.target.value)}
            />
          </Field>
          <Field name="website" label="Website" optional>
            <input
              id="website"
              type="url"
              placeholder="https://"
              value={s("website")}
              onChange={(e) => set("website", e.target.value)}
            />
          </Field>
        </div>

        <div className="jhr-row">
          <Field name="contactName" label="Your name" error={errors.contactName}>
            <input
              id="contactName"
              type="text"
              autoComplete="name"
              value={s("contactName")}
              onChange={(e) => set("contactName", e.target.value)}
            />
          </Field>
          <Field name="contactRole" label="Your role" optional>
            <input
              id="contactRole"
              type="text"
              placeholder="Head of Engineering, Talent Lead…"
              value={s("contactRole")}
              onChange={(e) => set("contactRole", e.target.value)}
            />
          </Field>
        </div>

        <div className="jhr-row">
          <Field name="workEmail" label="Work email" error={errors.workEmail}>
            <input
              id="workEmail"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={s("workEmail")}
              onChange={(e) => set("workEmail", e.target.value)}
            />
          </Field>
          <Field name="phone" label="Phone" optional>
            <input
              id="phone"
              type="tel"
              placeholder="+91"
              value={s("phone")}
              onChange={(e) => set("phone", e.target.value)}
            />
          </Field>
        </div>
      </div>
    )
  }

  /* ── company step 1 ── */
  if (role === "company" && step === 1) {
    pane = (
      <div className="jhr-fields">
        <fieldset>
          <legend className="jhr-legend" style={{ marginBottom: 10 }}>
            How would you like to take part?
          </legend>
          <div className="jhr-opts">
            {[
              {
                k: "wantsHiring",
                b: "Hiring partner",
                s: "Review submissions and shortlist builders you want to meet.",
              },
              {
                k: "wantsChallenge",
                b: "Challenge partner",
                s: "Bring a real problem from your backlog into the arena.",
              },
              {
                k: "wantsSponsorship",
                b: "Sponsor",
                s: "Back the event, a track, or the finale.",
              },
            ].map((o) => (
              <label className="jhr-opt" key={o.k}>
                <input
                  type="checkbox"
                  checked={Boolean(v[o.k])}
                  onChange={(e) => {
                    set(o.k, e.target.checked)
                    setErrors((p) => ({ ...p, intent: "" }))
                  }}
                />
                <span className="jhr-opt-box">
                  <Tick />
                </span>
                <span>
                  <b>{o.b}</b>
                  <span>{o.s}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.intent ? (
            <p className="jhr-err" style={{ marginTop: 9 }} role="alert">
              <Warn />
              {errors.intent}
            </p>
          ) : null}
        </fieldset>

        <fieldset>
          <legend className="jhr-legend" style={{ marginBottom: 4 }}>
            What do you hire for?
            <em>optional</em>
          </legend>
          <p className="jhr-hint" style={{ marginBottom: 10 }}>
            {list("hiringAreas").length} selected.
          </p>
          <div className="jhr-pills">
            {HIRING_AREAS.map((h) => (
              <button
                type="button"
                key={h}
                className="jhr-pill"
                aria-pressed={list("hiringAreas").includes(h)}
                onClick={() => toggle("hiringAreas", h)}
              >
                {h}
              </button>
            ))}
          </div>
        </fieldset>

        <Field name="aiRoles" label="Specific AI roles you are hiring for" optional>
          <textarea
            id="aiRoles"
            value={s("aiRoles")}
            placeholder="e.g. two applied AI engineers, one platform engineer for inference infra."
            onChange={(e) => set("aiRoles", e.target.value)}
          />
        </Field>

        {v.wantsChallenge ? (
          <Field
            name="challengeIdea"
            label="The problem you would put in the arena"
            optional
            hint="A rough sketch is fine. The best challenges come from a real backlog."
          >
            <textarea
              id="challengeIdea"
              value={s("challengeIdea")}
              onChange={(e) => set("challengeIdea", e.target.value)}
            />
          </Field>
        ) : null}

        <Field name="teamSize" label="Engineering team size" optional>
          <input
            id="teamSize"
            type="text"
            placeholder="e.g. 15 engineers"
            value={s("teamSize")}
            onChange={(e) => set("teamSize", e.target.value)}
          />
        </Field>

        {consentBox}
      </div>
    )
  }

  /* ── sponsor step 1 ── */
  if (role === "sponsor" && step === 1) {
    pane = (
      <div className="jhr-fields">
        <fieldset>
          <legend className="jhr-legend" style={{ marginBottom: 10 }}>
            What kind of partnership?
          </legend>
          <div className="jhr-opts">
            {PARTNERSHIP_TYPES.map((p) => (
              <label className="jhr-opt" key={p.value}>
                <input
                  type="checkbox"
                  checked={list("partnershipTypes").includes(p.value)}
                  onChange={() => toggle("partnershipTypes", p.value)}
                />
                <span className="jhr-opt-box">
                  <Tick />
                </span>
                <span>
                  <b>{p.label}</b>
                  <span>{p.note}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.partnershipTypes ? (
            <p className="jhr-err" style={{ marginTop: 9 }} role="alert">
              <Warn />
              {errors.partnershipTypes}
            </p>
          ) : null}
        </fieldset>

        <Field
          name="technologyOffer"
          label="Technology, cloud or API support you could provide"
          optional
        >
          <textarea
            id="technologyOffer"
            value={s("technologyOffer")}
            placeholder="e.g. API credits for every participant, GPU hours for finalists."
            onChange={(e) => set("technologyOffer", e.target.value)}
          />
        </Field>

        <Field
          name="budgetRange"
          label="Indicative budget"
          optional
          hint="Only if you want to share it — it helps us come back with relevant options rather than a generic deck."
        >
          <select
            id="budgetRange"
            value={s("budgetRange")}
            onChange={(e) => set("budgetRange", e.target.value)}
          >
            <option value="">Prefer not to say</option>
            {BUDGET_RANGES.filter((b) => b !== "Prefer not to say").map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>

        <Field name="requirements" label="Anything you need from us" optional>
          <textarea
            id="requirements"
            value={s("requirements")}
            placeholder="Brand visibility, a slot at the finale, mentor participation…"
            onChange={(e) => set("requirements", e.target.value)}
          />
        </Field>

        {consentBox}
      </div>
    )
  }

  const isLast = step === lastStep

  return (
    <>
      <style>{REG_CSS}</style>
      <div className="jhr">
        <div className="jhr-shell">
          {rail}
          <main className="jhr-main">
            <div className="jhr-pane" key={`${role}-${step}`}>
              <span className="jhr-eb">
                {role === "participant"
                  ? "Builder registration"
                  : role === "company"
                    ? "Hiring partner"
                    : "Partnership enquiry"}
              </span>
              <h1 className="jhr-h1" style={{ marginTop: 14 }}>
                {steps[step].b}
              </h1>
              <p className="jhr-sub">{steps[step].s}</p>

              {pane}

              {failed ? (
                <p className="jhr-alert" role="alert">
                  <Warn />
                  {failed}
                </p>
              ) : null}

              <div className="jhr-actions">
                <button type="button" className="jhr-btn jhr-btn-s" onClick={back}>
                  Back
                </button>
                {isLast ? (
                  <button
                    type="button"
                    className="jhr-btn jhr-btn-p"
                    onClick={submit}
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <span className="jhr-spin" />
                        Submitting
                      </>
                    ) : (
                      <>
                        {role === "participant" ? "Complete registration" : "Send enquiry"}
                        <span aria-hidden="true">→</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button type="button" className="jhr-btn jhr-btn-p" onClick={next}>
                    Continue <span aria-hidden="true">→</span>
                  </button>
                )}
                <span className="jhr-count">
                  Step {step + 1} of {steps.length}
                </span>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}
