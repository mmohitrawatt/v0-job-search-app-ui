/* ──────────────────────────────────────────────────────────────────────────
   JOBHACKATHON — registration styles
   Scoped under `.jhr`. Shares the landing page's palette so the flow does
   not feel like it was bolted on, but the layout is its own: a fixed
   left rail carrying the step state, and a single-column form beside it.
   ────────────────────────────────────────────────────────────────────────── */

export const REG_CSS = `
.jhr {
  --paper:  #fffdf2;
  --paper2: #f8f4e6;
  --line:   #e8e2cf;
  --line2:  #d6cfb6;
  --ink:    #15140f;
  --ink2:   #4b483d;
  --mute:   #736e5e;
  --ghost:  #ada791;
  --navy:   #1d3a8f;
  --navy-l: #e9edfb;
  --acid:   #d6f24b;
  --red:    #b4281f;
  --red-l:  #fdeceb;
  --night:  #14130d;
  --ease:   cubic-bezier(.16,1,.3,1);
  --pad:    clamp(20px,4vw,56px);

  --display: var(--jh-display), 'Bricolage Grotesque', system-ui, sans-serif;
  --sans:  var(--jh-body), 'Plus Jakarta Sans', system-ui, sans-serif;
  --serif: var(--jh-serif), 'DM Serif Display', Georgia, serif;
  --mono:  var(--jh-body), 'Plus Jakarta Sans', system-ui, sans-serif;

  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16.5px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

.jhr *, .jhr *::before, .jhr *::after { box-sizing: border-box; }
.jhr h1, .jhr h2, .jhr h3, .jhr p, .jhr ul, .jhr fieldset { margin: 0; }
.jhr ul { list-style: none; padding: 0; }
.jhr fieldset { border: 0; padding: 0; min-width: 0; }
/* zero-specificity resets — see the note in app/jobhackathon/styles.ts */
.jhr :where(a) { color: inherit; text-decoration: none; }
.jhr :where(button) { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; }
.jhr :focus-visible { outline: 2.5px solid var(--navy); outline-offset: 3px; border-radius: 5px; }
.jhr ::selection { background: var(--acid); color: var(--ink); }

.jhr-eb {
  font-family: var(--mono); font-size: 11px; font-weight: 500;
  letter-spacing: .14em; text-transform: uppercase; color: var(--mute);
}
.jhr-it { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -.015em; }

/* ─── shell ──────────────────────────────────────────────────────────── */
/* Full-bleed: the rail runs to the left edge of the window. Centring the
   whole shell leaves a strip of paper beside the dark rail, which reads as
   a seam rather than a panel. */
.jhr-shell {
  display: grid; grid-template-columns: 330px minmax(0,1fr);
  min-height: 100vh;
}

.jhr-rail {
  background: var(--night); color: #fff;
  padding: 34px var(--pad) 34px clamp(20px,4vw,42px);
  display: flex; flex-direction: column;
  position: sticky; top: 0; height: 100vh;
}
.jhr-rail-logo { display: block; line-height: 1; margin-bottom: 44px; }
.jhr-rail-logo b { font-size: 16px; font-weight: 700; letter-spacing: -.045em; display: block; }
.jhr-rail-logo i {
  font-family: var(--serif); font-style: italic; font-size: 12.5px;
  opacity: .6; display: block; margin-top: 3px;
}

.jhr-steps { display: grid; gap: 2px; }
.jhr-stepi {
  display: grid; grid-template-columns: 22px 1fr; gap: 13px;
  align-items: start; padding: 11px 0; position: relative;
}
.jhr-stepi + .jhr-stepi::before {
  content: ''; position: absolute; left: 10.5px; top: -11px; height: 22px;
  width: 1px; background: rgba(255,255,255,.14);
}
.jhr-stepi i {
  width: 22px; height: 22px; border-radius: 50%;
  border: 1.5px solid rgba(255,255,255,.22);
  display: grid; place-items: center; font-style: normal;
  font-family: var(--mono); font-size: 10px; color: rgba(255,255,255,.4);
  transition: background .4s var(--ease), border-color .4s var(--ease), color .4s;
}
.jhr-stepi b {
  font-size: 14.5px; font-weight: 500; letter-spacing: -.015em;
  color: rgba(255,255,255,.4); transition: color .4s;
}
.jhr-stepi span {
  display: block; font-size: 12.5px; color: rgba(255,255,255,.3);
  margin-top: 2px; line-height: 1.35;
}
.jhr-stepi.on i { border-color: var(--acid); color: var(--acid); }
.jhr-stepi.on b { color: #fff; }
.jhr-stepi.done i { background: var(--acid); border-color: var(--acid); color: var(--ink); }
.jhr-stepi.done b { color: rgba(255,255,255,.72); }

.jhr-rail-foot {
  margin-top: auto; padding-top: 28px;
  border-top: 1px solid rgba(255,255,255,.12);
  font-size: 13px; color: rgba(255,255,255,.4); line-height: 1.5;
}
.jhr-rail-foot a { color: rgba(255,255,255,.7); border-bottom: 1px solid rgba(255,255,255,.25); }
.jhr-rail-foot a:hover { color: var(--acid); border-color: var(--acid); }

/* ─── form area ──────────────────────────────────────────────────────── */
.jhr-main { padding: clamp(34px,5vw,64px) var(--pad) 120px; max-width: 760px; }

.jhr-h1 {
  font-family: var(--display);
  font-size: clamp(28px,4vw,44px); font-weight: 600;
  letter-spacing: -.04em; line-height: 1.04; margin-bottom: 14px;
}
.jhr-sub { font-size: 16.5px; color: var(--ink2); max-width: 54ch; text-wrap: pretty; }

.jhr-pane { animation: jhr-in .45s var(--ease) both; }
@keyframes jhr-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

/* ─── role picker ────────────────────────────────────────────────────── */
.jhr-roles { display: grid; gap: 12px; margin-top: 34px; }
.jhr-role {
  display: grid; grid-template-columns: auto 1fr auto; gap: 18px;
  align-items: center; text-align: left;
  padding: 22px 24px; border-radius: 16px;
  border: 1.5px solid var(--line2); background: var(--paper);
  transition: border-color .3s, background .3s, transform .5s var(--ease);
}
.jhr-role:hover { border-color: var(--ink); transform: translateY(-2px); }
.jhr-role-n {
  font-family: var(--mono); font-size: 11px; color: var(--ghost); letter-spacing: .08em;
}
.jhr-role h3 {
  font-family: var(--display); font-size: 19px; font-weight: 600; letter-spacing: -.03em; }
.jhr-role p { font-size: 14.5px; color: var(--ink2); margin-top: 4px; }
.jhr-role-ar {
  width: 38px; height: 38px; border-radius: 50%;
  border: 1.5px solid var(--line2); display: grid; place-items: center;
  transition: background .3s, border-color .3s, color .3s, transform .5s var(--ease);
}
.jhr-role:hover .jhr-role-ar {
  background: var(--ink); border-color: var(--ink); color: var(--paper); transform: rotate(-45deg);
}

/* ─── fields ─────────────────────────────────────────────────────────── */
.jhr-fields { display: grid; gap: 22px; margin-top: 34px; }
.jhr-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

.jhr-f { display: grid; gap: 7px; }
.jhr-f > label, .jhr-legend {
  font-size: 13.5px; font-weight: 600; letter-spacing: -.01em;
  display: flex; align-items: baseline; gap: 7px;
}
.jhr-f label em, .jhr-legend em {
  font-family: var(--mono); font-style: normal; font-size: 10px;
  letter-spacing: .1em; text-transform: uppercase; color: var(--ghost); font-weight: 500;
}
.jhr-hint { font-size: 13px; color: var(--mute); }

.jhr-f input[type='text'],
.jhr-f input[type='email'],
.jhr-f input[type='tel'],
.jhr-f input[type='url'],
.jhr-f input[type='number'],
.jhr-f select,
.jhr-f textarea {
  width: 100%; font: inherit; font-size: 15.5px; color: var(--ink);
  background: #fff; border: 1.5px solid var(--line2); border-radius: 11px;
  padding: 13px 15px;
  transition: border-color .25s, box-shadow .25s;
  -webkit-appearance: none; appearance: none;
}
.jhr-f select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5l5-5' stroke='%236e7483' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 15px center;
  padding-right: 40px;
}
.jhr-f textarea { min-height: 108px; resize: vertical; line-height: 1.5; }
.jhr-f input:focus, .jhr-f select:focus, .jhr-f textarea:focus {
  outline: none; border-color: var(--navy); box-shadow: 0 0 0 3.5px var(--navy-l);
}
.jhr-f input::placeholder, .jhr-f textarea::placeholder { color: var(--ghost); }

.jhr-f[data-err='true'] input,
.jhr-f[data-err='true'] select,
.jhr-f[data-err='true'] textarea { border-color: var(--red); }
.jhr-err {
  font-size: 13px; color: var(--red); display: flex; align-items: center; gap: 6px;
}

/* ─── option cards (radio / checkbox) ────────────────────────────────── */
.jhr-opts { display: grid; gap: 9px; }
.jhr-opts-2 { grid-template-columns: repeat(auto-fit,minmax(215px,1fr)); }

.jhr-opt {
  display: grid; grid-template-columns: 19px 1fr; gap: 13px;
  align-items: start; cursor: pointer;
  padding: 14px 16px; border-radius: 12px;
  border: 1.5px solid var(--line2); background: #fff;
  transition: border-color .25s, background .25s;
}
.jhr-opt:hover { border-color: var(--ghost); }
.jhr-opt input { position: absolute; opacity: 0; width: 0; height: 0; }
.jhr-opt-box {
  width: 19px; height: 19px; border-radius: 6px; margin-top: 1px;
  border: 1.5px solid var(--line2); background: #fff;
  display: grid; place-items: center; color: transparent;
  transition: background .25s, border-color .25s, color .25s;
}
.jhr-opt-box.round { border-radius: 50%; }
.jhr-opt b { font-size: 15px; font-weight: 500; letter-spacing: -.015em; display: block; }
.jhr-opt span { font-size: 13.5px; color: var(--mute); display: block; margin-top: 2px; }
.jhr-opt:has(input:checked) { border-color: var(--ink); background: var(--paper2); }
.jhr-opt:has(input:checked) .jhr-opt-box {
  background: var(--acid); border-color: var(--ink); color: var(--ink);
}
.jhr-opt:has(input:focus-visible) { outline: 2.5px solid var(--navy); outline-offset: 2px; }

/* ─── skill pills ────────────────────────────────────────────────────── */
.jhr-pills { display: flex; flex-wrap: wrap; gap: 7px; }
.jhr-pill {
  padding: 8px 14px; border-radius: 999px;
  border: 1.5px solid var(--line2); background: #fff;
  font-size: 14px; font-weight: 500; color: var(--ink2);
  transition: background .2s, border-color .2s, color .2s;
}
.jhr-pill:hover { border-color: var(--ghost); }
.jhr-pill[aria-pressed='true'] {
  background: var(--ink); border-color: var(--ink); color: var(--paper);
}

/* ─── consent ────────────────────────────────────────────────────────── */
.jhr-consent {
  display: grid; grid-template-columns: 19px 1fr; gap: 13px;
  align-items: start; cursor: pointer;
  padding: 18px; border-radius: 12px;
  background: var(--paper2); border: 1.5px solid var(--line);
}
.jhr-consent input { position: absolute; opacity: 0; width: 0; height: 0; }
.jhr-consent p { font-size: 14px; color: var(--ink2); line-height: 1.5; }
.jhr-consent:has(input:checked) { border-color: var(--ink); }
.jhr-consent:has(input:checked) .jhr-opt-box {
  background: var(--acid); border-color: var(--ink); color: var(--ink);
}

/* ─── actions ────────────────────────────────────────────────────────── */
.jhr-actions {
  display: flex; flex-wrap: wrap; gap: 11px; align-items: center;
  margin-top: 34px; padding-top: 26px; border-top: 1px solid var(--line);
}
.jhr-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  height: 52px; padding: 0 26px; border-radius: 12px;
  font-size: 15.5px; font-weight: 600; letter-spacing: -.01em;
  transition: background .3s, color .3s, border-color .3s, transform .4s var(--ease);
}
.jhr-btn:active { transform: scale(.975); }
/* ".jhr .jhr-btn-*" (0,2,0) so these beat ".jhr a { color: inherit }" (0,1,1)
   — the success screen renders these as <Link>, i.e. anchors. */
.jhr .jhr-btn-p       { background: var(--ink); color: var(--paper); }
.jhr .jhr-btn-p:hover { background: var(--navy); color: var(--paper); }
.jhr .jhr-btn-s       { border: 1.5px solid var(--line2); color: var(--ink); }
.jhr .jhr-btn-s:hover { border-color: var(--ink); background: var(--paper2); }
.jhr-btn[disabled] { opacity: .55; cursor: not-allowed; }
.jhr-btn[disabled]:active { transform: none; }
.jhr-count { margin-left: auto; font-family: var(--mono); font-size: 12px; color: var(--mute); }

.jhr-spin {
  width: 15px; height: 15px; border-radius: 50%;
  border: 2px solid currentColor; border-top-color: transparent;
  animation: jhr-spin .7s linear infinite;
}
@keyframes jhr-spin { to { transform: rotate(360deg); } }

.jhr-alert {
  display: flex; gap: 11px; align-items: flex-start;
  padding: 15px 17px; border-radius: 12px; margin-top: 22px;
  background: var(--red-l); border: 1px solid #f3c9c6; color: var(--red);
  font-size: 14.5px; line-height: 1.5;
}

/* ─── success ────────────────────────────────────────────────────────── */
.jhr-done { max-width: 560px; animation: jhr-in .5s var(--ease) both; }
.jhr-done-mark {
  width: 62px; height: 62px; border-radius: 50%;
  background: var(--acid); color: var(--ink);
  display: grid; place-items: center; margin-bottom: 28px;
}
.jhr-done h1 {
  font-family: var(--display);
  font-size: clamp(28px,4vw,44px); font-weight: 600;
  letter-spacing: -.04em; line-height: 1.05; margin-bottom: 16px;
}
.jhr-done p { color: var(--ink2); text-wrap: pretty; }
.jhr-next {
  margin-top: 30px; padding-top: 26px; border-top: 1px solid var(--line);
  display: grid; gap: 14px;
}
.jhr-next li { display: grid; grid-template-columns: 26px 1fr; gap: 12px; align-items: baseline; }
.jhr-next i {
  font-family: var(--mono); font-style: normal; font-size: 11px; color: var(--ghost);
}
.jhr-next b { font-weight: 600; font-size: 15px; letter-spacing: -.02em; }
.jhr-next span { display: block; font-size: 14px; color: var(--mute); margin-top: 2px; }

/* ─── responsive ─────────────────────────────────────────────────────── */
@media (max-width: 880px) {
  .jhr-shell { grid-template-columns: 1fr; }
  .jhr-rail {
    position: static; height: auto; padding: 24px var(--pad);
    flex-direction: row; align-items: center; gap: 22px; flex-wrap: wrap;
  }
  .jhr-rail-logo { margin-bottom: 0; }
  .jhr-steps {
    display: flex; gap: 0; margin-left: auto; flex-wrap: wrap;
  }
  .jhr-stepi { grid-template-columns: 22px; padding: 0 9px; }
  .jhr-stepi + .jhr-stepi::before {
    left: -2px; top: 10.5px; height: 1px; width: 14px;
  }
  .jhr-stepi b, .jhr-stepi span { display: none; }
  .jhr-rail-foot { display: none; }
  .jhr-main { padding-bottom: 80px; }
}

@media (max-width: 560px) {
  .jhr-row { grid-template-columns: 1fr; }
  .jhr-actions .jhr-btn { flex: 1 1 100%; }
  .jhr-count { margin: 4px auto 0; }
}

@media (prefers-reduced-motion: reduce) {
  .jhr *, .jhr *::before, .jhr *::after {
    animation-duration: .001ms !important;
    transition-duration: .001ms !important;
  }
}
`
