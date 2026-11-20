"use client"

/* ──────────────────────────────────────────────────────────────────────────
   The arena itself: what you can build, an example of a real brief, and the
   rubric it will be read against.
     · ChallengeTracks   — four tracks on a pinned horizontal scroller
     · ChallengePreview  — one worked example, clearly labelled
     · EvaluationSection — the eleven dimensions
   ────────────────────────────────────────────────────────────────────────── */

import {
  DIMENSIONS,
  EVALUATION_NOTES,
  EXAMPLE_CHALLENGE,
  registerHref,
} from "@/lib/jobhackathon/content"
import { Band, Info, R } from "./primitives"
import { TrackScroller } from "./track-scroller"


/* ═══ TRACKS ════════════════════════════════════════════════════════════ */

export function ChallengeTracks() {
  return (
    <section id="tracks" className="jh-island">
      {/* The arenas travel sideways while the section stays pinned. The
          intro copy lives inside the strip, so the band is just a marker. */}
      <TrackScroller />
    </section>
  )
}

/* ═══ EXAMPLE CHALLENGE ═════════════════════════════════════════════════ */

export function ChallengePreview() {
  const c = EXAMPLE_CHALLENGE
  return (
    <section id="challenges" style={{ background: "var(--paper2)" }}>
      <Band
        eyebrow="Real challenges"
        lead="Participating companies can bring meaningful AI engineering problems into the arena — and discover builders by watching how they think, build, test and solve."
      >
        Real problems. Real engineering.
        <br />
        <em className="jh-it">Real visibility.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <R>
          <article className="jh-ch">
            <div className="jh-ch-head">
              {c.isExample ? <span className="jh-chip jh-chip-ex">Example</span> : null}
              <span className="jh-chip jh-chip-mono">{c.backing}</span>
              <span className="jh-chip jh-chip-mono">{c.difficulty}</span>
            </div>

            <div className="jh-ch-body">
              <h3>{c.title}</h3>
              <p className="jh-ch-brief">{c.brief}</p>

              <dl className="jh-ch-meta">
                <div>
                  <dt>Skills in play</dt>
                  <dd>
                    {c.skills.map((s) => (
                      <span key={s} className="jh-chip jh-chip-mono">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>What you hand in</dt>
                  <dd>
                    {c.deliverables.map((d) => (
                      <span key={d} className="jh-chip">
                        {d}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </R>

        <R d={90}>
          <p
            className="jh-lead"
            style={{ marginTop: 26, fontSize: 14.5, color: "var(--mute)", maxWidth: "62ch" }}
          >
            This brief is illustrative. Live challenges — and the companies behind them — are
            published once those partnerships are confirmed.
          </p>
        </R>

        <R d={140}>
          <div className="jh-ctas" style={{ marginTop: 26 }}>
            <a href={registerHref("participant")} className="jh-btn jh-btn-p">
              Explore challenges <span className="jh-ar">→</span>
            </a>
            <a href={registerHref("company")} className="jh-btn jh-btn-s">
              Bring us a challenge
            </a>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ EVALUATION ════════════════════════════════════════════════════════ */

export function EvaluationSection() {
  return (
    <section id="evaluation">
      <Band
        eyebrow="Evaluation"
        lead="Every submission is read against published criteria. Here is what reviewers are actually looking for — and the question behind each one."
      >
        We evaluate what you build —
        <br />
        not just <em className="jh-it">what you claim.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <dl className="jh-dims">
          {DIMENSIONS.map((d) => (
            <R key={d.n} className="jh-dim">
              <span className="jh-dim-n">{d.n}</span>
              <dt className="jh-dim-name">{d.name}</dt>
              <dd className="jh-dim-asks">{d.asks}</dd>
            </R>
          ))}
        </dl>

        <div className="jh-notes">
          {EVALUATION_NOTES.map((n, i) => (
            <R key={i} d={i * 80}>
              <p className="jh-note">
                <Info />
                {n}
              </p>
            </R>
          ))}
        </div>
      </div>
    </section>
  )
}
