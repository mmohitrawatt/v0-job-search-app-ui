"use client"

/* ──────────────────────────────────────────────────────────────────────────
   Navbar — sticky, compacts on scroll, inverts over the dark hero.
   Mobile opens a full-screen overlay with staggered links and a focus trap
   via `inert` on the page behind it.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react"
import Link from "next/link"
import { BRAND, NAV_LINKS, registerHref } from "@/lib/jobhackathon/content"
import { ArrowRight } from "./primitives"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  /* compact the bar once the hero starts leaving */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* lock the page behind the mobile overlay + close on Escape */
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <header className={`jh-nav ${scrolled ? "scrolled" : "on-dark"}`}>
        <div className="jh-wrap jh-nav-in">
          <Link href="/jobhackathon" className="jh-logo" aria-label={`${BRAND.name}, ${BRAND.byline}`}>
            <b>{BRAND.wordmark}</b>
            <span>{BRAND.byline}</span>
          </Link>

          <nav className="jh-nav-links" aria-label="Sections">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="jh-nav-cta">
            <a href={registerHref("company")} className="jh-btn jh-btn-sm jh-btn-s">
              Partner with us
            </a>
            <a href={registerHref("participant")} className="jh-btn jh-btn-sm jh-btn-acid">
              Join JobHackathon
            </a>
          </div>

          <button
            type="button"
            className={`jh-burger ${open ? "open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="jh-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>

      <div id="jh-mobile-menu" className={`jh-mob ${open ? "open" : ""}`} hidden={!open}>
        <nav aria-label="Sections">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="jh-mob-l"
              style={{ ["--i" as string]: i }}
              onClick={() => setOpen(false)}
            >
              <i>{String(i + 1).padStart(2, "0")}</i>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="jh-mob-foot">
          <a href={registerHref("participant")} className="jh-btn jh-btn-acid" onClick={() => setOpen(false)}>
            Join JobHackathon <ArrowRight />
          </a>
          <a href={registerHref("company")} className="jh-btn jh-btn-ghost" onClick={() => setOpen(false)}>
            Become a hiring partner
          </a>
        </div>
      </div>
    </>
  )
}
