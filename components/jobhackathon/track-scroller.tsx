"use client"

/* ──────────────────────────────────────────────────────────────────────────
   TrackScroller — the tracks, pinned.

   The section sticks to the viewport and the four arenas travel sideways as
   you scroll down through it. Vertical scroll distance is mapped 1:1 onto
   the horizontal distance the strip has to cover, so it never feels like
   the page has stopped responding.

   Below 900px, and whenever reduced motion is requested, this degrades to
   an ordinary vertical stack — a pinned sideways scroll on a phone is a
   trap, not a flourish.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react"
import { TRACKS, registerHref } from "@/lib/jobhackathon/content"
import { ArrowUpRight } from "./primitives"
import { StBuild, StEvaluate, StRepo, StTracks } from "./stickers"

const ICONS = [StBuild, StRepo, StTracks, StEvaluate]
const TINTS = ["jh-tag-sky", "jh-tag-mint", "jh-tag-lav", "jh-tag-peach", "jh-tag-rose"]
const ROTS = ["-2deg", "1.5deg", "-1deg", "2deg", "-1.5deg"]
const PANEL = ["var(--sky)", "var(--mint)", "var(--lav)", "var(--peach)"]

function Card({ i }: { i: number }) {
  const t = TRACKS[i]
  const Icon = ICONS[i % ICONS.length]
  return (
    <article className="jh-gx-card" style={{ ["--panel" as string]: PANEL[i % PANEL.length] }}>
      <div className="jh-gx-card-top">
        <span className="jh-st jh-st-lg">
          <Icon />
        </span>
        <span className="jh-gx-n">{t.n}</span>
      </div>
      <h3>{t.title}</h3>
      <p>{t.summary}</p>
      <ul className="jh-gx-ex">
        {t.examples.map((e, ei) => (
          <li
            key={e}
            className={`jh-tag ${TINTS[ei % TINTS.length]}`}
            style={{ ["--r" as string]: ROTS[ei % ROTS.length] }}
          >
            {e}
          </li>
        ))}
      </ul>
      <a href={registerHref("participant")} className="jh-gx-go">
        Enter this arena <ArrowUpRight size={14} />
      </a>
    </article>
  )
}

export function TrackScroller() {
  const outer = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)

  /* Decide the mode first. This flips `pinned`, which swaps the markup —
     so the scroll wiring cannot live in this effect: at the time it runs
     the pinned nodes do not exist yet and the refs are still null. */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)")
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const decide = () => setPinned(mq.matches && !rm.matches)
    decide()
    mq.addEventListener("change", decide)
    rm.addEventListener("change", decide)
    return () => {
      mq.removeEventListener("change", decide)
      rm.removeEventListener("change", decide)
    }
  }, [])

  /* Wire the scroll only once the pinned markup is actually mounted. */
  useEffect(() => {
    if (!pinned) return

    const o = outer.current
    const s = strip.current
    if (!o || !s) return

    let raf = 0
    let distance = 0

    const draw = () => {
      raf = 0
      const top = o.getBoundingClientRect().top
      const travel = o.offsetHeight - window.innerHeight
      if (travel <= 0) return
      const p = Math.min(1, Math.max(0, -top / travel))
      s.style.transform = `translate3d(${-(p * distance).toFixed(1)}px,0,0)`
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    /* Height the pinned section so one screen of vertical scroll buys
       exactly one screen of horizontal travel. */
    const measure = () => {
      distance = Math.max(0, s.scrollWidth - window.innerWidth)
      o.style.height = `${window.innerHeight + distance}px`
      draw()
    }

    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", measure)
    const ro = new ResizeObserver(measure)
    ro.observe(s)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", measure)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
      o.style.height = ""
    }
  }, [pinned])

  /* Stacked fallback — same cards, ordinary flow. */
  if (!pinned) {
    return (
      <div className="jh-gx-stack">
        {TRACKS.map((t, i) => (
          <Card key={t.slug} i={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="jh-gx" ref={outer}>
      <div className="jh-gx-pin">
        <div className="jh-gx-strip" ref={strip}>
          <div className="jh-gx-intro">
            <span className="jh-eb">Four arenas</span>
            <h3 className="jh-giant" style={{ marginTop: 16 }}>
              Pick where your
              <br />
              strengths <em className="jh-it">show clearest.</em>
            </h3>
            <p className="jh-lead" style={{ marginTop: 18 }}>
              Difficulty varies inside every track, so there is a way in at each level. Keep
              scrolling — the arenas move with you.
            </p>
            <span className="jh-gx-hint" aria-hidden="true">
              Scroll <ArrowUpRight size={13} />
            </span>
          </div>

          {TRACKS.map((t, i) => (
            <Card key={t.slug} i={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
