/* ──────────────────────────────────────────────────────────────────────────
   JOBHACKATHON — sticker icon set
   ──────────────────────────────────────────────────────────────────────────
   Hand-drawn, risograph-print feeling: one 40×40 grid, a single 2px ink
   stroke weight, flat pastel fills, and a small accent mark on each so they
   read as printed stickers rather than a downloaded icon font.

   Rules, so the set stays coherent as it grows:
     · viewBox 0 0 40 40, nothing outside it
     · stroke-width 2 for structure, 1.8 for detail, 2.6 only for antennae
     · fills come from the pastel tokens, never from --acid (that is reserved
       for the "verified" signal and would dilute it)
     · stroke-linecap / linejoin round, always
   ────────────────────────────────────────────────────────────────────────── */

const INK = "#15140f"

type S = { size?: number; className?: string }

function Svg({ size = 40, className, children }: S & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

/* ─── the run: build → submit → evaluate → discover ──────────────────── */

/** Code brackets around a block — BUILD. */
export function StBuild(p: S) {
  return (
    <Svg {...p}>
      <rect x="5" y="9" width="30" height="24" rx="3" fill="#bcd9ff" strokeWidth="2" />
      <path d="M5 15h30" strokeWidth="2" />
      <circle cx="9" cy="12" r="1.1" fill={INK} stroke="none" />
      <circle cx="13" cy="12" r="1.1" fill={INK} stroke="none" />
      <path d="M16 20.5 12.5 24l3.5 3.5M24 20.5 27.5 24 24 27.5M21.5 19.5l-3 9" strokeWidth="2" />
      <path d="M36.5 4.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z" fill={INK} stroke="none" />
    </Svg>
  )
}

/** A package going up — SUBMIT. */
export function StSubmit(p: S) {
  return (
    <Svg {...p}>
      <path d="M6 20.5V33a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V20.5" fill="#ffcfa3" strokeWidth="2" />
      <path d="M20 5.5v18M13.5 12 20 5.5 26.5 12" strokeWidth="2" />
      <path d="M6 20.5h9l2 4h6l2-4h9" strokeWidth="2" fill="none" />
      <path d="M3.5 26l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="#1d3a8f" stroke="none" />
    </Svg>
  )
}

/** A checklist under a lens — EVALUATE. */
export function StEvaluate(p: S) {
  return (
    <Svg {...p}>
      <rect x="6" y="4.5" width="21" height="27" rx="2.5" fill="#e6d9ff" strokeWidth="2" />
      <path d="M11 12h8M11 17h11M11 22h6" strokeWidth="1.8" />
      <circle cx="27" cy="25" r="8" fill="#fffdf2" strokeWidth="2" />
      <path d="M23.5 25l2.6 2.6 4.8-5.2" strokeWidth="2" />
      <path d="M32.8 30.8 37 35" strokeWidth="2.6" />
    </Svg>
  )
}

/** A spotlight finding someone — DISCOVER. */
export function StDiscover(p: S) {
  return (
    <Svg {...p}>
      <path d="M20 4.5 32 16H8z" fill="#ffc4d6" strokeWidth="2" />
      <path d="M8 16h24l-4 6H12z" fill="#ffc4d6" strokeWidth="2" />
      <circle cx="20" cy="29" r="5" fill="#a8e6c4" strokeWidth="2" />
      <path d="M11.5 37a8.5 8.5 0 0 1 17 0" strokeWidth="2" />
      <path d="M4.5 9.5 2 7M35.5 9.5 38 7" strokeWidth="2" />
    </Svg>
  )
}

/* ─── facts and chrome ───────────────────────────────────────────────── */

/** Calendar — dates and deadlines. */
export function StCalendar(p: S) {
  return (
    <Svg {...p}>
      <path d="M11 4.5v4M29 4.5v4" strokeWidth="2.6" />
      <rect x="5" y="7.5" width="30" height="27" rx="3" fill="#bcd9ff" strokeWidth="2" />
      <path d="M5 15h30" strokeWidth="2" />
      <circle cx="13" cy="22" r="1.6" fill={INK} stroke="none" />
      <circle cx="20" cy="22" r="1.6" fill={INK} stroke="none" />
      <circle cx="27" cy="22" r="1.6" fill="#1d3a8f" stroke="none" />
      <circle cx="13" cy="28.5" r="1.6" fill={INK} stroke="none" />
    </Svg>
  )
}

/** Four arenas — the track picker. */
export function StTracks(p: S) {
  return (
    <Svg {...p}>
      <rect x="5" y="5" width="13" height="13" rx="2.5" fill="#ffcfa3" strokeWidth="2" />
      <rect x="22" y="5" width="13" height="13" rx="2.5" fill="#a8e6c4" strokeWidth="2" />
      <rect x="5" y="22" width="13" height="13" rx="2.5" fill="#e6d9ff" strokeWidth="2" />
      <rect x="22" y="22" width="13" height="13" rx="2.5" fill="#ffc4d6" strokeWidth="2" />
      <path d="M26 28.5l2 2 4-4.5" strokeWidth="2" />
    </Svg>
  )
}

/** Two figures — solo or team. */
export function StTeam(p: S) {
  return (
    <Svg {...p}>
      <circle cx="15" cy="13" r="5.5" fill="#ffcfa3" strokeWidth="2" />
      <path d="M5 33a10 10 0 0 1 20 0" fill="#ffcfa3" strokeWidth="2" />
      <circle cx="29" cy="15" r="4.5" fill="#bcd9ff" strokeWidth="2" />
      <path d="M26 33a9 9 0 0 1 9-9" strokeWidth="2" fill="none" />
      <path d="M35 24a9 9 0 0 1 0 9" strokeWidth="2" fill="none" />
    </Svg>
  )
}

/** A repository — the artefact that can actually be opened. */
export function StRepo(p: S) {
  return (
    <Svg {...p}>
      <path d="M8 6.5h20l6 6V33a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2z" fill="#a8e6c4" strokeWidth="2" />
      <path d="M27.5 6.5v6.5H34" strokeWidth="2" />
      <path d="M12 20h12M12 25h16M12 30h8" strokeWidth="1.8" />
    </Svg>
  )
}

/** A stage with a mic — the finale. */
export function StStage(p: S) {
  return (
    <Svg {...p}>
      <rect x="15.5" y="4.5" width="9" height="16" rx="4.5" fill="#e6d9ff" strokeWidth="2" />
      <path d="M11 17.5a9 9 0 0 0 18 0" strokeWidth="2" />
      <path d="M20 26.5V31" strokeWidth="2" />
      <path d="M6 36.5l5-5.5h18l5 5.5z" fill="#ffcfa3" strokeWidth="2" />
      <path d="M35.5 7.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="#1d3a8f" stroke="none" />
    </Svg>
  )
}

/** A badge — recognition, not a prize promise. */
export function StBadge(p: S) {
  return (
    <Svg {...p}>
      <circle cx="20" cy="16" r="11" fill="#ffcfa3" strokeWidth="2" />
      <path d="M15.5 16.2l3 3 6-6.4" strokeWidth="2" />
      <path d="M13.5 25.5 11 37l9-4.5 9 4.5-2.5-11.5" fill="#ffc4d6" strokeWidth="2" />
    </Svg>
  )
}

/** A compass — guidance, mentors. */
export function StMentor(p: S) {
  return (
    <Svg {...p}>
      <circle cx="20" cy="20" r="15" fill="#bcd9ff" strokeWidth="2" />
      <path d="M26 14l-3.5 8.5L14 26l3.5-8.5z" fill="#fffdf2" strokeWidth="2" />
      <circle cx="20" cy="20" r="1.6" fill={INK} stroke="none" />
    </Svg>
  )
}

/** A handshake-free partnership mark: two interlocking rings. */
export function StPartner(p: S) {
  return (
    <Svg {...p}>
      <circle cx="15" cy="20" r="9.5" fill="#a8e6c4" strokeWidth="2" />
      <circle cx="25" cy="20" r="9.5" fill="none" strokeWidth="2" />
      <path d="M20 12.2a9.5 9.5 0 0 0 0 15.6" strokeWidth="2" />
      <path d="M36 11l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="#1d3a8f" stroke="none" />
    </Svg>
  )
}

/* ─── a tiny inline mark used inside running text ─────────────────────── */

export function StSpark({ size = 14, color = "#1d3a8f" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 0l1.3 3.4L10.8 4.7 7.4 6 6 9.4 4.7 6 1.2 4.7 4.7 3.4z" fill={color} />
    </svg>
  )
}
