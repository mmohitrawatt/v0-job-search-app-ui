"use client"

/* ──────────────────────────────────────────────────────────────────────────
   The closing arc: what happens to the strongest builders, the finale, the
   bridge to Jobingen, the questions people actually ask, and the last ask.
     · Marquee · FinalistsSection · FinaleSection · JobingenSection
     · FAQ · FinalCTA · Footer · StickyCTA
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  BRAND,
  CONTACT,
  FAQS,
  FAQ_CATS,
  FINALE,
  FINALIST_JOURNEY,
  FOOTER_COLS,
  JOBINGEN_LAYERS,
  LINKS,
  SOCIAL,
  TBA,
  VALUE_STRIP,
  formatDate,
  registerHref,
  type FaqCat,
} from "@/lib/jobhackathon/content"
import { ArrowRight, Band, Head, R } from "./primitives"

/* ═══ MARQUEE ═══════════════════════════════════════════════════════════ */

/* Two bands crossing at opposite angles, scrolling against each other —
   the page's one moment of pure swagger between the build and the proof. */
const BAND_A = [
  "The AI engineering hiring arena",
  "Build. Prove. Discover.",
  "Four tracks, one arena",
  "Show what you can build",
]

const BAND_B = [
  ...VALUE_STRIP,
  "Powered by Jobingen",
  "Don't just apply — prove it",
]

function Band2({ phrases, cls }: { phrases: readonly string[]; cls?: string }) {
  return (
    <div className={`jh-rb ${cls ?? ""}`}>
      <div className="jh-rb-t">
        {[0, 1].map((dup) => (
          <div key={dup} style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {phrases.map((p, i) => (
              <span key={`${dup}-${i}`}>{p}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Marquee() {
  return (
    <div className="jh-ribbons" aria-hidden="true">
      <Band2 phrases={BAND_A} />
      <Band2 phrases={BAND_B} cls="jh-rb-2" />
    </div>
  )
}

/* ═══ FINALIST EXPERIENCE ═══════════════════════════════════════════════ */

export function FinalistsSection() {
  return (
    <section id="finalists">
      <Band
        eyebrow="Finalist experience"
        lead="What happens between hitting submit and standing in front of the industry."
      >
        Make it to <em className="jh-it">the arena.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <ol className="jh-steps">
          {FINALIST_JOURNEY.map((f, i) => (
            <R as="li" key={f.stage} className="jh-step">
              <div className="jh-step-gut">
                <span className="jh-step-dot" aria-hidden="true" />
                <span className="jh-step-n">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="jh-step-body">
                <h3 className="jh-h3">{f.stage}</h3>
                <p>{f.body}</p>
              </div>
            </R>
          ))}
        </ol>

        <R>
          <p className="jh-lead" style={{ marginTop: 30, fontSize: 14.5, color: "var(--mute)" }}>
            Reaching the finale is recognition of your work, not an offer of employment. Any hiring
            conversation that follows is between you and that company.
          </p>
        </R>
      </div>
    </section>
  )
}

/* ═══ GRAND FINALE ══════════════════════════════════════════════════════ */

export function FinaleSection() {
  const whenKnown = Boolean(FINALE.date)
  const whereKnown = Boolean(FINALE.venue || FINALE.city)

  return (
    <section id="finale" className="jh-block jh-finale jh-sec" style={{ ["--block" as string]: "var(--green)" }}>
      <div className="jh-wrap">
        <Head eyebrow="Grand finale" title={FINALE.headline} lead={FINALE.body}>
          <R d={110}>
            <p
              className="jh-it"
              style={{
                marginTop: 22,
                fontSize: "clamp(21px,2.4vw,32px)",
                color: "var(--acid)",
              }}
            >
              {FINALE.sub}
            </p>
          </R>
        </Head>

        <R>
          <ul className="jh-finale-stage">
            {FINALE.agenda.map((a) => (
              <li key={a}>
                <i aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </R>

        <R d={80}>
          <p className="jh-finale-when">
            <span>Date: {whenKnown ? formatDate(FINALE.date) : TBA}</span>
            <span aria-hidden="true">·</span>
            <span>
              Venue: {whereKnown ? [FINALE.venue, FINALE.city].filter(Boolean).join(", ") : TBA}
            </span>
          </p>
        </R>
      </div>
    </section>
  )
}

/* ═══ JOBINGEN BRIDGE ═══════════════════════════════════════════════════ */

export function JobingenSection() {
  return (
    <section id="jobingen" className="jh-dark jh-sec">
      <div className="jh-wrap">
        <Head
          eyebrow={`Powered by ${BRAND.parent}`}
          title={
            <>
              Built for the <em className="jh-it">future of careers.</em>
            </>
          }
          lead={
            <>
              JobHackathon is powered by {BRAND.parent} — {BRAND.parentTagline}. The hackathon is
              the first layer of that ecosystem: the part where ability stops being a claim and
              starts being a record.
            </>
          }
        />

        <R>
          <div className="jh-layers">
            {JOBINGEN_LAYERS.map((l, i) => (
              <div
                key={l.word}
                className={`jh-layer ${i === JOBINGEN_LAYERS.length - 1 ? "jh-layer-end" : ""}`}
              >
                <b>{l.word}</b>
                <p>{l.body}</p>
              </div>
            ))}
          </div>
        </R>

        <R d={80}>
          <div className="jh-ctas" style={{ marginTop: 32 }}>
            <Link href={LINKS.jobingen} className="jh-btn jh-btn-ghost">
              Explore {BRAND.parent} <ArrowRight />
            </Link>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ FAQ ═══════════════════════════════════════════════════════════════ */

export function FAQ() {
  const [cat, setCat] = useState<"all" | FaqCat>("all")
  const [open, setOpen] = useState<number | null>(0)

  const shown = FAQS.filter((f) => cat === "all" || f.cat === cat)
  const countFor = (k: "all" | FaqCat) =>
    k === "all" ? FAQS.length : FAQS.filter((f) => f.cat === k).length

  return (
    <section id="faq" className="jh-island">
      <Band eyebrow="FAQ" lead="A few answers, before you ask.">
        Questions, <em className="jh-it">answered straight.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <R>
          <div className="jh-faq-tabs" role="group" aria-label="Filter questions">
            {FAQ_CATS.map((c) => (
              <button
                key={c.key}
                type="button"
                className="jh-faq-tab"
                aria-pressed={cat === c.key}
                onClick={() => {
                  setCat(c.key)
                  setOpen(null)
                }}
              >
                {c.label}
                <i>{countFor(c.key)}</i>
              </button>
            ))}
          </div>
        </R>

        <div className="jh-faqs">
          {shown.map((f, i) => {
            const isOpen = open === i
            const panelId = `jh-faq-p-${cat}-${i}`
            const btnId = `jh-faq-b-${cat}-${i}`
            return (
              <R key={f.q} className="jh-faq" data-open={isOpen}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    className="jh-faq-q"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <span>{f.q}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div className="jh-faq-a" id={panelId} role="region" aria-labelledby={btnId}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </R>
            )
          })}
        </div>

        <R>
          <div className="jh-faq-help">
            <p>
              Still stuck?
              <span>
                {CONTACT.confirmed
                  ? "Write to us and we will get back to you."
                  : "A contact address is published alongside registration."}
              </span>
            </p>
            <div className="jh-ctas" style={{ marginLeft: "auto" }}>
              {CONTACT.confirmed ? (
                <a href={`mailto:${CONTACT.email}`} className="jh-btn jh-btn-sm jh-btn-s">
                  {CONTACT.email}
                </a>
              ) : (
                <a href={registerHref()} className="jh-btn jh-btn-sm jh-btn-s">
                  Register for updates
                </a>
              )}
            </div>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ FINAL CTA ═════════════════════════════════════════════════════════ */

/** The pass a builder earns by entering — the page's closing artefact. */
function BuilderPass() {
  return (
    <figure className="jh-pass" aria-label="Illustration of a JobHackathon builder pass">
      <div className="jh-pass-top">
        <b>{BRAND.wordmark}</b>
        <i>Builder pass</i>
      </div>
      <dl className="jh-pass-body">
        <div className="jh-pass-row">
          <dt>Holder</dt>
          <dd>Your name here</dd>
        </div>
        <div className="jh-pass-row">
          <dt>Track</dt>
          <dd>Yours to choose</dd>
        </div>
        <div className="jh-pass-row">
          <dt>Admits</dt>
          <dd>One builder</dd>
        </div>
      </dl>
      <div className="jh-pass-foot">
        <span>No. 0000</span>
        <span aria-hidden="true">·</span>
        <span>{BRAND.byline}</span>
      </div>
    </figure>
  )
}

export function FinalCTA() {
  return (
    <section className="jh-dark jh-final jh-sec">
      <div className="jh-wrap">
        <R>
          <span className="jh-eb jh-eb-plain">The last word</span>
        </R>
        {/* the one place the mega size is spent */}
        <R d={70}>
          <h2 className="jh-mega" style={{ marginTop: 22 }}>
            Don&rsquo;t just apply.
            <br />
            <em className="jh-it" style={{ color: "var(--acid)" }}>
              Prove it.
            </em>
          </h2>
        </R>
        <R d={140}>
          <p className="jh-lead" style={{ marginTop: 26, color: "rgba(255,255,255,.68)" }}>
            Build something real. Show what you can do. Get discovered.
          </p>
        </R>
        <R d={200}>
          <div className="jh-ctas">
            <a href={registerHref("participant")} className="jh-btn jh-btn-acid">
              Join {BRAND.name} <ArrowRight />
            </a>
            <a href={registerHref("company")} className="jh-btn jh-btn-ghost">
              Become a hiring partner
            </a>
          </div>
        </R>
        <R d={260}>
          <div className="jh-final-pass">
            <BuilderPass />
          </div>
        </R>
        <R d={320}>
          <p className="jh-final-note">
            {BRAND.wordmark} {BRAND.byline}
          </p>
        </R>
      </div>
    </section>
  )
}

/* ═══ FOOTER ════════════════════════════════════════════════════════════ */

export function Footer() {
  const social = SOCIAL.filter((s) => s.url)

  return (
    <footer className="jh-foot">
      <div className="jh-wrap">
        <div className="jh-foot-top">
          <div className="jh-foot-brand">
            <b>{BRAND.wordmark}</b>
            <i>{BRAND.byline}</i>
            <p>
              An AI engineering hiring arena where builders solve real challenges and companies
              discover talent by what it ships.
            </p>
            {CONTACT.confirmed ? (
              <a
                href={`mailto:${CONTACT.email}`}
                className="jh-link"
                style={{ marginTop: 18, fontSize: 14.5 }}
              >
                {CONTACT.email}
              </a>
            ) : null}
          </div>

          {FOOTER_COLS.map((col) => (
            <nav className="jh-foot-col" key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href}>{l.label}</a>
                    ) : (
                      <span title="Coming soon">{l.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="jh-foot-bot">
          <span>
            © {new Date().getFullYear()} {BRAND.name} by {BRAND.parent}
          </span>
          {social.length ? (
            <div className="jh-foot-social">
              {social.map((s) => (
                <a key={s.label} href={s.url!} target="_blank" rel="noreferrer noopener">
                  {s.label}
                </a>
              ))}
            </div>
          ) : null}
          <a href="#top" className="jh-link" style={{ fontSize: 13.5, fontWeight: 500 }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

/* ═══ STICKY MOBILE CTA ═════════════════════════════════════════════════ */

export function StickyCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.9
      const atEnd =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 240
      setShow(past && !atEnd)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`jh-sticky ${show ? "show" : ""}`} aria-hidden={!show}>
      <a
        href={registerHref("participant")}
        className="jh-btn jh-btn-sm jh-btn-p"
        tabIndex={show ? 0 : -1}
      >
        Join JobHackathon
      </a>
      <a
        href={registerHref("company")}
        className="jh-btn jh-btn-sm jh-btn-s"
        tabIndex={show ? 0 : -1}
      >
        Partner
      </a>
    </div>
  )
}
