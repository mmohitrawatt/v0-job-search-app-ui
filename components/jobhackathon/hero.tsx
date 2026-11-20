"use client"

/* ──────────────────────────────────────────────────────────────────────────
   Hero — the dark opening, and the page's central idea.

   The right-hand panel is "the run": one submission moving through
   BUILD → SUBMIT → EVALUATE → DISCOVER, ending on "Talent discovered."
   That same four-beat is the structural metaphor the whole page is built
   on, so the hero is not decoration — it is the table of contents.

   Driven by a single phase counter rather than an animation library, so it
   stops dead on `prefers-reduced-motion` and shows the completed state.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react"
import { BRAND, HERO_FACTS, registerHref } from "@/lib/jobhackathon/content"
import { ArrowRight, Check, R, usePrefersReducedMotion } from "./primitives"

/* ─── the run ───────────────────────────────────────────────────────────── */

const STAGES = [
  { k: "build", v: "ai-support-engine" },
  { k: "submit", v: "repo · demo · docs" },
  { k: "evaluate", v: "11 criteria" },
  { k: "discover", v: "3 partners" },
] as const

/* Illustrative evaluation readout — labelled as a sample in the panel. */
const SCORES = [
  { t: "architecture", w: "86%" },
  { t: "ai implementation", w: "78%" },
  { t: "reliability", w: "91%" },
] as const

const PHASES = STAGES.length + 2 // stages, then scores, then the stamp

function RunPanel() {
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (reduced) {
      setPhase(PHASES)
      return
    }
    const id = window.setInterval(() => {
      setPhase((p) => (p >= PHASES + 1 ? 0 : p + 1))
    }, 1150)
    return () => window.clearInterval(id)
  }, [reduced])

  const showScores = phase >= STAGES.length + 1
  const showStamp = phase >= PHASES

  return (
    <figure className="jh-run" aria-labelledby="jh-run-cap">
      <figcaption id="jh-run-cap" className="jh-sr">
        An illustration of how a submission moves through JobHackathon: it is built, submitted,
        evaluated against published criteria, and then becomes visible to participating companies.
        Sample values.
      </figcaption>

      <div className="jh-run-bar" aria-hidden="true">
        <b>evaluation run</b>
        <span>· sample</span>
        <span className="jh-run-live">
          <i />
          live
        </span>
      </div>

      <div className="jh-run-body" aria-hidden="true">
        {STAGES.map((s, i) => {
          const done = phase > i
          const running = phase === i
          return (
            <div
              key={s.k}
              className={`jh-stage ${done ? "active" : ""} ${running ? "running" : ""}`}
            >
              <span className="jh-stage-dot" />
              <span className="jh-stage-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="jh-stage-k">{s.k}</span>
              <span className="jh-stage-v">{s.v}</span>
            </div>
          )
        })}

        <div className={`jh-scores ${showScores ? "show" : ""}`}>
          {SCORES.map((s) => (
            <div key={s.t} className="jh-score">
              <span>{s.t}</span>
              <span className="jh-score-bar">
                <i style={{ ["--w" as string]: s.w }} />
              </span>
              <span className="jh-score-ok">
                <Check size={12} />
              </span>
            </div>
          ))}
        </div>

        <div className={`jh-stamp ${showStamp ? "show" : ""}`}>
          <Check size={13} />
          Talent discovered
        </div>
      </div>
    </figure>
  )
}

/* ─── hero ──────────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section className="jh-hero" id="top">
      <div className="jh-wrap jh-hgrid">
        <div>
          <R>
            <span className="jh-badge">
              <span className="jh-badge-dot" />
              <b>{BRAND.wordmark}</b>
              <s>/</s>
              <i>{BRAND.byline}</i>
            </span>
          </R>

          <R d={80}>
            <h1 className="jh-h1">
              <span>Build real solutions.</span>
              <span>Prove your skills.</span>
              <em>Get discovered.</em>
            </h1>
          </R>

          <R d={150}>
            <p className="jh-hero-sub">
              {BRAND.name} is an AI engineering hiring arena connecting ambitious builders with
              companies through real-world challenges, technical evaluation and talent discovery.
            </p>
          </R>

          <R d={210}>
            <div className="jh-ctas jh-hero-ctas">
              <a href={registerHref("participant")} className="jh-btn jh-btn-acid">
                Join {BRAND.name} <ArrowRight />
              </a>
              <a href={registerHref("company")} className="jh-btn jh-btn-ghost">
                Become a hiring partner
              </a>
            </div>
          </R>

          <R d={270}>
            <dl className="jh-facts">
              {HERO_FACTS.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.note ? <em>{f.note}</em> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </R>

          <R d={330}>
            <p className="jh-powered">
              Powered by <b>{BRAND.parent}</b> — {BRAND.parentTagline}
            </p>
          </R>
        </div>

        <R d={200}>
          <RunPanel />
        </R>
      </div>
    </section>
  )
}
