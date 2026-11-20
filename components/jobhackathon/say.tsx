"use client"

/* ──────────────────────────────────────────────────────────────────────────
   SayTurn — the page's one piece of theatre.

   A sentence types itself in word by word. The words that are only claims
   get marked with a highlighter, then collapse out of the line entirely,
   leaving behind the part a reviewer could actually verify. A sticker tag
   lands in the gutter to name what just happened.

   The point is that the sentence demonstrates the argument instead of
   stating it: everything unfalsifiable disappears, and what remains is
   the thing you built.

   Gutter and body ship together as one component because the tag in the
   gutter is driven by the same timeline as the words in the body.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef } from "react"

export type Piece =
  | string /* plain word run */
  | { claim: string } /* highlighted, then removed */
  | { em: string } /* serif italic, kept */

const words = (run: string) => run.split(/\s+/).filter(Boolean)

export function SayTurn({
  eyebrow,
  stamp,
  speaker = "JobHackathon",
  initial = "J",
  pieces,
  tag = "Claims removed",
  tagTint = "jh-tag-peach",
}: {
  eyebrow: string
  stamp: string
  speaker?: string
  initial?: string
  pieces: Piece[]
  tag?: string
  tagTint?: string
}) {
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const tagRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = bodyRef.current
    if (!el) return

    const spans = Array.from(el.querySelectorAll<HTMLElement>(".w"))
    const claims = spans.filter((s) => s.classList.contains("f"))

    /* Lock each word's natural width so the collapse has a start value —
       max-width cannot animate from `none`. */
    for (const s of spans) s.style.maxWidth = `${s.scrollWidth + 20}px`

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduced || !("IntersectionObserver" in window)) {
      for (const s of spans) s.classList.add("in")
      for (const c of claims) c.classList.add("gone")
      return
    }

    const timers: number[] = []
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)

          spans.forEach((s, i) => {
            timers.push(window.setTimeout(() => s.classList.add("in"), i * 70))
          })

          if (!claims.length) continue
          timers.push(
            window.setTimeout(
              () => {
                for (const c of claims) c.classList.add("gone")
                const t = tagRef.current
                if (!t) return
                t.classList.add("in")
                timers.push(window.setTimeout(() => t.classList.remove("in"), 2400))
              },
              spans.length * 70 + 700,
            ),
          )
        }
      },
      { threshold: 0.3 },
    )

    io.observe(el)
    return () => {
      io.disconnect()
      for (const t of timers) window.clearTimeout(t)
    }
  }, [])

  let k = 0

  return (
    <article className="jh-turn">
      <div className="jh-turn-gut">
        <span className="jh-turn-dot" aria-hidden="true" />
        <span className="jh-eb jh-eb-plain">{eyebrow}</span>
        <div className="jh-turn-meta">
          <span className="jh-turn-t">{stamp}</span>
          <span className="jh-turn-spk">
            <i aria-hidden="true">{initial}</i>
            {speaker}
          </span>
        </div>
        <div className="jh-turn-tagwrap">
          <span
            ref={tagRef}
            className={`jh-tag jh-tag-pop ${tagTint}`}
            style={{ ["--r" as string]: "3deg" }}
            aria-hidden="true"
          >
            {tag}
          </span>
        </div>
      </div>

      <div>
        <p ref={bodyRef} className="jh-say">
          {pieces.map((p) => {
            if (typeof p === "string") {
              return words(p).map((w) => (
                <span className="w" key={k++}>
                  {w}
                </span>
              ))
            }
            if ("claim" in p) {
              return words(p.claim).map((w) => (
                <span className="w f" key={k++}>
                  {w}
                </span>
              ))
            }
            return words(p.em).map((w) => (
              <span className="w em" key={k++}>
                {w}
              </span>
            ))
          })}
        </p>
      </div>
    </article>
  )
}
