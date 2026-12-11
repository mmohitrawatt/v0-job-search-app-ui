# JobHackathon

Marketing site and registration flow for **JobHackathon by Jobingen** — an AI
engineering hiring arena where builders solve real challenges and companies
discover talent by what it ships.

| | |
|---|---|
| Landing | `/jobhackathon` |
| Registration | `/jobhackathon/register` (`?as=participant\|company\|sponsor`) |
| API | `POST /api/jobhackathon/register` |
| Status | **Not public yet** — both pages are `noindex, nofollow` |

> This page is separate from the older `/hackathon` route. They share no code.

---

## Go live in three steps

### 1. Create the database tables

Run `supabase/jobhackathon-schema.sql` once in the Supabase SQL editor. Until
you do, the forms validate correctly but every submission returns a 500.

It creates three tables — `jobhackathon_participants`, `jobhackathon_companies`,
`jobhackathon_sponsors` — plus RLS (no public read/write; the API route uses the
service-role key) and a `jobhackathon_signups` view for the admin dashboard.

### 2. Fill in the content

**`lib/jobhackathon/content.ts` is the only file you need to edit.** Everything
on the page reads from it. Nothing is hard-coded in a component.

| What | Where | Now |
|---|---|---|
| Dates | `TIMELINE`, `FINALE.date` | `null` → renders "To be announced" |
| Hiring partners | `HIRING_PARTNERS` | `[]` → renders the empty state |
| Sponsors | `SPONSORS`, `TECH_PARTNERS` | `[]` → empty state |
| Mentors | `MENTORS` | `[]` → placeholder cards |
| Metrics | `METRICS` | `null` values → not shown |
| Contact | `CONTACT.confirmed` | `false` → address stays hidden |
| Registration URL | `LINKS.external` | `null` → uses the built-in flow |

Set `LINKS.external` to a Luma / Unstop / Google Form URL and **every** "Join
JobHackathon" CTA redirects there instead of the built-in flow.

### 3. Turn on indexing

In `app/jobhackathon/page.tsx` and `app/jobhackathon/register/page.tsx`:

```ts
robots: { index: true, follow: true },
```

---

## Ground rules this page keeps

These are encoded in the content file on purpose. Please do not work around them.

- **No invented data.** No fake dates, logos, people, participant counts or
  sponsor numbers. An unconfirmed value is `null` and the UI says so plainly.
- **No guaranteed-job language.** The page never promises a job, an interview,
  a placement or reduced hiring cost. Hiring decisions belong to each company,
  and the copy says that in several places, including the consent checkbox.
- **The example challenge is labelled.** `EXAMPLE_CHALLENGE` renders with an
  amber `EXAMPLE` badge and a line clarifying it is illustrative. Keep both if
  you edit it.
- **Sample panels are labelled.** The hero run panel and the hiring-partner
  review panel both carry "sample" in their title bar, because they show
  plausible-looking scores and builder ids.

---

## Design system

Scoped entirely under `.jh` (landing) and `.jhr` (registration). This is **not**
the repo-wide navy system — it is its own thing, and it does not leak.

**Dark-first.** The page runs dark and cream is spent as a highlight.

| Token | Value | Used for |
|---|---|---|
| base | `#16160e` | the default surface |
| surfaces | `#1f1f15`, `#2b2b20` | section variation |
| cream | `#ffffeb` | two island sections only — tracks, FAQ |
| green | `#034f46` | one saturated block — the finale |
| acid | `#d6f24b` | **"verified" only.** A fill, never decorative |
| pastels | lav, peach, mint, sky, rose | sticker tiles and tags |

**Fonts:** Bricolage Grotesque (display) · DM Serif Display italic (one accent
phrase per headline) · Plus Jakarta Sans (body). No mono — the gutter uses the
body face with tabular figures.

**Type scale:** `--t-giant` (34→64px) for section headings. `--t-mega`
(52→134px) is spent **once**, on the final CTA. Putting the mega size on every
heading is what made earlier drafts feel endless.

### How theming works — read this before adding a rule

Surface tokens keep their names and flip *values* per context:

```css
.jh         { --paper:#16160e; --ink:#f2f1e4; }   /* default: dark */
.jh-island  { --paper:#ffffeb; --ink:#16160e; }   /* cream flip   */
.jh-block   { --ink:#ffffeb; background:var(--block); }
```

So a rule written against `--paper` / `--ink` / `--line` works in all three
contexts unchanged. **Do not add dark variants to component rules.**

Two deliberate exceptions, which must stay pinned:

- `--on-accent: #16160e` — text sitting on an acid or pastel fill is always
  dark, in every theme.
- Sticker tiles and the builder pass stay cream everywhere, because their
  artwork is drawn with a dark stroke and would vanish on a dark tile.

---

## File map

```
app/jobhackathon/
  page.tsx              server: metadata, fonts, Event JSON-LD
  styles.ts             the design system (one scoped CSS string)
  jobhackathon-client.tsx   section order
  register/
    page.tsx            server: metadata, fonts, Suspense boundary
    register-client.tsx three flows, multi-step
    styles.ts           registration styles

components/jobhackathon/
  primitives.tsx        useReveal, <R>, Band, Head, icons
  nav.tsx               sticky navbar + mobile overlay
  hero.tsx              hero + the animated evaluation run panel
  story.tsx             value strip, why (two paths + pictogram), how it works
  arena.tsx             tracks, example challenge, evaluation rubric
  audiences.tsx         participants, companies, partners, sponsors, mentors
  close.tsx             ribbons, finalists, finale, Jobingen, FAQ, CTA, footer
  say.tsx               word-by-word reveal that strips unverifiable claims
  track-scroller.tsx    pinned horizontal scroller (+ stacked fallback)
  review-panel.tsx      the hiring partner's submission queue
  stickers.tsx          hand-drawn icon set

lib/jobhackathon/content.ts       ← the only file to edit to go live
app/api/jobhackathon/register/route.ts
supabase/jobhackathon-schema.sql
```

---

## Motion

No animation library. Scroll reveal is an `IntersectionObserver` that adds
`.show` once and unobserves; everything else is a CSS transition.

Every motion piece has a real fallback:

| Piece | Fallback |
|---|---|
| Scroll reveal | `prefers-reduced-motion` → final state, no observer created |
| Hero run panel | reduced motion → jumps to the completed state |
| Say reveal | words are readable at `--mute` before the reveal runs, so the sentence works with JS off |
| Track scroller | under 900px or reduced motion → ordinary stacked grid |

The pinned scroller maps vertical scroll 1:1 onto horizontal travel, so the
page never feels stuck. It sets its own container height from the strip width.

---

## Responsive

Swept from 320px to 2560px — no horizontal overflow at any width.

| Breakpoint | What changes |
|---|---|
| ≤380 | tighter gutter, pictogram drops to 10 columns |
| ≤720 | transcript gutter goes inline, steps and tracks single column |
| ≤900 | burger menu, sticky bottom CTA, two-path panel stacks |
| ≤1120 | secondary nav button hides before the bar collapses |
| ≤1100 | hero goes single column |
| ≥1024 | tracks become the pinned horizontal scroller |

---

## Gotchas

Three of these cost real debugging time. Please read before editing the CSS.

**1. No backticks inside the CSS template literal.** `styles.ts` exports one
big backtick string. A backtick in a CSS *comment* terminates it and the build
fails with `Expression expected`. Use double quotes in comments.

**2. Element resets must use `:where()`.** Written plainly, `.jh a` scores
`0,1,1` and silently beats every single-class component rule (`0,1,0`) — it
strips borders off button components and forces anchors to inherit the wrong
colour. The resets are `.jh :where(a)` and `.jh :where(button)` for that reason.

**3. Variable fonts take no `weight` list.** Bricolage Grotesque and Plus
Jakarta Sans are variable. Passing `weight: [...]` makes the *production* build
fail with `next/font/google queries have exactly one entry` — dev still serves
fine, so it only surfaces in `pnpm build`. DM Serif Display is static:
`weight: "400"` with a single `style: "italic"`.

**4. `padding` shorthand on a `.jh-wrap` element.** It resets the wrapper's
horizontal padding and knocks the element off the page grid. Use
`padding-block`.

**5. `width: 100vw` includes the scrollbar gutter** and pushes full-bleed
elements a few px past the content edge at every desktop width.

---

## Verified

- Production build passes; both routes prerender as static.
- Responsive sweep 320 → 2560px: zero horizontal overflow, zero offenders.
- API validation returns human-readable errors for every missing field;
  a duplicate email is treated as success, not failure.
