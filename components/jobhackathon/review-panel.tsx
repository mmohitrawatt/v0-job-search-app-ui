"use client"

/* ──────────────────────────────────────────────────────────────────────────
   ReviewPanel — what a hiring partner actually sees.

   The companies section used to be a card grid identical to two other
   sections. This replaces it with the one object that makes the offer
   concrete: a queue of submissions, each already scored against the
   published rubric, with a shortlist action.

   Every value here is sample data and the panel says so in its own title
   bar — no invented candidate, score or company appears anywhere.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react"
import { Check, usePrefersReducedMotion } from "./primitives"

type Row = {
  id: string
  track: string
  bars: number[]
  state: "queued" | "reviewing" | "shortlisted"
}

/* Illustrative only — ids are placeholders, not real participants. */
const ROWS: Row[] = [
  { id: "builder-0233", track: "RAG", bars: [92, 78, 88], state: "shortlisted" },
  { id: "builder-0471", track: "Agents", bars: [84, 90, 71], state: "reviewing" },
  { id: "builder-0518", track: "Dev tools", bars: [67, 72, 64], state: "queued" },
  { id: "builder-0604", track: "Careers", bars: [88, 69, 80], state: "queued" },
]

const LABEL: Record<Row["state"], string> = {
  queued: "In queue",
  reviewing: "Reviewing",
  shortlisted: "Shortlisted",
}

export function ReviewPanel() {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  /* Walk the cursor down the queue so the panel reads as live triage. */
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % ROWS.length)
    }, 2200)
    return () => window.clearInterval(id)
  }, [reduced])

  return (
    <figure className="jh-rev" aria-labelledby="jh-rev-cap">
      <figcaption id="jh-rev-cap" className="jh-sr">
        An illustration of the hiring partner view: submissions arrive already scored against
        the challenge&rsquo;s published criteria, and can be shortlisted for a conversation.
        All values shown are sample data.
      </figcaption>

      <div className="jh-rev-bar" aria-hidden="true">
        <span className="jh-rev-dots">
          <i />
          <i />
          <i />
        </span>
        <b>Submissions</b>
        <span>· sample view</span>
        <span className="jh-rev-count">{ROWS.length} shown</span>
      </div>

      <div className="jh-rev-head" aria-hidden="true">
        <span>Builder</span>
        <span>Track</span>
        <span>Against the rubric</span>
        <span>Status</span>
      </div>

      <ul className="jh-rev-rows" aria-hidden="true">
        {ROWS.map((r, i) => (
          <li
            key={r.id}
            className={`jh-rev-row ${i === active ? "on" : ""} ${
              r.state === "shortlisted" ? "ok" : ""
            }`}
          >
            <span className="jh-rev-id">{r.id}</span>
            <span className="jh-rev-track">{r.track}</span>
            <span className="jh-rev-bars">
              {r.bars.map((b, bi) => (
                <i key={bi}>
                  <u style={{ ["--w" as string]: `${b}%` }} />
                </i>
              ))}
            </span>
            <span className="jh-rev-state">
              {r.state === "shortlisted" ? <Check size={11} /> : null}
              {LABEL[r.state]}
            </span>
          </li>
        ))}
      </ul>

      <div className="jh-rev-foot" aria-hidden="true">
        Scored against the criteria that challenge published — not a keyword match.
      </div>
    </figure>
  )
}
