/* ──────────────────────────────────────────────────────────────────────────
   JOBHACKATHON — design system
   ──────────────────────────────────────────────────────────────────────────
   Scoped entirely under `.jh`. Every keyframe is `jh-` prefixed so nothing
   can collide with another page. Same convention as app/academy-survey and
   app/summer-internship.

   The system in one line:
     cool editorial paper · near-black ink · Jobingen navy · acid signal
     Inter for everything structural, Instrument Serif italic for ambition,
     JetBrains Mono for the evaluation run-log.

   Colour contract — `--acid` is a FILL, never a text colour on paper.
   Text sitting on acid is always `--ink`.
   ────────────────────────────────────────────────────────────────────────── */

export const CSS = `
/* ─── tokens ─────────────────────────────────────────────────────────── */
.jh {
  /* ── DARK-FIRST ──────────────────────────────────────────────────────
     The page runs dark by default and cream is spent as a highlight on a
     couple of sections only.

     The surface tokens keep their original names and simply resolve to
     dark values here, then flip back to cream inside .jh-island. That way
     every component rule written against --paper / --ink / --line works
     unchanged in both contexts — no rule needs a dark variant. */
  --paper:  #16160e;
  --paper2: #1f1f15;
  --paper3: #2b2b20;
  --line:   rgba(242,241,228,.13);
  --line2:  rgba(242,241,228,.24);

  --ink:   #f2f1e4;
  --ink2:  rgba(242,241,228,.74);
  --mute:  rgba(242,241,228,.54);
  --ghost: rgba(242,241,228,.36);

  --cream: #ffffeb;
  /* text on an accent fill is always dark, in every theme */
  --on-accent: #16160e;

  --navy:   #1d3a8f;
  --navy-d: #14286b;
  --navy-l: #e7ecfb;

  /* --acid is the verified / passed signal and is used for nothing else,
     so it keeps meaning. The pastels below are decorative fills only. */
  --acid:   #d6f24b;
  --acid-d: #aacc22;

  --lav:    #f0d7ff;
  --peach:  #ffa946;
  --mint:   #34d399;
  --sky:    #bcd9ff;
  --rose:   #ffbcf2;

  --blue:   #0041ca;
  --blue-d: #0033a3;
  --green:  #034f46;

  --amber:  #ffa946;
  --teal:   #034f46;
  --plum:   #6b3fa0;
  --rust:   #b4451f;

  --night:  #16160e;
  --night2: #23231a;
  --night3: #34342a;

  --ease:  cubic-bezier(.16,1,.3,1);
  --ease2: cubic-bezier(.76,0,.24,1);

  --wrap: 1280px;
  --pad:  clamp(20px,4vw,56px);
  --gut:  168px;

  /* Section headings are confident but not enormous. The one enormous
     moment on the page is --t-mega, spent exactly once, at the final call
     to action — spending it on every section is what makes a page feel
     endless and empty. */
  --t-giant: clamp(34px,4.5vw,64px);
  --t-mega:  clamp(52px,9.2vw,134px);
  --t-h1:    clamp(40px,4.4vw,61px);
  --t-h2:    clamp(30px,3.8vw,54px);
  --t-h3:    clamp(19px,1.7vw,25px);
  --t-lead:  clamp(16.5px,1.25vw,19px);

  --display: var(--jh-display), 'Bricolage Grotesque', system-ui, sans-serif;
  --serif:   var(--jh-serif), 'DM Serif Display', Georgia, serif;
  --sans:    var(--jh-body), 'Plus Jakarta Sans', system-ui, sans-serif;
  /* no separate mono family — the gutter uses the body face with tabular
     figures and wide tracking, which keeps the page to three families */
  --mono:    var(--jh-body), 'Plus Jakarta Sans', system-ui, sans-serif;

  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 17px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: clip;
}

/* ─── base ───────────────────────────────────────────────────────────── */
.jh *, .jh *::before, .jh *::after { box-sizing: border-box; }
.jh h1, .jh h2, .jh h3, .jh h4, .jh p, .jh ul, .jh ol, .jh dl, .jh dd, .jh figure { margin: 0; }
.jh ul, .jh ol { list-style: none; padding: 0; }
/* :where() keeps these element resets at zero specificity. Written plainly
   as ".jh a" / ".jh button" they score 0,1,1 and silently beat every
   single-class component rule (0,1,0) — which strips borders off button
   components and forces anchors to inherit the wrong text colour. */
.jh :where(a) { color: inherit; text-decoration: none; }
.jh :where(button) { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; }
.jh img { max-width: 100%; display: block; }
.jh ::selection { background: var(--acid); color: var(--ink); }

.jh :focus-visible {
  outline: 2.5px solid var(--navy);
  outline-offset: 3px;
  border-radius: 4px;
}
.jh-dark :focus-visible, .jh-hero :focus-visible, .jh-foot :focus-visible { outline-color: var(--acid); }

.jh-skip {
  position: absolute; left: -9999px; top: 0; z-index: 200;
  background: var(--ink); color: var(--paper);
  padding: 14px 22px; border-radius: 0 0 12px 0; font-weight: 600;
}
.jh-skip:focus { left: 0; }

.jh-sr {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

/* ─── layout ─────────────────────────────────────────────────────────── */
.jh-wrap { max-width: var(--wrap); margin: 0 auto; padding: 0 var(--pad); width: 100%; }
.jh-sec  { padding: clamp(54px,6.8vw,94px) 0; position: relative; }
.jh-sec-tight { padding: clamp(48px,6vw,80px) 0; }

/* A cream island. Flips the surface tokens back to light so every
   component inside it renders on paper without a single extra rule. */
.jh-island {
  --paper:  #ffffeb;
  --paper2: #f6f6e0;
  --paper3: #eeeed4;
  --line:   #e4e4d0;
  --line2:  #d2d2bc;
  --ink:    #16160e;
  --ink2:   #4a4a43;
  --mute:   #76766a;
  --ghost:  #b4b4a2;
  background: var(--paper);
  color: var(--ink);
}

/* A saturated full-bleed block, used once or twice for rhythm. */
.jh-block { background: var(--block, var(--green)); color: var(--cream); }
.jh-block {
  --line:  rgba(255,255,255,.18);
  --line2: rgba(255,255,255,.3);
  --ink:   #ffffeb;
  --ink2:  rgba(255,255,255,.78);
  --mute:  rgba(255,255,255,.58);
  --ghost: rgba(255,255,255,.4);
}

.jh-dark { background: var(--night); color: var(--ink); }
.jh-dark .jh-eb { color: var(--mute); }
.jh-dark .jh-lead { color: var(--ink2); }

.jh-rule { height: 1px; background: var(--line); border: 0; }

/* ─── type ───────────────────────────────────────────────────────────── */
.jh-eb {
  font-family: var(--mono);
  font-size: 11.5px; font-weight: 500;
  letter-spacing: .15em; text-transform: uppercase;
  color: var(--mute);
  display: inline-flex; align-items: center; gap: 9px;
}
.jh-eb::before {
  content: ''; width: 20px; height: 2px; border-radius: 2px;
  background: var(--acid); opacity: .9;
}
.jh-eb-plain::before { display: none; }

.jh-giant {
  font-family: var(--display);
  font-size: var(--t-giant);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -.035em;
  text-wrap: balance;
}
/* the single showpiece size */
.jh-mega {
  font-family: var(--display);
  font-size: var(--t-mega);
  font-weight: 400;
  line-height: .86;
  letter-spacing: -.035em;
  text-wrap: balance;
}
.jh-h2 {
  font-family: var(--display);
  font-size: var(--t-h2);
  font-weight: 600;
  line-height: 1.03;
  letter-spacing: -.03em;
  text-wrap: balance;
}
.jh-h3 {
  font-family: var(--display);
  font-size: var(--t-h3);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -.02em;
}
.jh-lead {
  font-size: var(--t-lead);
  line-height: 1.5;
  color: var(--ink2);
  max-width: 62ch;
  text-wrap: pretty;
}
.jh-it {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -.015em;
}
.jh-num { font-family: var(--mono); font-variant-numeric: tabular-nums; }

/* marker-pen highlight — used twice on the whole page, never decorative */
.jh-mark {
  background: linear-gradient(transparent 58%, var(--acid) 58% 94%, transparent 94%);
  padding: 0 .06em;
}

/* ─── buttons ────────────────────────────────────────────────────────── */
.jh-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 54px; padding: 0 26px;
  border-radius: 12px;
  font-size: 16px; font-weight: 600; letter-spacing: -.01em;
  white-space: nowrap;
  transition: background .3s, color .3s, border-color .3s, transform .5s var(--ease);
}
.jh-btn:active { transform: scale(.975); }
.jh-btn .jh-ar { transition: transform .4s var(--ease); }
.jh-btn:hover .jh-ar { transform: translateX(4px); }

/* Each variant is written as ".jh .jh-btn-*" (specificity 0,2,0) so it beats
   the ".jh a { color: inherit }" reset (0,1,1). Without this, every button
   rendered as an <a> inherits its surroundings' text colour — which makes
   .jh-btn-p ink-on-ink and invisible. */
.jh .jh-btn-p       { background: var(--ink); color: var(--paper); }
.jh .jh-btn-p:hover { background: var(--navy); color: var(--paper); }

.jh .jh-btn-acid       { background: var(--acid); color: var(--on-accent); }
.jh .jh-btn-acid:hover { background: #e3ff63; color: var(--on-accent); }

.jh .jh-btn-s       { border: 1.5px solid var(--line2); color: var(--ink); }
.jh .jh-btn-s:hover { border-color: var(--ink); background: var(--paper2); }

.jh .jh-btn-ghost       { border: 1.5px solid rgba(255,255,255,.24); color: #fff; }
.jh .jh-btn-ghost:hover { border-color: rgba(255,255,255,.6); background: rgba(255,255,255,.07); }

.jh-btn-sm { height: 44px; padding: 0 18px; font-size: 14.5px; border-radius: 10px; }
.jh-btn[disabled] { opacity: .5; cursor: not-allowed; }
.jh-btn[disabled]:active { transform: none; }

.jh-link {
  display: inline-flex; align-items: center; gap: 7px;
  font-weight: 600; font-size: 15.5px;
  border-bottom: 1.5px solid var(--line2);
  padding-bottom: 2px;
  transition: border-color .3s, color .3s;
}
.jh-link:hover { border-color: var(--ink); }
.jh-dark .jh-link { border-color: rgba(255,255,255,.3); }
.jh-dark .jh-link:hover { border-color: var(--acid); color: var(--acid); }

.jh-ctas { display: flex; flex-wrap: wrap; gap: 12px; }

/* ─── chips ──────────────────────────────────────────────────────────── */
.jh-chip {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 6px 13px; border-radius: 999px;
  border: 1px solid var(--line2);
  font-size: 13px; font-weight: 500; color: var(--ink2);
  background: var(--paper);
}
.jh-chip-mono { font-family: var(--mono); font-size: 11.5px; letter-spacing: .04em; }
.jh-dark .jh-chip { border-color: rgba(255,255,255,.16); background: rgba(255,255,255,.04); color: rgba(255,255,255,.76); }

.jh-chip-ex {
  background: var(--amber); border-color: var(--on-accent); color: var(--on-accent);
  font-family: var(--mono); font-size: 11px; font-weight: 700;
  letter-spacing: .1em; text-transform: uppercase;
}

/* ─── reveal ─────────────────────────────────────────────────────────── */
.jh-r { opacity: 0; transform: translateY(22px); }
.jh-r.show {
  opacity: 1; transform: none;
  transition: opacity .7s var(--ease), transform .7s var(--ease);
}

/* ═══ NAV ════════════════════════════════════════════════════════════ */
.jh-nav {
  position: fixed; inset: 0 0 auto 0; z-index: 100;
  transition: background .35s, border-color .35s, backdrop-filter .35s, height .35s var(--ease);
  border-bottom: 1px solid transparent;
  height: 80px;
}
.jh-nav-in { height: 100%; display: flex; align-items: center; gap: 28px; }
.jh-nav.scrolled {
  height: 64px;
  background: rgba(22,22,14,.82);
  backdrop-filter: saturate(180%) blur(16px);
  -webkit-backdrop-filter: saturate(180%) blur(16px);
  border-bottom-color: var(--line);
}
.jh-nav.on-dark:not(.scrolled) { color: #fff; }
/* Over the dark hero the secondary button has to invert, or it renders as
   ink text on near-black. Specificity 0,3,0 beats the .jh .jh-btn-s rule. */
.jh-nav.on-dark:not(.scrolled) .jh-btn-s {
  border-color: rgba(255,255,255,.3); color: #fff; background: transparent;
}
.jh-nav.on-dark:not(.scrolled) .jh-btn-s:hover {
  border-color: rgba(255,255,255,.65); background: rgba(255,255,255,.08); color: #fff;
}

.jh-logo { display: flex; flex-direction: column; line-height: 1; flex-shrink: 0; }
.jh-logo b { font-size: 17px; font-weight: 700; letter-spacing: -.045em; }
.jh-logo span {
  font-family: var(--serif); font-style: italic;
  font-size: 13px; opacity: .62; margin-top: 3px; letter-spacing: -.01em;
}

.jh-nav-links { display: flex; align-items: center; gap: 2px; margin-left: auto; }
.jh-nav-links a {
  padding: 9px 13px; border-radius: 8px;
  font-size: 14.5px; font-weight: 500; letter-spacing: -.008em;
  opacity: .78; transition: opacity .25s, background .25s;
}
.jh-nav-links a:hover { opacity: 1; background: rgba(242,241,228,.09); }
.jh-nav.on-dark:not(.scrolled) .jh-nav-links a:hover { background: rgba(255,255,255,.1); }

.jh-nav-cta { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

.jh-burger {
  display: none; width: 44px; height: 44px; margin-left: auto;
  align-items: center; justify-content: center; border-radius: 10px;
}
.jh-burger span {
  display: block; width: 19px; height: 1.6px; background: currentColor;
  position: relative; transition: background .2s;
}
.jh-burger span::before, .jh-burger span::after {
  content: ''; position: absolute; left: 0; width: 19px; height: 1.6px;
  background: currentColor; transition: transform .35s var(--ease);
}
.jh-burger span::before { top: -6px; }
.jh-burger span::after  { top: 6px; }
.jh-burger.open { color: #fff; }
.jh-burger.open span { background: transparent; }
.jh-burger.open span::before { transform: translateY(6px) rotate(45deg); }
.jh-burger.open span::after  { transform: translateY(-6px) rotate(-45deg); }

.jh-mob {
  position: fixed; inset: 0; z-index: 99;
  background: var(--night); color: #fff;
  display: flex; flex-direction: column;
  padding: 92px var(--pad) 32px;
  opacity: 0; pointer-events: none;
  transition: opacity .3s;
  overflow-y: auto;
}
.jh-mob.open { opacity: 1; pointer-events: auto; }
.jh-mob a.jh-mob-l {
  font-size: clamp(28px,7.5vw,42px); font-weight: 600; letter-spacing: -.04em;
  padding: 11px 0; border-bottom: 1px solid rgba(255,255,255,.1);
  display: flex; align-items: baseline; gap: 14px;
  opacity: 0; transform: translateY(16px);
}
.jh-mob.open a.jh-mob-l {
  opacity: 1; transform: none;
  transition: opacity .5s var(--ease) calc(var(--i) * 45ms + 90ms),
              transform .5s var(--ease) calc(var(--i) * 45ms + 90ms);
}
.jh-mob a.jh-mob-l i {
  font-family: var(--mono); font-style: normal;
  font-size: 12px; opacity: .4; font-weight: 400;
}
.jh-mob-foot { margin-top: auto; padding-top: 32px; display: grid; gap: 10px; }

/* ═══ HERO ═══════════════════════════════════════════════════════════ */
.jh-hero {
  background: var(--night); color: #fff;
  position: relative; overflow: hidden;
  padding: clamp(118px,15vw,168px) 0 clamp(56px,7vw,88px);
}
.jh-hero::before {
  content: ''; position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.028) 1px, transparent 1px);
  background-size: 68px 68px;
  -webkit-mask-image: radial-gradient(ellipse 90% 70% at 30% 0%, #000 20%, transparent 78%);
  mask-image: radial-gradient(ellipse 90% 70% at 30% 0%, #000 20%, transparent 78%);
  pointer-events: none;
}
.jh-hero::after {
  content: ''; position: absolute;
  width: 760px; height: 760px; right: -220px; top: -300px;
  background: radial-gradient(circle, rgba(29,58,143,.42), transparent 66%);
  pointer-events: none;
}

.jh-hgrid {
  position: relative; z-index: 1;
  display: grid; grid-template-columns: minmax(0,1.36fr) minmax(0,.9fr);
  gap: clamp(32px,5vw,72px); align-items: center;
}

.jh-badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 7px 14px 7px 11px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,.17);
  background: rgba(255,255,255,.045);
  font-size: 13px; font-weight: 500;
}
.jh-badge b { font-weight: 700; letter-spacing: -.02em; }
.jh-badge i { font-family: var(--serif); font-style: italic; opacity: .66; font-size: 13.5px; }
.jh-badge s { opacity: .3; text-decoration: none; }
.jh-badge-dot {
  width: 6px; height: 6px; border-radius: 50%; background: var(--acid);
  animation: jh-ping 2.4s var(--ease) infinite;
}

.jh-h1 {
  font-family: var(--display);
  font-size: var(--t-h1);
  font-weight: 600; line-height: .98; letter-spacing: -.035em;
  margin: 26px 0 22px;
}
.jh-h1 span { display: block; }
.jh-h1 em {
  display: block;
  font-family: var(--serif); font-style: italic; font-weight: 400;
  letter-spacing: -.025em; color: var(--acid);
}
.jh-hero-sub {
  font-size: var(--t-lead); line-height: 1.5;
  color: rgba(255,255,255,.66); max-width: 50ch;
  text-wrap: pretty;
}
.jh-hero-ctas { margin: 32px 0 38px; }

/* Grid rather than flex: auto-fit gives a clean 3→2→1 reflow with real
   row gaps, instead of wrapped rows colliding. */
.jh-facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(148px, 1fr));
  gap: 20px clamp(16px,2.4vw,28px);
  border-top: 1px solid rgba(255,255,255,.12);
  padding-top: 20px;
}
.jh-facts > div {
  min-width: 0;
  padding-left: clamp(14px,2.2vw,24px);
  border-left: 1px solid rgba(255,255,255,.12);
}
.jh-facts > div:first-child { border-left: 0; padding-left: 0; }
.jh-facts dt {
  font-family: var(--mono); font-size: 10.5px; font-weight: 500;
  letter-spacing: .13em; text-transform: uppercase;
  color: rgba(255,255,255,.44); margin-bottom: 6px;
}
.jh-facts dd { font-size: 15.5px; font-weight: 600; letter-spacing: -.015em; }
/* block, not inline: keeps every fact to the same two-line rhythm instead
   of letting the longer notes wrap one card and not the others */
.jh-facts dd em {
  display: block; margin-top: 2px;
  font-family: var(--serif); font-style: italic; font-weight: 400;
  opacity: .55; font-size: 14.5px;
}

.jh-powered {
  margin-top: 34px;
  font-size: 13.5px; color: rgba(255,255,255,.42);
  line-height: 1.5;
}
.jh-powered b { color: rgba(255,255,255,.82); font-weight: 600; }

/* ─── hero run panel ─────────────────────────────────────────────────── */
.jh-run {
  background: var(--night2);
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 50px 100px -40px rgba(0,0,0,.85);
}
.jh-run-bar {
  display: flex; align-items: center; gap: 10px;
  padding: 13px 17px;
  border-bottom: 1px solid rgba(255,255,255,.09);
  background: rgba(255,255,255,.022);
  font-family: var(--mono); font-size: 11.5px;
  color: rgba(255,255,255,.44);
}
.jh-run-bar b { color: rgba(255,255,255,.8); font-weight: 500; }
.jh-run-live {
  margin-left: auto; display: inline-flex; align-items: center; gap: 6px;
  color: var(--acid);
}
.jh-run-live i {
  width: 5px; height: 5px; border-radius: 50%; background: var(--acid);
  animation: jh-blink 1.5s step-end infinite;
}

.jh-run-body { padding: 18px 17px 20px; }

.jh-stage {
  display: grid; grid-template-columns: 15px 26px minmax(0,1fr) minmax(0,auto);
  align-items: center; gap: 11px;
  padding: 9px 0;
  font-family: var(--mono); font-size: 12.5px;
  color: rgba(255,255,255,.3);
  transition: color .45s var(--ease);
  position: relative;
}
.jh-stage + .jh-stage::before {
  content: ''; position: absolute; left: 7px; top: -9px; height: 18px;
  width: 1px; background: rgba(255,255,255,.1);
}
.jh-stage-dot {
  width: 11px; height: 11px; border-radius: 50%;
  border: 1.5px solid rgba(255,255,255,.22);
  background: var(--night2);
  justify-self: center;
  transition: background .45s var(--ease), border-color .45s var(--ease), box-shadow .45s;
}
.jh-stage-n { color: rgba(255,255,255,.26); font-size: 11px; }
.jh-stage-k { letter-spacing: .1em; text-transform: uppercase; font-weight: 500; }
.jh-stage-v {
  font-size: 11.5px; color: rgba(255,255,255,.3);
  opacity: 0; transform: translateX(-6px);
  transition: opacity .45s var(--ease), transform .45s var(--ease);
  text-align: right;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

.jh-stage.active { color: rgba(255,255,255,.95); }
.jh-stage.active .jh-stage-dot {
  background: var(--acid); border-color: var(--acid);
  box-shadow: 0 0 0 4px rgba(214,242,75,.13);
}
.jh-stage.active .jh-stage-n { color: var(--acid); }
.jh-stage.active .jh-stage-v { opacity: 1; transform: none; color: rgba(255,255,255,.52); }

.jh-stage.running { color: rgba(255,255,255,.8); }
.jh-stage.running .jh-stage-dot {
  background: transparent; border-color: var(--acid);
  animation: jh-ping2 1.1s var(--ease) infinite;
}
.jh-stage.running .jh-stage-v { opacity: 1; transform: none; }

.jh-scores {
  margin-top: 14px; padding-top: 15px;
  border-top: 1px dashed rgba(255,255,255,.12);
  display: grid; gap: 9px;
  opacity: 0; transform: translateY(8px);
  transition: opacity .5s var(--ease), transform .5s var(--ease);
}
.jh-scores.show { opacity: 1; transform: none; }
.jh-score {
  display: grid; grid-template-columns: 1fr 74px 16px;
  align-items: center; gap: 11px;
  font-family: var(--mono); font-size: 11px;
  color: rgba(255,255,255,.52);
}
.jh-score-bar { height: 4px; border-radius: 99px; background: rgba(255,255,255,.1); overflow: hidden; }
.jh-score-bar i {
  display: block; height: 100%; width: 0; border-radius: 99px;
  background: var(--acid);
  transition: width 1s var(--ease);
}
.jh-scores.show .jh-score-bar i { width: var(--w); }
.jh-score-ok {
  opacity: 0; color: var(--acid); font-size: 12px;
  transition: opacity .35s var(--ease) .75s;
}
.jh-scores.show .jh-score-ok { opacity: 1; }

.jh-stamp {
  margin: 18px auto 2px; width: fit-content;
  display: flex; align-items: center; gap: 9px;
  padding: 10px 20px; border-radius: 999px;
  background: var(--acid); color: var(--on-accent);
  font-family: var(--mono); font-size: 12px; font-weight: 700;
  letter-spacing: .11em; text-transform: uppercase;
  opacity: 0; transform: rotate(-3deg) scale(.82);
  transition: opacity .3s, transform .6s var(--ease);
}
.jh-stamp.show { opacity: 1; transform: rotate(-2deg) scale(1); }

/* ═══ VALUE STRIP ════════════════════════════════════════════════════ */
.jh-strip { border-bottom: 2px solid var(--ink); background: var(--paper2); }
.jh-strip ul {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 22px clamp(20px,3vw,40px);
  padding: 30px 0;
}
.jh-strip li { display: flex; align-items: center; gap: 14px; }
.jh-strip li b {
  display: block;
  font-family: var(--mono); font-size: 10.5px; font-weight: 500;
  color: var(--mute); letter-spacing: .1em; margin-bottom: 3px;
}
.jh-strip li em {
  font-style: normal; font-size: 15.5px; font-weight: 600;
  letter-spacing: -.025em; line-height: 1.2; display: block;
}

/* ═══ GIANT TYPE BAND ════════════════════════════════════════════════ */
/* padding-block only — the shorthand would reset .jh-wrap's horizontal
   padding and knock every section heading off the page grid */
.jh-band { padding-block: clamp(52px,6.6vw,92px) clamp(14px,1.8vw,24px); }
.jh-band .jh-eb { margin-bottom: clamp(20px,3vw,34px); }

/* ═══ WHY — the two paths ════════════════════════════════════════════ */
.jh-duel {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 1px; background: var(--line);
  border: 1px solid var(--line); border-radius: 18px;
  overflow: hidden; margin-top: clamp(26px,3.2vw,42px);
}
.jh-path { background: var(--paper); padding: clamp(26px,3.4vw,42px); }
.jh-path-b {
  background: var(--cream); color: #16160e;
  --line2: #d2d2bc; --ghost: #b4b4a2;
}

.jh-path-head {
  display: flex; align-items: center; justify-content: space-between;
  gap: 10px 16px; margin-bottom: 26px;
  padding-bottom: 18px; border-bottom: 1px solid var(--line);
  /* the signal pill is nowrap; without wrapping here it forces the whole
     panel wider than a 320px screen */
  flex-wrap: wrap;
}
.jh-path-b .jh-path-head { border-bottom-color: #e4e4d0; }
.jh-path-head h3 { font-size: 15px; font-weight: 600; letter-spacing: -.02em; }
.jh-sig {
  font-family: var(--mono); font-size: 10.5px; font-weight: 500;
  letter-spacing: .11em; text-transform: uppercase;
  padding: 5px 11px; border-radius: 999px;
  border: 1px solid var(--line2); color: var(--mute);
  white-space: nowrap;
}
.jh-sig-ok { background: var(--acid); border-color: var(--acid); color: var(--on-accent); font-weight: 700; }

.jh-flow { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-bottom: 28px; }
.jh-flow li {
  font-family: var(--mono); font-size: 11px; letter-spacing: .05em;
  text-transform: uppercase;
  padding: 6px 11px; border-radius: 7px;
  background: var(--paper2); color: var(--ink2);
}
.jh-path-b .jh-flow li { background: #ecead6; color: #3a382e; }
.jh-path-b .jh-flow li.jh-flow-end { background: var(--acid); color: var(--on-accent); font-weight: 700; }
.jh-flow-ar { color: var(--ghost); font-size: 11px; }
.jh-path-b .jh-flow-ar { color: #b4b4a2; }

.jh-artefacts { display: grid; gap: 11px; }
.jh-artefacts li {
  display: flex; align-items: center; gap: 11px;
  font-size: 15px; letter-spacing: -.012em; color: var(--ink2);
}
.jh-path-b .jh-artefacts li { color: #3a382e; }
.jh-art-i {
  flex-shrink: 0; width: 19px; height: 19px; border-radius: 5px;
  display: grid; place-items: center;
  border: 1.5px solid var(--line2);
  font-family: var(--mono); font-size: 10px; color: var(--ghost);
}
.jh-art-ok { background: var(--acid); border-color: var(--acid); color: var(--on-accent); }

.jh-path-note {
  margin-top: 26px; padding-top: 18px;
  border-top: 1px dashed var(--line2);
  font-family: var(--serif); font-style: italic;
  font-size: 17px; letter-spacing: -.012em; color: var(--mute);
}
.jh-path-b .jh-path-note { border-top-color: #d2d2bc; color: #76766a; }

/* ═══ RUN LOG — how it works + finalist journey ══════════════════════ */
.jh-steps { margin-top: clamp(26px,3.2vw,42px); }
.jh-step {
  display: grid; grid-template-columns: var(--gut) minmax(0,1fr);
  gap: clamp(22px,3vw,44px);
  padding: clamp(18px,2.2vw,26px) 0;
  position: relative;
}
.jh-step-gut { position: relative; padding-right: 26px; }
.jh-step-gut::after {
  content: ''; position: absolute; right: 0; top: 7px; bottom: -100%;
  width: 1px; background: var(--line2);
}
.jh-step:last-child .jh-step-gut::after { display: none; }
.jh-step-dot {
  position: absolute; right: -5.5px; top: 2px;
  width: 11px; height: 11px; border-radius: 50%;
  background: var(--paper); border: 1.5px solid var(--line2);
  transition: background .5s var(--ease), border-color .5s var(--ease), box-shadow .5s;
}
.jh-step.show .jh-step-dot {
  background: var(--acid); border-color: var(--ink);
  box-shadow: 0 0 0 4px rgba(214,242,75,.2);
}
.jh-step-n {
  font-family: var(--mono); font-size: 12px; font-weight: 500;
  color: var(--ghost); letter-spacing: .06em;
  transition: color .5s;
}
.jh-step.show .jh-step-n { color: var(--navy); }
.jh-step-s {
  display: block; margin-top: 7px;
  font-family: var(--mono); font-size: 10.5px;
  letter-spacing: .1em; text-transform: uppercase; color: var(--ghost);
}
.jh-step-body h3 { margin-bottom: 9px; }
.jh-step-body p { color: var(--ink2); max-width: 56ch; text-wrap: pretty; }

/* ═══ TRACKS ═════════════════════════════════════════════════════════ */
.jh-tracks { margin-top: clamp(24px,3vw,38px); border-top: 1px solid var(--line); }
.jh-track {
  display: grid; grid-template-columns: var(--gut) minmax(0,1fr) auto;
  gap: clamp(22px,3vw,44px); align-items: start;
  padding: clamp(22px,2.6vw,32px) 0;
  border-bottom: 1px solid var(--line);
  position: relative;
}
.jh-track::before {
  content: ''; position: absolute; left: -20px; right: -20px;
  top: 0; bottom: 0; background: var(--paper2);
  opacity: 0; transition: opacity .4s var(--ease); z-index: 0; border-radius: 12px;
}
.jh-track:hover::before { opacity: 1; }
.jh-track > * { position: relative; z-index: 1; }
.jh-track-n {
  font-family: var(--mono); font-size: 12px; color: var(--mute);
  letter-spacing: .06em;
  display: flex; flex-direction: column; align-items: flex-start; gap: 13px;
}
.jh-track-n > span { display: inline-flex; align-items: center; gap: 8px; }
.jh-track-n i {
  width: 9px; height: 9px; border-radius: 3px;
  background: var(--tint, var(--navy));
  transition: transform .4s var(--ease);
}
.jh-track:hover .jh-track-n i { transform: scale(1.5) rotate(45deg); }
.jh-track h3 {
  font-family: var(--display);
  font-size: clamp(22px,2.4vw,34px); font-weight: 600;
  letter-spacing: -.035em; line-height: 1.08; margin-bottom: 12px;
}
.jh-track p { color: var(--ink2); max-width: 52ch; margin-bottom: 18px; text-wrap: pretty; }
.jh-track-ex { display: flex; flex-wrap: wrap; gap: 7px; }
.jh-track-ar {
  width: 44px; height: 44px; border-radius: 50%;
  border: 1.5px solid var(--line2);
  display: grid; place-items: center;
  transition: background .4s, border-color .4s, color .4s, transform .5s var(--ease);
  flex-shrink: 0;
}
.jh-track:hover .jh-track-ar {
  background: var(--ink); border-color: var(--ink); color: var(--paper);
  transform: rotate(-45deg);
}

/* ═══ PINNED TRACK SCROLLER ══════════════════════════════════════════ */
/* The scroller is already a full-width child of its section, so it needs
   no bleed trick. "width: 100vw" would include the scrollbar gutter and
   push it a few px past the content edge at every desktop width. */
.jh-gx { position: relative; width: 100%; }
.jh-gx-pin {
  position: sticky; top: 0;
  height: 100vh; min-height: 620px;
  display: flex; flex-direction: column; justify-content: center;
  overflow: hidden; padding-top: 56px;
}
.jh-gx-strip {
  display: flex; align-items: stretch;
  gap: clamp(20px,2.4vw,34px);
  padding: 0 max(28px, 50vw - 600px);
  width: max-content; will-change: transform;
}
.jh-gx-strip::after { content: ''; flex: 0 0 max(28px, 50vw - 600px); }

.jh-gx-intro { flex: 0 0 min(400px, 76vw); align-self: center; }
/* smaller than a normal section heading: inside the strip it has to share
   the screen with a card, and an oversized intro pushes the whole strip
   off centre */
.jh-gx-intro h3 { font-size: clamp(28px,3.2vw,44px); line-height: 1.04; }
.jh-gx-intro .jh-lead { font-size: 15.5px; }
.jh-gx-hint {
  display: inline-flex; align-items: center; gap: 8px;
  margin-top: 26px;
  font-size: 12.5px; font-weight: 600; letter-spacing: .12em;
  text-transform: uppercase; color: var(--mute);
}
.jh-gx-hint svg { animation: jh-nudge 1.7s var(--ease) infinite; }

.jh-gx-card {
  flex: 0 0 min(400px, 80vw);
  display: flex; flex-direction: column;
  border: 2px solid var(--ink); border-radius: 20px;
  background: var(--paper);
  padding: clamp(22px,2.4vw,30px);
  box-shadow: 6px 6px 0 0 var(--ink);
  position: relative; overflow: hidden;
}
/* a tinted shoulder so the four cards read as four different places */
.jh-gx-card::before {
  content: ''; position: absolute; inset: 0 0 auto 0; height: 86px;
  background: var(--panel, var(--sky));
  border-bottom: 2px solid var(--ink);
}
.jh-gx-card > * { position: relative; z-index: 1; }
.jh-gx-card-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px;
}
.jh-gx-n {
  font-family: var(--display); font-size: 40px; font-weight: 700;
  letter-spacing: -.05em; color: var(--ink); opacity: .22;
}
.jh-gx-card h3 {
  font-family: var(--display);
  font-size: clamp(21px,1.9vw,26px); font-weight: 600;
  letter-spacing: -.035em; line-height: 1.1; margin-bottom: 11px;
}
.jh-gx-card p { font-size: 15px; color: var(--ink2); line-height: 1.5; }
/* the tags are rotated, so their corners rise above their box — they need
   more clearance than an unrotated row would */
.jh-gx-ex {
  display: flex; flex-wrap: wrap;
  column-gap: 7px; row-gap: 9px;
  margin-top: 26px;
}
.jh-gx-ex .jh-tag { font-size: 12.5px; padding: 5px 11px; }
.jh-gx-go {
  margin-top: auto; padding-top: 22px;
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 14.5px; font-weight: 600;
  transition: gap .3s var(--ease);
}
.jh-gx-go:hover { gap: 13px; }

/* stacked fallback */
.jh-gx-stack {
  display: grid; gap: 18px; margin-top: clamp(24px,3vw,38px);
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
}
.jh-gx-stack .jh-gx-card { flex: 1 1 auto; }

@keyframes jh-nudge {
  0%,100% { transform: translateX(0); }
  50%     { transform: translateX(5px); }
}

/* ═══ CHALLENGE PREVIEW ══════════════════════════════════════════════ */
.jh-ch {
  border: 1.5px solid var(--ink); border-radius: 18px;
  background: var(--paper); overflow: hidden;
  box-shadow: 10px 10px 0 -1px var(--ink);
  margin-top: clamp(24px,3vw,38px);
}
.jh-ch-head {
  display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
  padding: 15px 20px; border-bottom: 1.5px solid var(--ink);
  background: var(--paper2);
}
.jh-ch-body { padding: clamp(22px,3vw,34px); }
.jh-ch-body h3 {
  font-family: var(--display);
  font-size: clamp(22px,2.3vw,30px); font-weight: 600;
  letter-spacing: -.035em; line-height: 1.1; margin-bottom: 14px;
}
.jh-ch-brief { color: var(--ink2); max-width: 58ch; text-wrap: pretty; }
.jh-ch-meta {
  display: grid; grid-template-columns: repeat(auto-fit,minmax(190px,1fr));
  gap: 22px; margin-top: 26px; padding-top: 22px;
  border-top: 1px dashed var(--line2);
}
.jh-ch-meta dt {
  font-family: var(--mono); font-size: 10.5px; letter-spacing: .12em;
  text-transform: uppercase; color: var(--mute); margin-bottom: 9px;
}
.jh-ch-meta dd { display: flex; flex-wrap: wrap; gap: 6px; font-size: 15px; font-weight: 500; }

/* On wide screens the brief reads as a real document: prose left, the
   structured metadata beside it, rather than a narrow column of text with
   half the card empty. */
@media (min-width: 900px) {
  .jh-ch-body {
    display: grid; align-items: start;
    grid-template-columns: minmax(0,1.3fr) minmax(0,1fr);
    column-gap: clamp(32px,4vw,60px);
  }
  .jh-ch-body h3 { grid-column: 1 / -1; }
  .jh-ch-brief { max-width: 54ch; }
  .jh-ch-meta {
    grid-template-columns: minmax(0,1fr);
    margin-top: 0; padding-top: 0; border-top: 0;
    gap: 22px;
  }
}

/* ═══ FEATURE GRID ═══════════════════════════════════════════════════ */
.jh-grid {
  display: grid; grid-template-columns: repeat(auto-fit,minmax(248px,1fr));
  gap: 1px; background: var(--line);
  border: 1px solid var(--line); border-radius: 16px; overflow: hidden;
  margin-top: clamp(24px,3vw,38px);
}
.jh-dark .jh-grid { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.1); }
.jh-cell { background: var(--paper); padding: clamp(22px,2.6vw,30px); transition: background .35s; }
.jh-dark .jh-cell { background: var(--night); }
.jh-cell:hover { background: var(--paper2); }
.jh-dark .jh-cell:hover { background: var(--night2); }
.jh-cell-n {
  font-family: var(--mono); font-size: 11px; color: var(--ghost);
  letter-spacing: .08em; display: block; margin-bottom: 14px;
}
.jh-dark .jh-cell-n { color: rgba(255,255,255,.3); }
.jh-cell h3 { font-size: 17px; font-weight: 600; letter-spacing: -.025em; margin-bottom: 8px; }
.jh-cell p { font-size: 15px; color: var(--ink2); line-height: 1.5; text-wrap: pretty; }
.jh-dark .jh-cell p { color: rgba(255,255,255,.62); }

/* ═══ REVIEW PANEL — the hiring partner's view ═══════════════════════ */
.jh-rev {
  border: 2px solid rgba(255,255,255,.18); border-radius: 16px;
  background: var(--night2); overflow: hidden;
  margin-top: clamp(28px,3.5vw,46px);
  box-shadow: 0 40px 90px -46px rgba(0,0,0,.9);
}
.jh-rev-bar {
  display: flex; align-items: center; gap: 10px;
  padding: 13px 17px;
  border-bottom: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.03);
  font-size: 12.5px; color: rgba(255,255,255,.44);
}
.jh-rev-bar b { color: rgba(255,255,255,.88); font-weight: 600; }
.jh-rev-dots { display: inline-flex; gap: 5px; margin-right: 4px; }
.jh-rev-dots i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.16); }
.jh-rev-count { margin-left: auto; font-variant-numeric: tabular-nums; }

.jh-rev-head, .jh-rev-row {
  display: grid;
  grid-template-columns: minmax(0,1.1fr) minmax(0,.7fr) minmax(0,1.2fr) minmax(0,.8fr);
  gap: 16px; align-items: center;
  padding: 12px 17px;
}
.jh-rev-head {
  font-size: 10.5px; letter-spacing: .13em; text-transform: uppercase;
  color: rgba(255,255,255,.34);
  border-bottom: 1px solid rgba(255,255,255,.1);
}
.jh-rev-row {
  border-bottom: 1px solid rgba(255,255,255,.07);
  font-size: 13.5px; color: rgba(255,255,255,.64);
  transition: background .5s var(--ease), color .5s;
}
.jh-rev-row:last-child { border-bottom: 0; }
.jh-rev-row.on { background: rgba(255,255,255,.05); color: rgba(255,255,255,.92); }
.jh-rev-id { font-variant-numeric: tabular-nums; letter-spacing: .01em; }
.jh-rev-track { color: rgba(255,255,255,.5); }
.jh-rev-bars { display: flex; gap: 5px; }
.jh-rev-bars i { flex: 1; height: 5px; border-radius: 99px; background: rgba(255,255,255,.12); overflow: hidden; }
.jh-rev-bars u {
  display: block; height: 100%; width: var(--w); border-radius: 99px;
  background: rgba(255,255,255,.4);
  transition: background .5s, width .9s var(--ease);
}
.jh-rev-row.on .jh-rev-bars u { background: var(--acid); }
.jh-rev-row.ok .jh-rev-bars u { background: var(--acid); }
.jh-rev-state {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 12px; letter-spacing: .04em;
  color: rgba(255,255,255,.44);
}
.jh-rev-row.ok .jh-rev-state { color: var(--acid); font-weight: 600; }
.jh-rev-foot {
  padding: 13px 17px; border-top: 1px solid rgba(255,255,255,.1);
  background: rgba(255,255,255,.02);
  font-size: 12.5px; color: rgba(255,255,255,.4);
}

@media (max-width: 720px) {
  .jh-rev-head { display: none; }
  .jh-rev-row {
    grid-template-columns: minmax(0,1fr) auto;
    row-gap: 9px; padding: 14px 15px;
  }
  .jh-rev-bars { grid-column: 1 / -1; }
}

/* ═══ BENEFIT LIST (companies) ═══════════════════════════════════════ */
/* Deliberately not .jh-grid: the participants and sponsors sections use
   that, and three identical grids is what made the page feel repetitive. */
.jh-blist {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  column-gap: clamp(26px,4vw,64px);
  margin-top: clamp(28px,3.5vw,46px);
}
.jh-blist li {
  padding: 20px 0;
  border-top: 1px solid rgba(255,255,255,.14);
}
.jh-blist h3 {
  font-family: var(--display);
  font-size: 17px; font-weight: 600; letter-spacing: -.028em;
  margin-bottom: 7px;
}
.jh-blist p { font-size: 14.5px; line-height: 1.5; color: rgba(255,255,255,.6); }

/* ═══ COMPANY FLOW ═══════════════════════════════════════════════════ */
.jh-cflow {
  display: flex; flex-wrap: wrap; align-items: stretch; gap: 10px;
  margin-top: clamp(32px,4vw,48px);
}
.jh-cflow li {
  flex: 1 1 165px;
  padding: 18px; border-radius: 12px;
  border: 1px solid rgba(255,255,255,.14);
  background: rgba(255,255,255,.035);
  display: flex; flex-direction: column; gap: 11px;
  transition: border-color .4s, background .4s;
}
.jh-cflow li:hover { border-color: rgba(255,255,255,.34); background: rgba(255,255,255,.07); }
.jh-cflow li.jh-cflow-end { border-color: var(--acid); background: rgba(214,242,75,.07); }
.jh-cflow b {
  font-family: var(--mono); font-size: 10.5px; font-weight: 500;
  letter-spacing: .1em; color: rgba(255,255,255,.4);
}
.jh-cflow li.jh-cflow-end b { color: var(--acid); }
.jh-cflow span { font-size: 15px; font-weight: 500; letter-spacing: -.018em; line-height: 1.3; }

/* ═══ EMPTY STATES ═══════════════════════════════════════════════════ */
.jh-empty {
  border: 1.5px dashed var(--line2); border-radius: 16px;
  padding: clamp(32px,4.5vw,56px) clamp(22px,3vw,40px);
  text-align: center; margin-top: clamp(20px,2.6vw,32px);
  background: repeating-linear-gradient(135deg, transparent 0 11px, rgba(242,241,228,.04) 11px 22px);
}
.jh-dark .jh-empty {
  border-color: rgba(255,255,255,.2);
  background: repeating-linear-gradient(135deg, transparent 0 11px, rgba(255,255,255,.022) 11px 22px);
}
.jh-empty p {
  font-family: var(--serif); font-style: italic;
  font-size: clamp(19px,2.1vw,26px); letter-spacing: -.02em; color: var(--ink2);
  max-width: 34ch; margin: 0 auto;
}
.jh-dark .jh-empty p { color: rgba(255,255,255,.7); }
.jh-empty .jh-eb { margin-bottom: 16px; }
.jh-empty-cta { margin-top: 24px; display: flex; justify-content: center; }

.jh-slots {
  display: grid; grid-template-columns: repeat(auto-fill,minmax(132px,1fr));
  gap: 12px; margin-top: 28px;
}
.jh-slot {
  aspect-ratio: 16/7; border-radius: 10px;
  border: 1px dashed var(--line2);
  display: grid; place-items: center;
  font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em;
  text-transform: uppercase; color: var(--ghost);
}
.jh-dark .jh-slot { border-color: rgba(255,255,255,.14); color: rgba(255,255,255,.26); }

.jh-logos {
  display: grid; grid-template-columns: repeat(auto-fill,minmax(150px,1fr));
  gap: 14px; margin-top: 28px; align-items: center;
}
.jh-logos img { max-height: 36px; width: auto; margin: 0 auto; opacity: .72; }

/* ═══ EVALUATION ═════════════════════════════════════════════════════ */
.jh-dims { margin-top: clamp(24px,3vw,38px); border-top: 1px solid var(--line); }
.jh-dim {
  display: grid; grid-template-columns: 54px minmax(0,230px) minmax(0,1fr);
  gap: clamp(14px,2.4vw,32px); align-items: baseline;
  padding: 17px 0; border-bottom: 1px solid var(--line);
  transition: background .3s;
}
.jh-dim:hover { background: var(--paper2); }
.jh-dim-n { font-family: var(--mono); font-size: 11.5px; color: var(--ghost); }
.jh-dim-name { font-size: 16px; font-weight: 600; letter-spacing: -.025em; }
.jh-dim-asks {
  font-family: var(--serif); font-style: italic;
  font-size: 17px; letter-spacing: -.012em; color: var(--mute); text-wrap: pretty;
}
.jh-notes { margin-top: clamp(20px,2.6vw,32px); display: grid; gap: 14px; }
.jh-note {
  display: flex; gap: 13px; align-items: flex-start;
  padding: 16px 18px; border-radius: 12px;
  background: rgba(60,110,255,.12); border: 1px solid rgba(120,160,255,.3);
  font-size: 14.5px; line-height: 1.5; color: #b9ccff;
  max-width: 76ch;
}
.jh-note svg { flex-shrink: 0; margin-top: 2px; }

/* ═══ FINALE ═════════════════════════════════════════════════════════ */
.jh-finale { position: relative; overflow: hidden; }
.jh-finale::before {
  content: ''; position: absolute; left: 50%; bottom: -46%;
  width: min(1100px,135vw); aspect-ratio: 1;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(255,255,235,.1), rgba(255,255,235,0) 62%);
  pointer-events: none;
}
.jh-finale > * { position: relative; z-index: 1; }
.jh-finale-stage {
  margin-top: clamp(40px,5vw,68px);
  border-top: 1px solid rgba(255,255,255,.14);
  padding-top: clamp(28px,3.5vw,44px);
  display: grid; grid-template-columns: repeat(auto-fit,minmax(215px,1fr));
  gap: 26px;
}
.jh-finale-stage li { display: flex; gap: 13px; align-items: flex-start; font-size: 15.5px; }
.jh-finale-stage i {
  flex-shrink: 0; margin-top: 8px;
  width: 6px; height: 6px; border-radius: 50%; background: var(--acid);
}
.jh-finale-when {
  display: inline-flex; flex-wrap: wrap; align-items: center; gap: 11px;
  margin-top: 28px; padding: 11px 18px; border-radius: 12px;
  border: 1px dashed rgba(255,255,255,.26);
  font-family: var(--mono); font-size: 12px; letter-spacing: .06em;
  color: rgba(255,255,255,.6);
}

/* ═══ MENTORS ════════════════════════════════════════════════════════ */
.jh-mentors {
  display: grid; grid-template-columns: repeat(auto-fill,minmax(216px,1fr));
  gap: 16px; margin-top: clamp(24px,3vw,38px);
}
.jh-mentor {
  border: 1px solid var(--line); border-radius: 16px;
  background: var(--paper); padding: 20px;
  transition: border-color .35s, transform .5s var(--ease);
}
.jh-mentor:hover { border-color: var(--ink); transform: translateY(-3px); }
.jh-mentor-ph {
  aspect-ratio: 1; border-radius: 12px; margin-bottom: 16px;
  background: var(--paper2);
  display: grid; place-items: center;
  overflow: hidden; position: relative;
}
.jh-mentor-ph img { width: 100%; height: 100%; object-fit: cover; }
.jh-mentor-ph.empty::after {
  content: ''; position: absolute; inset: 0;
  background: repeating-linear-gradient(135deg, transparent 0 9px, rgba(242,241,228,.05) 9px 18px);
}
.jh-mentor h3 { font-size: 16px; font-weight: 600; letter-spacing: -.025em; }
.jh-mentor-role { font-size: 14px; color: var(--mute); margin-top: 3px; }
.jh-mentor-tba {
  font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em;
  text-transform: uppercase; color: var(--ghost);
}
.jh-mentor-ex { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 13px; }

/* ═══ JOBINGEN BRIDGE ════════════════════════════════════════════════ */
.jh-layers {
  display: grid; grid-template-columns: repeat(auto-fit,minmax(190px,1fr));
  gap: 1px; background: rgba(255,255,255,.12);
  border: 1px solid rgba(255,255,255,.12); border-radius: 16px;
  overflow: hidden; margin-top: clamp(24px,3vw,38px);
}
.jh-layer { background: var(--night); padding: clamp(22px,2.6vw,30px); transition: background .4s; }
.jh-layer:hover { background: var(--night2); }
.jh-layer b {
  font-family: var(--display);
  display: block; font-size: clamp(24px,2.6vw,34px); font-weight: 600;
  letter-spacing: -.04em; margin-bottom: 9px;
}
.jh-layer.jh-layer-end b { color: var(--acid); }
.jh-layer p { font-size: 14.5px; color: rgba(255,255,255,.58); line-height: 1.5; }

/* ═══ FAQ ════════════════════════════════════════════════════════════ */
.jh-faq-tabs { display: flex; flex-wrap: wrap; gap: 7px; margin-top: clamp(20px,2.6vw,32px); }
.jh-faq-tab {
  padding: 8px 15px; border-radius: 999px;
  border: 1px solid var(--line2);
  font-size: 13.5px; font-weight: 500; color: var(--ink2);
  transition: background .25s, color .25s, border-color .25s;
}
.jh-faq-tab:hover { border-color: var(--ink); }
.jh-faq-tab[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.jh-faq-tab i { font-family: var(--mono); font-style: normal; font-size: 11px; opacity: .55; margin-left: 5px; }

.jh-faqs { margin-top: 26px; border-top: 1px solid var(--line); }
.jh-faq { border-bottom: 1px solid var(--line); }
.jh-faq-q {
  width: 100%; display: grid; grid-template-columns: 42px 1fr 28px;
  gap: 12px; align-items: baseline;
  padding: 21px 0; text-align: left;
}
.jh-faq-q b {
  font-family: var(--mono); font-size: 11.5px; font-weight: 500;
  color: var(--ghost); transition: color .3s;
}
.jh-faq-q span {
  font-size: clamp(16.5px,1.5vw,19px); font-weight: 600;
  letter-spacing: -.025em; line-height: 1.32;
}
.jh-faq-q i { justify-self: end; align-self: center; width: 22px; height: 22px; position: relative; }
.jh-faq-q i::before, .jh-faq-q i::after {
  content: ''; position: absolute; left: 50%; top: 50%;
  background: var(--ink2); transition: transform .4s var(--ease);
}
.jh-faq-q i::before { width: 13px; height: 1.6px; transform: translate(-50%,-50%); }
.jh-faq-q i::after  { width: 1.6px; height: 13px; transform: translate(-50%,-50%); }
.jh-faq[data-open='true'] .jh-faq-q i::after { transform: translate(-50%,-50%) scaleY(0); }
.jh-faq[data-open='true'] .jh-faq-q b { color: var(--navy); }
.jh-faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s var(--ease); }
.jh-faq[data-open='true'] .jh-faq-a { grid-template-rows: 1fr; }
.jh-faq-a > div { overflow: hidden; }
.jh-faq-a p { padding: 0 46px 24px 54px; color: var(--ink2); max-width: 72ch; text-wrap: pretty; }

.jh-faq-help {
  margin-top: clamp(20px,2.6vw,32px);
  display: flex; flex-wrap: wrap; align-items: center; gap: 16px;
  padding: 22px 24px; border-radius: 16px;
  background: var(--paper2); border: 1px solid var(--line);
}
.jh-faq-help p { font-size: 15.5px; font-weight: 500; letter-spacing: -.02em; }
.jh-faq-help span { font-size: 14.5px; color: var(--mute); display: block; margin-top: 3px; font-weight: 400; }

/* ═══ FINAL CTA ══════════════════════════════════════════════════════ */
.jh-final { text-align: center; position: relative; overflow: hidden; }
.jh-final::before {
  content: ''; position: absolute; left: 50%; top: 30%;
  width: min(900px,120vw); aspect-ratio: 1; transform: translate(-50%,-30%);
  background: radial-gradient(circle, rgba(214,242,75,.1), transparent 62%);
  pointer-events: none;
}
.jh-final > * { position: relative; z-index: 1; }
.jh-final .jh-ctas { justify-content: center; margin-top: 34px; }
.jh-final .jh-lead { margin-inline: auto; }
.jh-final-note {
  margin-top: 30px; font-family: var(--mono); font-size: 11.5px;
  letter-spacing: .13em; text-transform: uppercase; color: rgba(255,255,255,.34);
}

/* ═══ SAY — word-by-word reveal, then the claims collapse out ════════ */
.jh-say {
  font-family: var(--display);
  font-size: clamp(27px,4.3vw,54px);
  font-weight: 600; line-height: 1.14; letter-spacing: -.035em;
  max-width: 20ch;
}
.jh-say .w {
  display: inline-block; vertical-align: top;
  margin-right: .22em; overflow: hidden;
  /* readable before the reveal runs: if the observer never fires, or JS
     is off, the sentence must still be legible */
  color: var(--mute);
  transition: color .45s var(--ease), opacity .4s,
              max-width .6s var(--ease2), margin .6s var(--ease2),
              padding .6s var(--ease2);
}
.jh-say .w.in { color: var(--ink); }
/* highlighter pen over the claim, before it goes */
.jh-say .w.f {
  background: linear-gradient(transparent 28%, #ffa94699 28% 90%, transparent 90%);
  padding: 0 .08em;
}
.jh-say .w.f.in { color: #8a4a00; }
.jh-say .w.f.gone {
  opacity: 0; max-width: 0 !important;
  margin-right: 0; padding: 0;
}
.jh-say .w.em {
  font-family: var(--serif); font-style: italic; font-weight: 400;
  letter-spacing: -.015em;
}
/* the gutter sticker that names what happened */
.jh-tag-pop {
  opacity: 0; transform: translateY(10px) rotate(var(--r,0deg)) scale(.8);
  transition: opacity .35s var(--ease), transform .55s var(--ease);
  position: absolute; top: 0; left: 0;
}
.jh-tag-pop.in { opacity: 1; transform: translateY(0) rotate(var(--r,0deg)) scale(1); }

/* ═══ TRANSCRIPT TURN — the gutter every section hangs off ═══════════ */
.jh-turn {
  display: grid; grid-template-columns: var(--gut) minmax(0,1fr);
  gap: clamp(22px,3vw,44px);
  position: relative;
  padding: clamp(26px,3.4vw,44px) 0;
}
.jh-turn-gut { position: relative; padding-right: 26px; }
/* a rule the height of this turn, so a single turn still reads as one —
   running it to the next turn leaves the dot orphaned when there is none */
.jh-turn-gut::after {
  content: ''; position: absolute; right: 0; top: 14px; bottom: 6px;
  width: 1px; background: var(--line2);
}
.jh-turn-dot {
  position: absolute; right: -4.5px; top: 3px;
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--ink);
}
.jh-turn-meta { margin-top: 12px; display: flex; flex-direction: column; gap: 7px; }
.jh-turn-t {
  font-variant-numeric: tabular-nums;
  font-size: 12.5px; font-weight: 600; color: var(--ink2);
  letter-spacing: .04em;
}
.jh-turn-spk {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 12.5px; color: var(--mute);
}
.jh-turn-spk i {
  width: 17px; height: 17px; border-radius: 50%;
  background: var(--ink); color: var(--paper);
  display: grid; place-items: center;
  font-style: normal; font-size: 9px; font-weight: 700;
}
.jh-turn-tagwrap { position: relative; height: 34px; margin-top: 16px; }

@media (max-width: 720px) {
  .jh-turn { grid-template-columns: minmax(0,1fr); gap: 14px; }
  .jh-turn-gut { padding-right: 0; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .jh-turn-gut::after { display: none; }
  .jh-turn-dot { position: static; }
  .jh-turn-meta { margin-top: 0; flex-direction: row; gap: 12px; }
  .jh-turn-tagwrap { margin-top: 0; height: auto; }
  .jh-tag-pop { position: static; }
}

/* ═══ STICKERS ═══════════════════════════════════════════════════════ */
/* The printed-sticker system. Icons sit on a tinted tile with a hard ink
   edge so they read as something stuck to the page, not an icon font. */
.jh-st {
  width: 54px; height: 54px; flex-shrink: 0;
  border: 2px solid var(--ink); border-radius: 14px;
  /* the tile stays cream in every theme: the icon artwork is drawn with a
     dark stroke, so a dark tile would erase it */
  background: #fffdf2; color: #15140f;
  border-color: #15140f;
  display: grid; place-items: center;
  box-shadow: 3px 3px 0 0 var(--ink);
  transition: transform .45s var(--ease), box-shadow .45s var(--ease);
}
.jh-st svg { width: 32px; height: 32px; }
.jh-st-sm { width: 42px; height: 42px; border-radius: 11px; box-shadow: 2px 2px 0 0 var(--ink); }
.jh-st-sm svg { width: 25px; height: 25px; }
.jh-st-lg { width: 72px; height: 72px; border-radius: 18px; box-shadow: 4px 4px 0 0 var(--ink); }
.jh-st-lg svg { width: 44px; height: 44px; }

a:hover > .jh-st, .jh-track:hover .jh-st, .jh-cell:hover .jh-st, li:hover > .jh-st {
  transform: translate(-2px,-2px) rotate(-3deg);
  box-shadow: 5px 5px 0 0 var(--ink);
}
.jh-dark .jh-st { background: var(--night2); border-color: #fff; box-shadow: 3px 3px 0 0 #fff; }

/* rotated sticker tag — pops in once, the way a stamp lands */
.jh-tag {
  display: inline-flex; align-items: center; gap: 6px;
  /* tags carry pastel fills, so their text is always the fixed dark */
  border: 1.5px solid var(--on-accent); border-radius: 999px;
  background: #fffdf2;
  padding: 6px 13px; font-size: 13px; font-weight: 600;
  white-space: nowrap; color: var(--on-accent);
  transform: rotate(var(--r,0deg));
}
.jh-r .jh-tag { opacity: 0; transform: translateY(10px) rotate(var(--r,0deg)) scale(.82); }
.jh-r.show .jh-tag {
  opacity: 1; transform: translateY(0) rotate(var(--r,0deg)) scale(1);
  transition: opacity .4s var(--ease), transform .6s var(--ease);
}
.jh-tag-lav   { background: var(--lav); }
.jh-tag-peach { background: var(--peach); }
.jh-tag-mint  { background: var(--mint); }
.jh-tag-sky   { background: var(--sky); }
.jh-tag-rose  { background: var(--rose); }
.jh-tag-acid  { background: var(--acid); }

/* ═══ ROTATED RIBBONS ════════════════════════════════════════════════ */
/* Two bands crossing at opposite angles, scrolling against each other. */
.jh-ribbons {
  position: relative; height: 212px; margin: clamp(20px,3vw,40px) 0;
  overflow: hidden;
}
/* The two bands cross off-centre and are explicitly stacked, so the ink
   band always stays readable where they overlap. */
.jh-rb {
  position: absolute; top: 44%; left: -10%; width: 120%; height: 54px;
  display: flex; align-items: center; overflow: hidden;
  border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink);
  background: var(--ink); color: var(--paper);
  transform: translateY(-50%) rotate(-5deg);
  z-index: 2;
}
.jh-rb-2 {
  top: 58%; z-index: 1;
  background: var(--lav); color: var(--ink);
  transform: translateY(-50%) rotate(4deg);
}
.jh-rb-t {
  display: flex; align-items: center; gap: 28px; padding-left: 28px;
  width: max-content; will-change: transform;
  animation: jh-marq 46s linear infinite;
}
.jh-rb-2 .jh-rb-t { animation-duration: 54s; animation-direction: reverse; }
.jh-rb-t span {
  display: inline-flex; align-items: center; gap: 28px;
  font-size: 16px; font-weight: 600; letter-spacing: -.02em; white-space: nowrap;
}
.jh-rb-t span::after {
  content: ''; width: 7px; height: 7px; border-radius: 50%;
  background: currentColor; opacity: .55;
}

/* ═══ BUILDER PASS ═══════════════════════════════════════════════════ */
.jh-pass {
  width: min(360px, 100%);
  border: 2px solid var(--on-accent); border-radius: 16px;
  background: #fffdf2; color: var(--on-accent);
  overflow: hidden; position: relative;
  box-shadow: 6px 6px 0 0 var(--on-accent);
  transform: rotate(-2deg);
}
.jh-pass-top {
  padding: 16px 18px; border-bottom: 2px dashed var(--on-accent);
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--acid); color: var(--on-accent);
}
.jh-pass-top b { font-size: 15px; font-weight: 700; letter-spacing: -.04em; }
.jh-pass-top i {
  font-family: var(--mono); font-style: normal;
  font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase;
}
.jh-pass-body { padding: 18px; display: grid; gap: 14px; }
.jh-pass-row { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; }
.jh-pass-row dt {
  font-family: var(--mono); font-size: 10px; letter-spacing: .13em;
  text-transform: uppercase; color: rgba(21,20,15,.55);
}
.jh-pass-row dd { font-size: 14.5px; font-weight: 600; letter-spacing: -.02em; }
.jh-pass-foot {
  border-top: 2px dashed var(--on-accent); padding: 13px 18px;
  display: flex; align-items: center; gap: 10px;
  font-family: var(--mono); font-size: 11px; letter-spacing: .1em;
  text-transform: uppercase; color: rgba(21,20,15,.55);
}
/* the punched holes of a real pass */
.jh-pass::before, .jh-pass::after {
  content: ''; position: absolute; width: 18px; height: 18px;
  border-radius: 50%; background: var(--paper);
  border: 2px solid var(--on-accent); top: 52px;
}
.jh-pass::before { left: -11px; }
.jh-pass::after  { right: -11px; }
/* the punch-outs show the surface behind the pass, so they follow it */
.jh-dark .jh-pass::before, .jh-dark .jh-pass::after { background: var(--night); }

/* ═══ PICTOGRAM ══════════════════════════════════════════════════════ */
/* A grid of marks standing in for a submission's reviewable surface,
   next to the handful of claims a resume offers. Illustrative of the
   idea, never labelled as a measured statistic. */
.jh-picto { display: grid; gap: 4px; grid-template-columns: repeat(20, 1fr); max-width: 420px; }
.jh-picto i {
  aspect-ratio: 1; border-radius: 2px;
  background: var(--line2);
  opacity: 0; transform: scale(.4);
}
.jh-r.show .jh-picto i {
  opacity: 1; transform: none;
  transition: opacity .3s var(--ease) calc(var(--i) * 6ms), transform .4s var(--ease) calc(var(--i) * 6ms);
}
.jh-picto i.on { background: var(--acid); }
.jh-picto-k {
  display: flex; flex-wrap: wrap; gap: 16px; margin-top: 16px;
  font-size: 13.5px; color: var(--ink2);
}
.jh-picto-k span { display: inline-flex; align-items: center; gap: 7px; }
.jh-picto-k b { width: 11px; height: 11px; border-radius: 3px; background: var(--line2); }
.jh-picto-k b.on { background: var(--acid); border: 1px solid var(--ink); }
.jh-picto-wrap { margin-top: 26px; padding-top: 22px; border-top: 1px dashed var(--line2); }
.jh-path-b .jh-picto-wrap { border-top-color: #d2d2bc; }
.jh-path-b .jh-picto i { background: #ddd9c2; }
.jh-path-b .jh-picto i.on { background: var(--acid); }
.jh-path-b .jh-picto-k { color: #76766a; }
.jh-path-b .jh-picto-k b { background: #ddd9c2; }
.jh-path-b .jh-picto-k b.on { background: var(--acid); border-color: #16160e; }
/* The pass sits slightly off-axis under the final call to action. It is
   rotated, so it needs clearance below or its corners cover the line that
   follows. */
.jh-final-pass {
  display: flex; justify-content: center;
  margin: 46px 0 34px;
}

/* ═══ MARQUEE ════════════════════════════════════════════════════════ */
.jh-marq {
  overflow: hidden; border-block: 1px solid var(--line);
  padding: 15px 0; background: var(--paper2);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}
.jh-marq-t {
  display: flex; align-items: center; gap: 34px; width: max-content;
  animation: jh-marq 44s linear infinite;
  will-change: transform;
}
.jh-marq span {
  font-family: var(--mono); font-size: 12px; letter-spacing: .1em;
  text-transform: uppercase; color: var(--mute);
  display: inline-flex; align-items: center; gap: 34px; white-space: nowrap;
}
.jh-marq span::after { content: ''; width: 5px; height: 5px; border-radius: 50%; background: var(--acid); }

/* ═══ FOOTER ═════════════════════════════════════════════════════════ */
.jh-foot { background: var(--night); color: #fff; padding: clamp(56px,7vw,88px) 0 34px; }
.jh-foot-top {
  display: grid; grid-template-columns: minmax(0,1.5fr) repeat(3,minmax(0,1fr));
  gap: clamp(26px,4vw,48px);
  padding-bottom: clamp(36px,4.5vw,56px);
  border-bottom: 1px solid rgba(255,255,255,.12);
}
.jh-foot-brand b { font-size: 21px; font-weight: 700; letter-spacing: -.045em; display: block; }
.jh-foot-brand i {
  font-family: var(--serif); font-style: italic; font-size: 15px;
  opacity: .56; display: block; margin-top: 4px;
}
.jh-foot-brand p {
  margin-top: 18px; font-size: 14.5px; color: rgba(255,255,255,.52);
  max-width: 34ch; line-height: 1.55;
}
.jh-foot-col h3 {
  font-family: var(--mono); font-size: 10.5px; font-weight: 500;
  letter-spacing: .13em; text-transform: uppercase;
  color: rgba(255,255,255,.4); margin-bottom: 15px;
}
.jh-foot-col li + li { margin-top: 9px; }
.jh-foot-col a, .jh-foot-col span {
  font-size: 14.5px; color: rgba(255,255,255,.72);
  transition: color .25s; display: inline-block;
}
.jh-foot-col a:hover { color: var(--acid); }
.jh-foot-col span { opacity: .4; cursor: default; }
.jh-foot-bot {
  padding-top: 26px; display: flex; flex-wrap: wrap; gap: 14px;
  align-items: center; justify-content: space-between;
  font-size: 13.5px; color: rgba(255,255,255,.42);
}
.jh-foot-social { display: flex; flex-wrap: wrap; gap: 8px; }
.jh-foot-social a {
  padding: 6px 13px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,.16); font-size: 13px;
  transition: border-color .25s, color .25s;
}
.jh-foot-social a:hover { border-color: var(--acid); color: var(--acid); }

/* ═══ STICKY MOBILE CTA ══════════════════════════════════════════════ */
.jh-sticky {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 90;
  display: none; gap: 10px;
  padding: 11px var(--pad) calc(11px + env(safe-area-inset-bottom));
  background: rgba(22,22,14,.9);
  backdrop-filter: saturate(180%) blur(14px);
  -webkit-backdrop-filter: saturate(180%) blur(14px);
  border-top: 1px solid var(--line);
  transform: translateY(110%);
  transition: transform .45s var(--ease);
}
.jh-sticky.show { transform: none; }
.jh-sticky .jh-btn { flex: 1; }

/* ═══ KEYFRAMES ══════════════════════════════════════════════════════ */
@keyframes jh-ping {
  0%   { box-shadow: 0 0 0 0 rgba(214,242,75,.55); }
  70%  { box-shadow: 0 0 0 9px rgba(214,242,75,0); }
  100% { box-shadow: 0 0 0 0 rgba(214,242,75,0); }
}
@keyframes jh-ping2 {
  0%,100% { box-shadow: 0 0 0 0 rgba(214,242,75,.4); }
  60%     { box-shadow: 0 0 0 6px rgba(214,242,75,0); }
}
@keyframes jh-blink { 0%,100% { opacity: 1; } 50% { opacity: .15; } }
@keyframes jh-marq  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes jh-spin  { to { transform: rotate(360deg); } }

/* ═══ RESPONSIVE ═════════════════════════════════════════════════════ */
@media (max-width: 1100px) {
  .jh { --gut: 120px; }
  /* minmax(0,1fr), not 1fr: a bare 1fr resolves its min track size to the
     content's min-content width, which lets the run panel push the whole
     grid — and therefore the page — wider than the viewport. */
  .jh-hgrid { grid-template-columns: minmax(0,1fr); gap: 48px; }
  .jh-run { max-width: min(560px, 100%); }
  .jh-foot-top { grid-template-columns: 1fr 1fr; }
}

/* Between 900 and 1120 the full nav plus both CTAs does not fit, so the
   secondary button steps out before the whole bar collapses. */
@media (max-width: 1120px) {
  .jh-nav-cta .jh-btn-s { display: none; }
  .jh-nav-links a { padding: 9px 10px; font-size: 14px; }
}

@media (max-width: 900px) {
  .jh-nav-links, .jh-nav-cta { display: none; }
  .jh-burger { display: flex; }
  .jh-sticky { display: flex; }
  .jh-duel { grid-template-columns: 1fr; }
  .jh-dim { grid-template-columns: 38px 1fr; row-gap: 5px; }
  .jh-dim-asks { grid-column: 2; }
}

@media (max-width: 720px) {
  .jh { --gut: 0px; font-size: 16.5px; }
  .jh-path { padding: 22px 18px; }
  .jh-sig { font-size: 10px; padding: 5px 9px; }
  .jh-step, .jh-track { grid-template-columns: minmax(0,1fr); gap: 14px; }
  .jh-step-gut, .jh-track-n { display: flex; align-items: center; gap: 11px; padding-right: 0; }
  .jh-step-gut::after { display: none; }
  .jh-step-dot { position: static; }
  .jh-step-s { margin-top: 0; }
  .jh-track-ar { display: none; }
  /* fixed 2-up so the divider rule can be reset deterministically on the
     first item of each row; auto-fit gives no way to target that */
  .jh-facts { grid-template-columns: 1fr 1fr; }
  .jh-facts > div:nth-child(odd) { border-left: 0; padding-left: 0; }
  .jh-strip li {
    border-right: 0; margin-right: 0; padding-right: 0;
    flex: 1 1 100%; padding-block: 4px;
  }
  .jh-faq-a p { padding-left: 0; padding-right: 0; }
  .jh-faq-q { grid-template-columns: 30px 1fr 24px; }
  .jh-foot-top { grid-template-columns: 1fr; }
  .jh-ch { box-shadow: 6px 6px 0 -1px var(--ink); }
  .jh-score { grid-template-columns: 1fr 52px 16px; }
  .jh-track::before { left: -14px; right: -14px; }
}

@media (max-width: 380px) {
  .jh { --pad: 16px; }
  .jh-path { padding: 18px 14px; }
  .jh-flow li, .jh-gx-ex .jh-tag { font-size: 10.5px; padding: 5px 9px; }
  .jh-picto { grid-template-columns: repeat(10, 1fr); max-width: 230px; }
}

/* ═══ REDUCED MOTION ═════════════════════════════════════════════════ */
@media (prefers-reduced-motion: reduce) {
  .jh *, .jh *::before, .jh *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
    scroll-behavior: auto !important;
  }
  .jh-r { opacity: 1; transform: none; }
}

/* ═══ PRINT ══════════════════════════════════════════════════════════ */
@media print {
  .jh-nav, .jh-sticky, .jh-mob, .jh-marq { display: none !important; }
  .jh, .jh-dark, .jh-hero, .jh-foot { background: #fff !important; color: #000 !important; }
}
`
