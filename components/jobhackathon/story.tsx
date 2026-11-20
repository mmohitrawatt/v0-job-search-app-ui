"use client"

/* ──────────────────────────────────────────────────────────────────────────
   The narrative opening: what you get, why it is different, how it runs.
     · ValueStrip        — four facts, typographic, no cards
     · WhyJobHackathon   — claimed signal vs demonstrated signal
     · HowItWorks        — the six steps, as a run log
   ────────────────────────────────────────────────────────────────────────── */

import {
  PATH_JOBHACKATHON,
  PATH_TRADITIONAL,
  STEPS,
  VALUE_STRIP,
} from "@/lib/jobhackathon/content"
import { Band, Check, R } from "./primitives"
import { SayTurn } from "./say"
import {
  StBuild,
  StDiscover,
  StEvaluate,
  StRepo,
  StSubmit,
} from "./stickers"

/* ═══ VALUE STRIP ═══════════════════════════════════════════════════════ */

const STRIP_ICONS = [StBuild, StEvaluate, StDiscover, StRepo]

export function ValueStrip() {
  return (
    <div className="jh-strip">
      <div className="jh-wrap">
        <ul>
          {VALUE_STRIP.map((v, i) => {
            const Icon = STRIP_ICONS[i % STRIP_ICONS.length]
            return (
              <R as="li" key={v} d={i * 70}>
                <span className="jh-st jh-st-sm">
                  <Icon />
                </span>
                <span>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <em>{v}</em>
                </span>
              </R>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/* ═══ WHY ═══════════════════════════════════════════════════════════════ */

/**
 * A hundred marks standing for everything a reviewer could inspect about a
 * candidate. On the resume side only the handful of stated claims light up;
 * on the submission side all of it does, because all of it can be opened.
 *
 * This illustrates the idea — it is not a measured statistic and is never
 * captioned as one.
 */
function Picto({ verified }: { verified: boolean }) {
  const CELLS = 100
  const CLAIMS = 6
  return (
    <figure className="jh-picto-wrap">
      <div className="jh-picto" role="img" aria-label={
        verified
          ? "All of a submission can be inspected by a reviewer."
          : "Only the few claims written on a resume can be inspected."
      }>
        {Array.from({ length: CELLS }).map((_, i) => (
          <i
            key={i}
            className={verified || i < CLAIMS ? "on" : ""}
            style={{ ["--i" as string]: i }}
          />
        ))}
      </div>
      <figcaption className="jh-picto-k">
        <span>
          <b className="on" />
          {verified ? "All of it, open to review" : "The few stated claims"}
        </span>
        {/* the verified side has no grey cells, so it gets no second key */}
        {verified ? null : (
          <span>
            <b />
            Taken on trust
          </span>
        )}
      </figcaption>
    </figure>
  )
}

function Path({
  data,
  bold,
}: {
  data: typeof PATH_TRADITIONAL | typeof PATH_JOBHACKATHON
  bold?: boolean
}) {
  return (
    <div className={`jh-path ${bold ? "jh-path-b" : ""}`}>
      <div className="jh-path-head">
        <h3>{data.label}</h3>
        <span className={`jh-sig ${bold ? "jh-sig-ok" : ""}`}>Signal: {data.signal}</span>
      </div>

      <ul className="jh-flow">
        {data.steps.map((s, i) => (
          <li key={s} className={bold && i === data.steps.length - 1 ? "jh-flow-end" : undefined}>
            {s}
            {i < data.steps.length - 1 ? (
              <span className="jh-flow-ar" aria-hidden="true">
                {" "}
                →
              </span>
            ) : null}
          </li>
        ))}
      </ul>

      <ul className="jh-artefacts">
        {data.artefacts.map((a) => (
          <li key={a}>
            <span className={`jh-art-i ${bold ? "jh-art-ok" : ""}`} aria-hidden="true">
              {bold ? <Check /> : "?"}
            </span>
            {a}
          </li>
        ))}
      </ul>

      <Picto verified={Boolean(bold)} />

      <p className="jh-path-note">{data.note}</p>
    </div>
  )
}

export function WhyJobHackathon() {
  return (
    <section id="why">
      <Band
        eyebrow="Why JobHackathon"
        lead={
          <>
            Traditional hiring starts with a document about you. JobHackathon starts with something
            you made. Participants solve meaningful AI engineering problems and submit work that can
            be reviewed on its merits — run, read and questioned — rather than taken on trust.
          </>
        }
      >
        Your resume tells a story.
        <br />
        Your project <em className="jh-it">shows what you can do.</em>
      </Band>

      {/* The argument, demonstrated rather than stated: the claims strike
          through and vanish, and only the buildable part survives. */}
      <div className="jh-wrap">
        <SayTurn
          eyebrow="A resume, read closely"
          stamp="00 : 01"
          pieces={[
            "I am a",
            { claim: "passionate, results-driven" },
            "engineer",
            { claim: "with proven expertise in" },
            "AI, and",
            { em: "here is the thing I built." },
          ]}
          tag="Claims removed"
        />
      </div>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <R>
          <div className="jh-duel">
            <Path data={PATH_TRADITIONAL} />
            <Path data={PATH_JOBHACKATHON} bold />
          </div>
        </R>
      </div>
    </section>
  )
}

/* ═══ HOW IT WORKS ══════════════════════════════════════════════════════ */

export function HowItWorks() {
  return (
    <section id="how" style={{ background: "var(--paper2)" }}>
      <Band
        eyebrow="How it works"
        lead="Six steps from an empty editor to a conversation with a company that saw what you built."
      >
        From idea to <em className="jh-it">opportunity.</em>
      </Band>

      <div className="jh-wrap" style={{ paddingBottom: "clamp(54px,6.8vw,94px)" }}>
        <ol className="jh-steps">
          {STEPS.map((s) => (
            <R as="li" key={s.n} className="jh-step">
              <div className="jh-step-gut">
                <span className="jh-step-dot" aria-hidden="true" />
                <span className="jh-step-n">{s.n}</span>
                <span className="jh-step-s">{s.status}</span>
              </div>
              <div className="jh-step-body">
                <h3 className="jh-h3">{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </R>
          ))}
        </ol>
      </div>
    </section>
  )
}
