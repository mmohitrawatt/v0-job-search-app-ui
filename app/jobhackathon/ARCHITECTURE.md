# Design System & Component Architecture

A portable spec for the system built on JobHackathon. Nothing here is tied to
that event — rename the `jh` prefix and swap the palette and it works for any
editorial marketing page.

Every value below is copied from the live source, not from memory.

**Stack it assumes:** Next.js App Router, React, TypeScript. No CSS framework,
no animation library, no icon library.

---

## 1. The one idea

**Surface tokens keep their names and flip their values per section.**

Most systems write a rule, then write a dark variant of that rule. This one
doesn't. A component says `background: var(--paper)` and `color: var(--ink)`
once, and the *section* decides what those mean.

```css
.jh        { --paper:#16160e; --ink:#f2f1e4; }   /* default: dark      */
.jh-island { --paper:#ffffeb; --ink:#16160e; }   /* cream flip         */
.jh-block  { --ink:#ffffeb; background:var(--block); }  /* saturated   */
```

```html
<section>            <!-- dark   --> <article class="card">…</article>
<section class="jh-island">  <!-- cream  --> <article class="card">…</article>
<section class="jh-block">   <!-- green  --> <article class="card">…</article>
```

Same `.card` rule, three surfaces, zero variants.

**The rule that keeps it working:** never hard-code a surface colour in a
component. If you catch yourself writing `color: #fff` inside a component,
you have just broken it for two of the three themes.

### The two deliberate exceptions

Both exist because the thing is *not* part of the surface — it sits on top of
one, so it must not flip with it.

| Exception | Why |
|---|---|
| `--on-accent: #16160e` | Text on an acid or pastel fill is always dark. `--ink` would turn it cream on a lime chip and make it unreadable. |
| Sticker tiles, the pass | Their artwork is drawn with a fixed dark stroke, so the tile stays cream in every theme or the icon vanishes. |

---

## 2. Tokens

### Surfaces — these flip

| Token | Dark (default) | Island (cream) | Block (saturated) |
|---|---|---|---|
| `--paper` | `#16160e` | `#ffffeb` | *(from `--block`)* |
| `--paper2` | `#1f1f15` | `#f6f6e0` | — |
| `--paper3` | `#2b2b20` | `#eeeed4` | — |
| `--line` | `rgba(242,241,228,.13)` | `#e4e4d0` | `rgba(255,255,255,.18)` |
| `--line2` | `rgba(242,241,228,.24)` | `#d2d2bc` | `rgba(255,255,255,.3)` |
| `--ink` | `#f2f1e4` | `#16160e` | `#ffffeb` |
| `--ink2` | `rgba(242,241,228,.74)` | `#4a4a43` | `rgba(255,255,255,.78)` |
| `--mute` | `rgba(242,241,228,.54)` | `#76766a` | `rgba(255,255,255,.58)` |
| `--ghost` | `rgba(242,241,228,.36)` | `#b4b4a2` | `rgba(255,255,255,.4)` |

Four text weights, not one. `--ink` for content, `--ink2` for body prose,
`--mute` for labels, `--ghost` for the almost-invisible (step numbers,
placeholder states).

### Accents — these never flip

```css
--on-accent: #16160e;   /* text on any accent fill, always */
--acid:   #d6f24b;      /* "verified". A FILL ONLY         */
--acid-d: #aacc22;
--cream:  #ffffeb;

--lav:   #f0d7ff;   --peach: #ffa946;   --mint: #34d399;
--sky:   #bcd9ff;   --rose:  #ffbcf2;

--navy:  #1d3a8f;   --blue:  #0041ca;   --green: #034f46;
--plum:  #6b3fa0;   --rust:  #b4451f;   --amber: #ffa946;
```

**Discipline that matters:** `--acid` means one thing — *verified / passed /
discovered*. It is a fill, never a text colour on paper, never decoration. The
moment it becomes "the brand green" it stops carrying meaning. Pastels do the
decorating.

### Type

```css
--display: 'Bricolage Grotesque', system-ui, sans-serif;  /* headlines  */
--serif:   'DM Serif Display', Georgia, serif;            /* italic only */
--sans:    'Plus Jakarta Sans', system-ui, sans-serif;    /* body        */
--mono:    var(--sans);   /* no 4th family — tabular figures instead */
```

| Step | Value | Use |
|---|---|---|
| `--t-mega` | `clamp(52px,9.2vw,134px)` | **once per page.** The final CTA |
| `--t-h1` | `clamp(40px,4.4vw,61px)` | the hero only |
| `--t-giant` | `clamp(34px,4.5vw,64px)` | section headings |
| `--t-h2` | `clamp(30px,3.8vw,54px)` | sub-headings |
| `--t-h3` | `clamp(19px,1.7vw,25px)` | card titles |
| `--t-lead` | `clamp(16.5px,1.25vw,19px)` | intro paragraphs |

**The lesson that cost two rewrites:** reference sites that feel enormous put
their enormous size on *one* phrase in the whole page. Putting a 140px+ size on
every section heading is what makes a page feel endless and empty. Budget one.

The serif is italic-only and carries all the personality — one accent phrase
per headline, never a whole sentence.

### Layout & motion

```css
--wrap: 1280px;              /* content max-width       */
--pad:  clamp(20px,4vw,56px);/* gutter                  */
--gut:  168px;               /* the left meta rail      */
--ease:  cubic-bezier(.16,1,.3,1);   /* entrances       */
--ease2: cubic-bezier(.76,0,.24,1);  /* collapses       */
```

---

## 3. Primitives

Four components carry the whole page. Everything else composes them.

### `useReveal(threshold = 0.12)`
IntersectionObserver that adds `.show` once, then unobserves. Returns a ref.
If `prefers-reduced-motion` is set, or IO is missing, it adds `.show`
immediately and never creates an observer.

### `<R>` — the reveal wrapper
```tsx
<R d={120} as="li" className="card">…</R>
```
| Prop | Type | Default |
|---|---|---|
| `children` | `ReactNode` | — |
| `d` | `number` (ms stagger) | `0` |
| `as` | `"div" \| "section" \| "li" \| "article" \| "header"` | `"div"` |
| `className` | `string` | `""` |

Spreads the rest onto the element. Stagger is a `transitionDelay`, so a list
staggers with `d={i * 70}` and costs no JS.

```css
.jh-r      { opacity:0; transform:translateY(22px); }
.jh-r.show { opacity:1; transform:none;
             transition:opacity .7s var(--ease), transform .7s var(--ease); }
```

### `<Band>` — section opener (large type)
| Prop | Type |
|---|---|
| `eyebrow` | `string` — the small label |
| `children` | `ReactNode` — the display headline |
| `lead` | `ReactNode?` |
| `id` | `string?` |

### `<Head>` — section opener (compact, for inside coloured blocks)
Same shape, but takes `title` instead of `children`, and accepts `children` as
extra content below the lead.

### `usePrefersReducedMotion()`
Returns a live boolean. Used by anything with its own timer.

---

## 4. Component inventory

### Portable — take these anywhere

| Component | What it is | Notes |
|---|---|---|
| `<R>`, `<Band>`, `<Head>` | section scaffolding | no content assumptions |
| `stickers.tsx` | 12 hand-drawn icons | `{ size?: number; className?: string }` |
| `<SayTurn>` | word-by-word reveal that strips words | see below |
| `<TrackScroller>` | pinned horizontal scroller | swap the data source |
| `<ReviewPanel>` | animated data-table panel | swap rows + labels |
| `<Nav>`, `<StickyCTA>` | sticky nav + mobile CTA bar | nav links from config |

### Page-specific — rewrite the content, keep the layout
`Hero`, `ValueStrip`, `WhyJobHackathon`, `HowItWorks`, `ChallengePreview`,
`EvaluationSection`, `ParticipantsSection`, `CompaniesSection`,
`PartnersSection`, `SponsorsSection`, `MentorsSection`, `FinalistsSection`,
`FinaleSection`, `FAQ`, `FinalCTA`, `Footer`, `Marquee`.

---

## 5. The signature patterns

These are the parts worth copying. Each solves a real problem.

### Sticker icons — `.jh-st`

A 40×40 SVG on a tinted tile with a hard offset shadow, so it reads as
something stuck to the page rather than an icon font.

**Drawing rules, so the set stays coherent as it grows:**
- viewBox `0 0 40 40`, nothing outside it
- `stroke-width` 2 for structure, 1.8 for detail
- fills come from the pastel tokens, **never `--acid`** (that would dilute the
  one signal colour)
- `stroke-linecap` / `linejoin` round, always
- a small accent mark on each, so they look drawn rather than generated

```css
.jh-st {
  width:54px; height:54px; border-radius:14px;
  background:#fffdf2; border:2px solid #15140f;   /* pinned, see §1 */
  box-shadow:3px 3px 0 0 var(--ink);
  display:grid; place-items:center;
  transition:transform .45s var(--ease), box-shadow .45s var(--ease);
}
/* on hover of the parent row/card */
transform:translate(-2px,-2px) rotate(-3deg); box-shadow:5px 5px 0 0 var(--ink);
```
Sizes: `.jh-st-sm` 42px · base 54px · `.jh-st-lg` 72px.

### Rotated tags — `.jh-tag`

Pill with a pastel fill and a hard ink border, rotated a degree or two so a row
of them looks stuck on rather than aligned.

```tsx
<li className="jh-tag jh-tag-sky" style={{ "--r": "-2deg" }}>Label</li>
```
Tints: `jh-tag-lav|peach|mint|sky|rose|acid`. Cycle tint and rotation by index.
Inside `<R>` they pop in with the reveal. Text is `--on-accent`, always.

**Gotcha:** rotated pills need extra `row-gap` — their corners rise above their
box and will touch the line above.

### Meta rail — `.jh-turn` / `.jh-step`

A `--gut`-wide left column carrying index, status and a connector rule, with
content beside it. Under 720px the rail collapses inline above the content and
the rule is hidden.

```css
.jh-turn { display:grid; grid-template-columns:var(--gut) minmax(0,1fr); }
```
Keep the rule the height of its own row, not running to the next one —
otherwise a single row leaves an orphaned dot.

### `<SayTurn>` — the reveal that proves a point

A sentence types in word by word; words marked as claims get a highlighter,
then collapse out of the line entirely.

```tsx
<SayTurn
  eyebrow="A resume, read closely"
  stamp="00 : 01"
  pieces={[
    "I am a",
    { claim: "passionate, results-driven" },
    "engineer",
    { em: "here is the thing I built." },
  ]}
  tag="Claims removed"
/>
```
`Piece = string | { claim: string } | { em: string }` — plain, highlighted-then-
removed, or serif italic and kept.

**How it works:** each word becomes a `<span class="w">`. On intersection they
get `.in` at `i * 70ms`. After `words * 70 + 700ms` the claims get `.gone`
(`max-width:0`) and a sticker tag pops for 2.4s.

**Two things that are easy to get wrong:**
1. Each span's `maxWidth` must be set to its measured width *before* animating —
   `max-width` cannot transition from `none`.
2. The base word colour must be readable (`--mute`, not `--ghost`). If the
   observer never fires or JS is off, the sentence still has to be legible.

### `<TrackScroller>` — pinned horizontal scroll

Section sticks to the viewport; cards travel sideways as you scroll down.

```
.jh-gx      container, height set from JS
.jh-gx-pin  position:sticky; top:0; height:100vh
.jh-gx-strip  flex row, translateX by scroll progress
```

Vertical distance is mapped **1:1** onto horizontal travel:
```js
distance = strip.scrollWidth - window.innerWidth
container.style.height = `${window.innerHeight + distance}px`
// on scroll:
const p = clamp(-container.getBoundingClientRect().top / travel, 0, 1)
strip.style.transform = `translate3d(${-(p * distance)}px,0,0)`
```
Below 900px or with reduced motion it renders a plain stacked grid instead — a
pinned sideways scroll on a phone is a trap, not a flourish.

**The bug to avoid:** the mode flag flips the markup, so the scroll wiring
cannot live in the same effect that sets it — on first run the refs are still
null. Split into two effects, the second keyed on the flag.

### `<ReviewPanel>` — the credible data panel

A table-shaped panel with a cursor walking the rows on a timer. Anything
showing plausible-looking data **must** say "sample" in its own title bar.

---

## 6. Motion policy

No animation library. IntersectionObserver plus CSS transitions, and a handful
of `@keyframes` for loops.

**Every motion piece has a working fallback.** This is not optional polish —
it is what makes the page survive a slow network, an old browser, or an
accessibility setting.

| Piece | Fallback |
|---|---|
| Reveal | reduced motion → final state, no observer |
| Timer panels | reduced motion → completed state, no interval |
| Word reveal | readable before it runs |
| Pinned scroller | <900px or reduced motion → stacked grid |

```css
@media (prefers-reduced-motion: reduce) {
  .jh *, .jh *::before, .jh *::after {
    animation-duration:.001ms !important; animation-iteration-count:1 !important;
    transition-duration:.001ms !important;
  }
  .jh-r { opacity:1; transform:none; }
}
```

---

## 7. Responsive

Verified 320 → 2560px: no horizontal overflow at any width.

| Breakpoint | What changes |
|---|---|
| ≤380 | gutter 16px, pictogram 20 → 10 columns |
| ≤720 | meta rail inline, steps/tracks single column, `--gut:0` |
| ≤900 | burger menu, sticky bottom CTA, split panels stack |
| ≤1100 | hero single column |
| ≤1120 | secondary nav button hides *before* the bar collapses |
| ≥1024 | pinned scroller active |

**Test it by measuring, not by looking.** Compare `document.scrollWidth` to
`clientWidth` at each width and list the elements whose `right` exceeds the
viewport. Three real bugs hid from screenshots this way, because
`overflow-x: clip` hides the scrollbar while still cutting content off.

---

## 8. Gotchas

Ordered by how much time each one cost.

**1. No backticks inside a CSS template literal.** The system is one exported
backtick string. A backtick in a CSS *comment* terminates it and the build
fails with `Expression expected`. Broke the build three times. Use quotes.

**2. Element resets must use `:where()`.**
```css
.jh a        { color: inherit; }   /* 0,1,1 — beats every component rule */
.jh :where(a){ color: inherit; }   /* 0,0,1 — correct */
```
Written plainly it silently wins over single-class component rules (`0,1,0`),
stripping borders off button components and forcing anchors to inherit the
wrong colour. Buttons rendered ink-on-ink and invisible.

**3. Variable fonts take no `weight` list.** Passing `weight: [...]` to a
variable face in `next/font/google` fails the **production** build with
`queries have exactly one entry`. Dev serves fine, so it only appears in
`next build`. Static faces still need an explicit weight and a single `style`.

**4. `padding` shorthand on a wrapper element** resets the wrapper's horizontal
padding and knocks the element off the page grid. Use `padding-block`.

**5. `width: 100vw` includes the scrollbar gutter** — a few px of overhang at
every desktop width. If the element is already a full-width child, it needs no
bleed trick at all.

**6. `grid-template-columns: 1fr` is `minmax(auto,1fr)`.** Its min track is the
content's min-content width, so one wide child can push the grid — and the page
— past the viewport. Use `minmax(0,1fr)`.

---

## 9. Porting checklist

1. Rename the `jh` prefix (class names and keyframes both) so nothing collides.
2. Replace the three theme blocks in §1 with your own palette, keeping the
   token *names*.
3. Keep `--on-accent` and the pinned-cream exceptions, or accents break.
4. Pick three fonts: display, italic-accent serif, body. Load them as CSS vars.
5. Budget `--t-mega` to exactly one use.
6. Copy `primitives.tsx` and `stickers.tsx` unchanged.
7. Copy the patterns you want from §5; each is self-contained.
8. Re-run the responsive sweep from §7 before shipping.

---

## 10. What this system is not

Being honest about the edges, so you don't find them the hard way.

- **Not a component library.** There is no `<Button>` or `<Card>`. Buttons are
  the `.jh-btn` class family; cards are per-section. That is deliberate —
  reusing one card grid across many sections is exactly what made early drafts
  feel generic — but it means there is nothing to `npm install`.
- **Light mode is a section, not a mode.** There is no user-facing theme
  toggle. Adding one means auditing every pinned exception in §1.
- **Not tested below 320px**, and not tested on IE or any browser without CSS
  nesting-free `:where()` support (Safari 14+, Chrome 88+, Firefox 78+).
- **No RTL support.** Several rules use physical `left`/`right`.
- **The scroller needs a real scrollbar.** Inside a custom scroll container
  (Lenis, a modal) its progress maths will be wrong without rewiring.
