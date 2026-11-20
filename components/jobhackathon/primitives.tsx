"use client"

/* ──────────────────────────────────────────────────────────────────────────
   JOBHACKATHON — shared primitives
   ──────────────────────────────────────────────────────────────────────────
   Scroll reveal, section scaffolding and the inline icon set.

   Motion policy: no animation library. An IntersectionObserver adds `.show`
   once, then unobserves. Everything else is a CSS transition. Users with
   `prefers-reduced-motion` get the final state immediately and no observer
   is ever created.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState, type ReactNode } from "react"

/* ─── reduced motion ────────────────────────────────────────────────────── */

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const on = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

/* ─── reveal ────────────────────────────────────────────────────────────── */

/** Adds `show` to the element the first time it scrolls into view. */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.classList.add("show")
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("show")
            io.unobserve(e.target)
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return ref
}

/** Reveal wrapper. `d` is a stagger delay in ms. */
export function R({
  children,
  d = 0,
  as: Tag = "div",
  className = "",
  ...rest
}: {
  children: ReactNode
  d?: number
  as?: "div" | "section" | "li" | "article" | "header"
  className?: string
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useReveal()
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`jh-r ${className}`.trim()}
      style={{ transitionDelay: `${d}ms`, ...(rest.style || {}) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ─── section scaffolding ───────────────────────────────────────────────── */

/**
 * The giant editorial type band that opens most sections.
 * `eyebrow` is the mono label, `children` the display headline.
 */
export function Band({
  id,
  eyebrow,
  children,
  lead,
  dark = false,
}: {
  id?: string
  eyebrow: string
  children: ReactNode
  lead?: ReactNode
  dark?: boolean
}) {
  return (
    <div className="jh-wrap jh-band" id={id}>
      <R>
        <span className={`jh-eb${dark ? "" : ""}`}>{eyebrow}</span>
      </R>
      <R d={70}>
        <h2 className="jh-giant">{children}</h2>
      </R>
      {lead ? (
        <R d={140}>
          <p className="jh-lead" style={{ marginTop: "clamp(22px,3vw,34px)" }}>
            {lead}
          </p>
        </R>
      ) : null}
    </div>
  )
}

/** A smaller section header for sections that sit inside a dark block. */
export function Head({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id?: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  return (
    <header id={id}>
      <R>
        <span className="jh-eb">{eyebrow}</span>
      </R>
      <R d={70}>
        <h2 className="jh-h2" style={{ marginTop: 18 }}>
          {title}
        </h2>
      </R>
      {lead ? (
        <R d={140}>
          <p className="jh-lead" style={{ marginTop: 20 }}>
            {lead}
          </p>
        </R>
      ) : null}
      {children}
    </header>
  )
}

/* ─── icons ─────────────────────────────────────────────────────────────── */
/* Hand-written so they share one stroke weight and never ship a sprite.    */

type IconProps = { size?: number; className?: string }

export function ArrowRight({ size = 16, className = "jh-ar" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowUpRight({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Check({ size = 11 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 6.3 4.7 9 10 3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Info({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 7.2v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="4.9" r=".9" fill="currentColor" />
    </svg>
  )
}

/** The JobHackathon mark: a bracket enclosing a signal dot. */
export function Mark({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 3.5h-5v17h5M15.5 3.5h5v17h-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    </svg>
  )
}
