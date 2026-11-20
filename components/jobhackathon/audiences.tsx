"use client"

/* ──────────────────────────────────────────────────────────────────────────
   The three audiences the site has to serve at once.
     · ParticipantsSection — builders
     · CompaniesSection    — hiring partners (dark, for contrast and weight)
     · PartnersSection     — confirmed hiring partners, or an honest blank
     · SponsorsSection     — sponsorship + technology partners
     · MentorsSection      — mentors and judges, placeholder until confirmed

   No logo, person or number appears here unless it is in the content file.
   Every list renders an empty state rather than inventing a placeholder.
   ────────────────────────────────────────────────────────────────────────── */

import {
  COMPANY_BENEFITS,
  COMPANY_FLOW,
  CONTACT,
  HIRING_PARTNERS,
  MENTORS,
  MENTOR_PLACEHOLDER_COUNT,
  PARTICIPANT_BENEFITS,
  SPONSORS,
  SPONSOR_OPPORTUNITIES,
  TECH_PARTNERS,
  TECH_PARTNER_CATEGORIES,
  registerHref,
} from "@/lib/jobhackathon/content"
import { ArrowRight, ArrowUpRight, Band, Head, R } from "./primitives"
import { ReviewPanel } from "./review-panel"

/* ═══ PARTICIPANTS ══════════════════════════════════════════════════════ */

export function ParticipantsSection() {
  return (
    <section id="participants" style={{ background: "var(--paper2)" }}>
      <Band
        eyebrow="For builders"
        lead="You will leave with a project you can walk anyone through — and a review of it from people who build these systems for a living."
      >
        Build something <em className="jh-it">worth showing.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <div className="jh-grid">
          {PARTICIPANT_BENEFITS.map((b, i) => (
            <R key={b.title} className="jh-cell" d={(i % 4) * 60}>
              <span className="jh-cell-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </R>
          ))}
        </div>

        <R>
          <div className="jh-ctas" style={{ marginTop: 34 }}>
            <a href={registerHref("participant")} className="jh-btn jh-btn-p">
              Join JobHackathon <ArrowRight />
            </a>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ COMPANIES ═════════════════════════════════════════════════════════ */

export function CompaniesSection() {
  return (
    <section id="companies" className="jh-dark jh-sec">
      <div className="jh-wrap">
        <Head
          eyebrow="For companies"
          title={
            <>
              Don&rsquo;t just screen resumes.
              <br />
              <em className="jh-it" style={{ color: "var(--acid)" }}>
                Discover builders.
              </em>
            </>
          }
          lead="Give your hiring team another way to find AI engineering talent — through demonstrated work, problem solving and technical submissions you can actually open and read."
        />

        {/* the object that makes the offer concrete */}
        <R>
          <ReviewPanel />
        </R>

        <R>
          <ol className="jh-cflow">
            {COMPANY_FLOW.map((f, i) => (
              <li key={f} className={i === COMPANY_FLOW.length - 1 ? "jh-cflow-end" : undefined}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <span>{f}</span>
              </li>
            ))}
          </ol>
        </R>

        {/* a two-column rule-separated list, not the card grid the
            participants and sponsors sections use */}
        <ul className="jh-blist">
          {COMPANY_BENEFITS.map((b, i) => (
            <R as="li" key={b.title} d={(i % 2) * 70}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </R>
          ))}
        </ul>

        <R>
          <p
            className="jh-lead"
            style={{ marginTop: 32, fontSize: 14.5, color: "rgba(255,255,255,.48)" }}
          >
            A note on what this is not: JobHackathon does not promise reduced hiring cost or
            guaranteed hires. What it can do is let you see demonstrated work earlier, which may
            reduce repetitive early-stage screening effort.
          </p>
        </R>

        <R d={70}>
          <div className="jh-ctas" style={{ marginTop: 28 }}>
            <a href={registerHref("company")} className="jh-btn jh-btn-acid">
              Become a hiring partner <ArrowRight />
            </a>
            <a href={registerHref("company")} className="jh-btn jh-btn-ghost">
              Talk to the JobHackathon team
            </a>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ HIRING PARTNERS ═══════════════════════════════════════════════════ */

export function PartnersSection() {
  const has = HIRING_PARTNERS.length > 0
  return (
    <section className="jh-sec" style={{ background: "var(--paper)" }}>
      <div className="jh-wrap">
        <Head
          eyebrow="Hiring partners"
          title="The companies in the arena."
          lead={
            has
              ? "Companies taking part in this edition of JobHackathon."
              : undefined
          }
        />

        {has ? (
          <div className="jh-logos">
            {HIRING_PARTNERS.map((p) =>
              p.logo ? (
                <img key={p.name} src={p.logo} alt={p.name} loading="lazy" />
              ) : (
                <span key={p.name} className="jh-chip">
                  {p.name}
                </span>
              ),
            )}
          </div>
        ) : (
          <R>
            <div className="jh-empty">
              <span className="jh-eb jh-eb-plain">Confirming now</span>
              <p>Companies will be announced as partnerships are confirmed.</p>
              <div className="jh-empty-cta">
                <a href={registerHref("company")} className="jh-btn jh-btn-s jh-btn-sm">
                  Put your company here <ArrowUpRight />
                </a>
              </div>
            </div>
          </R>
        )}
      </div>
    </section>
  )
}

/* ═══ SPONSORS + TECHNOLOGY PARTNERS ════════════════════════════════════ */

export function SponsorsSection() {
  const hasSponsors = SPONSORS.length > 0
  const hasTech = TECH_PARTNERS.length > 0

  return (
    <section id="sponsors">
      <Band
        eyebrow="Sponsors"
        lead="JobHackathon brings together ambitious builders, companies, mentors and technology partners around real AI engineering challenges. There are several ways to stand behind that."
      >
        Power the next generation
        <br />
        of <em className="jh-it">AI builders.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <div className="jh-grid">
          {SPONSOR_OPPORTUNITIES.map((s, i) => (
            <R key={s.title} className="jh-cell" d={(i % 4) * 55}>
              <span className="jh-cell-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </R>
          ))}
        </div>

        {hasSponsors ? (
          <div className="jh-logos">
            {SPONSORS.map((p) =>
              p.logo ? <img key={p.name} src={p.logo} alt={p.name} loading="lazy" /> : null,
            )}
          </div>
        ) : null}

        <R>
          <div className="jh-ctas" style={{ marginTop: 34 }}>
            <a href={registerHref("sponsor")} className="jh-btn jh-btn-p">
              Become a sponsor <ArrowRight />
            </a>
          </div>
        </R>

        {/* ── technology partners ── */}
        <R>
          <div style={{ marginTop: "clamp(56px,7vw,96px)" }}>
            <span className="jh-eb">Technology partners</span>
            <h3 className="jh-h2" style={{ marginTop: 18, fontSize: "clamp(24px,2.6vw,36px)" }}>
              The stack the arena runs on.
            </h3>

            <ul className="jh-track-ex" style={{ marginTop: 22, gap: 8 }}>
              {TECH_PARTNER_CATEGORIES.map((c) => (
                <li key={c} className="jh-chip jh-chip-mono">
                  {c}
                </li>
              ))}
            </ul>

            {hasTech ? (
              <div className="jh-logos">
                {TECH_PARTNERS.map((p) =>
                  p.logo ? <img key={p.name} src={p.logo} alt={p.name} loading="lazy" /> : null,
                )}
              </div>
            ) : (
              <div className="jh-empty">
                <span className="jh-eb jh-eb-plain">In conversation</span>
                <p>Technology partners will be announced soon.</p>
                <div className="jh-empty-cta">
                  <a href={registerHref("sponsor")} className="jh-btn jh-btn-s jh-btn-sm">
                    Support the arena <ArrowUpRight />
                  </a>
                </div>
              </div>
            )}
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ MENTORS & JUDGES ══════════════════════════════════════════════════ */

export function MentorsSection() {
  const has = MENTORS.length > 0
  const slots = Array.from({ length: MENTOR_PLACEHOLDER_COUNT })

  return (
    <section id="mentors" style={{ background: "var(--paper2)" }}>
      <Band
        eyebrow="Mentors & judges"
        lead="Submissions are reviewed, and builders are mentored, by people who ship AI systems professionally. Names are published as each one is confirmed."
      >
        Learn from people
        <br />
        <em className="jh-it">building the future.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <div className="jh-mentors">
          {has
            ? MENTORS.map((m, i) => (
                <R as="article" key={m.name} className="jh-mentor" d={(i % 4) * 60}>
                  <div className="jh-mentor-ph">
                    {m.photo ? <img src={m.photo} alt="" loading="lazy" /> : null}
                  </div>
                  <h3>{m.name}</h3>
                  <p className="jh-mentor-role">
                    {m.role} · {m.company}
                  </p>
                  {m.expertise.length ? (
                    <ul className="jh-mentor-ex">
                      {m.expertise.map((e) => (
                        <li key={e} className="jh-chip jh-chip-mono">
                          {e}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {m.linkedin ? (
                    <a
                      href={m.linkedin}
                      className="jh-link"
                      style={{ marginTop: 14, fontSize: 14 }}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      LinkedIn <ArrowUpRight size={13} />
                    </a>
                  ) : null}
                </R>
              ))
            : slots.map((_, i) => (
                <R as="article" key={i} className="jh-mentor" d={(i % 4) * 60} aria-hidden="true">
                  <div className="jh-mentor-ph empty" />
                  <span className="jh-mentor-tba">To be announced</span>
                </R>
              ))}
        </div>

        {!has ? (
          <R>
            <p
              className="jh-lead"
              style={{ marginTop: 26, fontSize: 14.5, color: "var(--mute)" }}
            >
              Mentors and judges are being confirmed. If you build AI systems professionally and
              want to review submissions or mentor a track, we would like to hear from you
              {CONTACT.confirmed ? (
                <>
                  {" "}
                  — <a className="jh-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </>
              ) : (
                "."
              )}
            </p>
          </R>
        ) : null}

        <R d={80}>
          <div className="jh-ctas" style={{ marginTop: 26 }}>
            <a href={registerHref("company")} className="jh-btn jh-btn-s">
              Apply to mentor <ArrowRight />
            </a>
          </div>
        </R>
      </div>
    </section>
  )
}
