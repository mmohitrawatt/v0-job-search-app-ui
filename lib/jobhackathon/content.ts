/* ──────────────────────────────────────────────────────────────────────────
   JOBHACKATHON — centralised content configuration
   ──────────────────────────────────────────────────────────────────────────
   This is the ONLY file you need to edit to take the site live.

   Nothing in here is invented. Every unconfirmed value is `null` or an
   empty array, and the UI renders an honest "to be announced" state for it.
   Fill a value in and the corresponding section starts showing real data.

   Rules this file enforces:
     · no fake dates, prize amounts, participant counts or logos
     · no fake people (mentors/judges render as placeholders until confirmed)
     · no guaranteed-job / guaranteed-placement language anywhere
   ────────────────────────────────────────────────────────────────────────── */

/* ─── brand ─────────────────────────────────────────────────────────────── */

export const BRAND = {
  name: "JobHackathon",
  wordmark: "JOBHACKATHON",
  parent: "Jobingen",
  parentTagline: "The AI Career Operating System",
  byline: "by Jobingen",
  positioning: "The AI Engineering Hiring Arena",
  tagline: "Build real solutions. Prove your skills. Get discovered.",
} as const

/* ─── links ─────────────────────────────────────────────────────────────── */
/* Set `external` to a URL (Luma / Unstop / Google Form) to send every
   "Join JobHackathon" CTA off-site instead of to the built-in flow.        */

export const LINKS = {
  register: "/jobhackathon/register",
  registerParticipant: "/jobhackathon/register?as=participant",
  registerCompany: "/jobhackathon/register?as=company",
  registerSponsor: "/jobhackathon/register?as=sponsor",
  external: null as string | null,
  jobingen: "/",
  jobingenAbout: "/about",
  rules: null as string | null,
  privacy: null as string | null,
  terms: null as string | null,
} as const

/** Resolve a register link, honouring an external override. */
export function registerHref(role?: "participant" | "company" | "sponsor") {
  if (LINKS.external) return LINKS.external
  if (!role) return LINKS.register
  return `${LINKS.register}?as=${role}`
}

/* ─── contact ───────────────────────────────────────────────────────────── */
/* `confirmed: false` makes the UI show a neutral "contact details coming
   soon" line instead of printing an address that may not be monitored.     */

export const CONTACT = {
  email: "hello@jobingen.com",
  confirmed: false,
} as const

/* ─── social ────────────────────────────────────────────────────────────── */
/* Only entries with a non-null `url` are rendered.                         */

export const SOCIAL: { label: string; url: string | null }[] = [
  { label: "LinkedIn", url: null },
  { label: "X", url: null },
  { label: "Discord", url: null },
  { label: "Instagram", url: null },
]

/* ─── timeline ──────────────────────────────────────────────────────────── */
/* Each milestone: set `date` to an ISO string once confirmed. `null` keeps
   the honest placeholder. `note` is optional supporting text.               */

export type Milestone = {
  key: string
  label: string
  date: string | null
  note?: string
}

export const TIMELINE: Milestone[] = [
  { key: "registration", label: "Registration opens", date: null },
  { key: "deadline", label: "Registration closes", date: null },
  { key: "challenge", label: "Challenge window", date: null, note: "Build and submit" },
  { key: "evaluation", label: "Technical evaluation", date: null },
  { key: "finalists", label: "Finalists announced", date: null },
  { key: "finale", label: "Grand finale", date: null, note: "Showcase + Jobingen launch" },
]

export const TBA = "To be announced" as const

/** Format a milestone date, or return the honest placeholder. */
export function formatDate(iso: string | null): string {
  if (!iso) return TBA
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return TBA
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
}

/** Short form for compact chips: "12 Mar". */
export function formatDateShort(iso: string | null): string {
  if (!iso) return TBA
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return TBA
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
}

/* ─── hero facts ────────────────────────────────────────────────────────── */

export const HERO_FACTS: { label: string; value: string; note?: string }[] = [
  { label: "Registration", value: TBA },
  { label: "Challenge tracks", value: "Four", note: "arenas to choose from" },
  { label: "Format", value: TBA, note: "solo or team" },
]

/* ─── value strip ───────────────────────────────────────────────────────── */

export const VALUE_STRIP = [
  "Real AI challenges",
  "Technical evaluation",
  "Industry exposure",
  "Hiring opportunities",
] as const

/* ─── the two paths (why section) ───────────────────────────────────────── */

export const PATH_TRADITIONAL = {
  label: "The usual route",
  signal: "Claimed",
  steps: ["Resume", "Application", "Screening", "Interview"],
  artefacts: [
    "A list of skills",
    "Years of experience",
    "Course certificates",
    "Self-rated proficiency",
  ],
  note: "Every line is a claim. None of it can be run.",
} as const

export const PATH_JOBHACKATHON = {
  label: "The JobHackathon route",
  signal: "Demonstrated",
  steps: ["Challenge", "Build", "Submit", "Evaluate", "Discover"],
  artefacts: [
    "A working repository",
    "A live demo",
    "An architecture write-up",
    "An evaluated submission",
  ],
  note: "Every line is an artefact. All of it can be reviewed.",
} as const

/* ─── how it works ──────────────────────────────────────────────────────── */

export type Step = { n: string; title: string; body: string; status: string }

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Register",
    body: "Join the JobHackathon community and complete your builder profile so your work has somewhere to live.",
    status: "profile",
  },
  {
    n: "02",
    title: "Choose a challenge",
    body: "Explore AI engineering challenges across four tracks and pick the arena that matches your strengths.",
    status: "track",
  },
  {
    n: "03",
    title: "Build",
    body: "Design and build a working solution using the technology stack allowed by your challenge's rules.",
    status: "build",
  },
  {
    n: "04",
    title: "Submit",
    body: "Hand in your project: repository, demo, architecture explanation and the documentation the challenge asks for.",
    status: "submit",
  },
  {
    n: "05",
    title: "Get evaluated",
    body: "Submissions are reviewed against meaningful engineering and AI criteria, not a keyword match.",
    status: "evaluate",
  },
  {
    n: "06",
    title: "Get discovered",
    body: "Strong builders may be shortlisted for conversations with participating companies. Hiring decisions stay with each company.",
    status: "discover",
  },
]

/* ─── challenge tracks ──────────────────────────────────────────────────── */

export type Track = {
  n: string
  slug: string
  title: string
  summary: string
  examples: string[]
  tint: string
}

export const TRACKS: Track[] = [
  {
    n: "01",
    slug: "agents",
    title: "AI Agents & Workflow Automation",
    summary:
      "Build intelligent systems that reason, use tools and automate work that a person does by hand today.",
    examples: [
      "Multi-agent workflows",
      "AI task automation",
      "Tool-using agents",
      "Business process automation",
    ],
    tint: "var(--navy)",
  },
  {
    n: "02",
    slug: "rag",
    title: "RAG & Knowledge Systems",
    summary:
      "Build AI that retrieves, understands and grounds itself in domain knowledge — and admits when it does not know.",
    examples: [
      "Enterprise knowledge assistants",
      "Document intelligence",
      "Semantic search",
      "Grounded AI systems",
    ],
    tint: "var(--teal)",
  },
  {
    n: "03",
    slug: "devtools",
    title: "AI Developer Tools",
    summary:
      "Build tools that make shipping software faster, smarter and more reliable for the people who write it.",
    examples: [
      "Coding assistants",
      "Debugging systems",
      "Developer productivity tools",
      "AI testing systems",
    ],
    tint: "var(--plum)",
  },
  {
    n: "04",
    slug: "careers",
    title: "AI for Careers",
    summary:
      "Build AI that improves how people find work, grow skills and get matched to the right opportunity.",
    examples: [
      "Job discovery",
      "Skill intelligence",
      "Interview preparation",
      "Career matching",
      "Candidate intelligence",
    ],
    tint: "var(--rust)",
  },
]

/* ─── example challenge ─────────────────────────────────────────────────── */
/* NOTE: illustrative only. `isExample` keeps the "example" badge visible so
   nobody mistakes this for a live, company-backed challenge.               */

export const EXAMPLE_CHALLENGE = {
  isExample: true,
  title: "Build an AI support intelligence engine",
  backing: "Company-backed challenge",
  difficulty: "Advanced",
  skills: ["LLMs", "RAG", "Agents", "APIs", "Evaluation"],
  brief:
    "A support team answers the same questions in a hundred different shapes. Build a system that reads the history, understands intent and drafts a grounded answer an agent can trust — then prove it holds up under evaluation.",
  deliverables: ["Working repository", "Live demo", "Architecture write-up", "Evaluation results"],
} as const

/* ─── participant benefits ─────────────────────────────────────────────── */

export const PARTICIPANT_BENEFITS = [
  { title: "Meaningful problems", body: "Work on AI engineering challenges with real constraints, not toy prompts." },
  { title: "A portfolio that holds up", body: "Leave with a project you can walk anyone through, line by line." },
  { title: "Demonstrated ability", body: "Show how you think, build, test and make trade-offs under a deadline." },
  { title: "Structured evaluation", body: "Receive a review against published engineering and AI criteria." },
  { title: "Visibility with companies", body: "Strong submissions can be seen by participating hiring partners." },
  { title: "Mentors and practitioners", body: "Meet people who build these systems for a living." },
  { title: "An ambitious field", body: "Compete alongside builders who take the craft as seriously as you do." },
  { title: "A possible way in", body: "Shortlisted builders may enter an employer's own hiring process." },
] as const

/* ─── company flow + benefits ──────────────────────────────────────────── */

export const COMPANY_FLOW = [
  "Define a challenge",
  "Meet the builders",
  "Review submissions",
  "Shortlist talent",
  "Continue your hiring process",
] as const

export const COMPANY_BENEFITS = [
  { title: "Company-backed challenges", body: "Put a problem your team actually cares about in front of builders." },
  { title: "High-signal talent", body: "Discover engineers through demonstrated work rather than a keyword match." },
  { title: "Real submissions", body: "Review repositories, demos and architecture decisions, not bullet points." },
  { title: "Beyond the resume", body: "Find people whose ability is clearer in what they build than what they write." },
  { title: "Engage with finalists", body: "Meet the strongest builders at the showcase and talk through their work." },
  { title: "Your process, your call", body: "Carry candidates into your own hiring pipeline on your own terms." },
] as const

/* ─── evaluation dimensions ────────────────────────────────────────────── */

export type Dimension = { n: string; name: string; asks: string }

export const DIMENSIONS: Dimension[] = [
  { n: "01", name: "Problem understanding", asks: "Did you solve the actual problem, or the one that was easy to solve?" },
  { n: "02", name: "Technical architecture", asks: "Do the pieces fit together for a reason you can explain?" },
  { n: "03", name: "AI implementation", asks: "Is the model doing real work, or decorating a hard-coded path?" },
  { n: "04", name: "Engineering quality", asks: "Would another engineer be able to work in this codebase?" },
  { n: "05", name: "Reliability", asks: "What happens on the unhappy path, the empty input, the timeout?" },
  { n: "06", name: "User experience", asks: "Can someone who did not build it actually use it?" },
  { n: "07", name: "Security awareness", asks: "Where do secrets live, and what does untrusted input reach?" },
  { n: "08", name: "Cost awareness", asks: "Do you know what a thousand requests cost you?" },
  { n: "09", name: "Scalability", asks: "What breaks first, and do you know that it will?" },
  { n: "10", name: "Documentation", asks: "Can a reviewer run it and understand it without you in the room?" },
  { n: "11", name: "Individual contribution", asks: "Can you explain and defend the parts attributed to you?" },
]

export const EVALUATION_NOTES = [
  "Criteria and their weighting may vary by challenge. Each challenge publishes its own rubric.",
  "AI coding assistants may be permitted depending on challenge rules. Either way, you are expected to understand and be able to explain every part of what you submit.",
] as const

/* ─── finalist journey ─────────────────────────────────────────────────── */

export const FINALIST_JOURNEY = [
  { stage: "Submission", body: "Your project enters the evaluation queue." },
  { stage: "Technical review", body: "Reviewers work through your repository, demo and write-up." },
  { stage: "Finalist selection", body: "The strongest submissions in each track move forward." },
  { stage: "Project showcase", body: "Present what you built to companies, mentors and other builders." },
  { stage: "Company conversations", body: "Hiring partners may open conversations with builders they want to meet." },
  { stage: "Recognition", body: "Finalists and track winners are recognised at the finale." },
] as const

/* ─── grand finale ─────────────────────────────────────────────────────── */

export const FINALE = {
  headline: "The finale is where builders meet the industry.",
  sub: "Jobingen Grand Launch + Talent Showcase",
  body: "The finale brings finalists, hiring partners, mentors, sponsors and the wider Jobingen ecosystem into one room for project showcases, technical conversations, recognition — and the official Jobingen launch.",
  date: null as string | null,
  venue: null as string | null,
  city: null as string | null,
  agenda: [
    "Finalist project showcases",
    "Technical conversations with hiring partners",
    "Mentor and practitioner sessions",
    "Recognition and awards",
    "The official Jobingen launch",
  ],
} as const

/* ─── sponsorship ──────────────────────────────────────────────────────── */

export const SPONSOR_OPPORTUNITIES = [
  { title: "Challenge sponsorship", body: "Put your problem — and your name — on a track builders compete in." },
  { title: "Technology sponsorship", body: "Give every participant access to the tools you build." },
  { title: "Cloud & API support", body: "Provide the credits and infrastructure that the builds run on." },
  { title: "Community partnership", body: "Reach builders through your channels and ours." },
  { title: "Finale partnership", body: "Stand alongside the showcase where finalists meet the industry." },
  { title: "Brand visibility", body: "Appear across the arena, the showcase and the ecosystem around it." },
  { title: "Mentor participation", body: "Put your engineers in front of the people building next." },
  { title: "Demo presence", body: "Show what your team ships to an audience that will actually use it." },
] as const

export const TECH_PARTNER_CATEGORIES = [
  "Cloud",
  "AI APIs",
  "Developer tools",
  "Infrastructure",
  "Productivity",
] as const

/* ─── partners / sponsors / mentors ────────────────────────────────────── */
/* All empty on purpose. Add a real entry and the section starts rendering
   it instead of the empty state. Never add a logo that is not confirmed.   */

export type Partner = { name: string; logo: string | null; url: string | null; tier?: string }

export const HIRING_PARTNERS: Partner[] = []
export const SPONSORS: Partner[] = []
export const TECH_PARTNERS: Partner[] = []

export type Mentor = {
  name: string
  role: string
  company: string
  expertise: string[]
  photo: string | null
  linkedin: string | null
}

export const MENTORS: Mentor[] = []

/** How many elegant placeholder cards to show while MENTORS is empty. */
export const MENTOR_PLACEHOLDER_COUNT = 6

/* ─── metrics ──────────────────────────────────────────────────────────── */
/* Set a `value` only when the number is real and verifiable. Until then the
   strip renders the label with a neutral dash — no invented metrics.       */

export type Metric = { label: string; value: number | null; suffix?: string }

export const METRICS: Metric[] = [
  { label: "Builders registered", value: null },
  { label: "Challenges live", value: null },
  { label: "Hiring partners", value: null },
  { label: "Mentors", value: null },
]

/* ─── FAQ ──────────────────────────────────────────────────────────────── */

export type Faq = { q: string; a: string; cat: FaqCat }
export type FaqCat = "participants" | "companies" | "rules"

export const FAQ_CATS: { key: "all" | FaqCat; label: string }[] = [
  { key: "all", label: "All" },
  { key: "participants", label: "Participants" },
  { key: "companies", label: "Companies" },
  { key: "rules", label: "Rules & tools" },
]

export const FAQS: Faq[] = [
  {
    cat: "participants",
    q: "Who can participate?",
    a: "Students, developers, engineers and AI builders who meet the eligibility requirements published for the event. Specific requirements are confirmed closer to registration.",
  },
  {
    cat: "participants",
    q: "Do I need to be an expert?",
    a: "No. Challenges vary in difficulty across the four tracks, and you choose the arena that fits your current level. What matters is that you understand what you built.",
  },
  {
    cat: "rules",
    q: "Can I use AI coding tools?",
    a: "AI assistants may be permitted depending on each challenge's rules. Where they are allowed, you are still expected to understand your submission and explain any part of it on request.",
  },
  {
    cat: "participants",
    q: "Will I get a job?",
    a: "JobHackathon creates opportunities to be discovered by participating companies. It does not guarantee a job, an interview or a placement — hiring decisions are made independently by each employer.",
  },
  {
    cat: "rules",
    q: "Is this a team event?",
    a: "Both solo and team participation are supported. The exact team size limits are confirmed in the final event rules.",
  },
  {
    cat: "participants",
    q: "What happens after I submit?",
    a: "Your project enters technical evaluation against the published criteria for your challenge. Selected participants may progress to finalist stages and, from there, to conversations with hiring partners.",
  },
  {
    cat: "rules",
    q: "Who owns my project?",
    a: "You retain ownership of what you build under the published event terms, unless a specific challenge states different terms up front — in which case those terms are shown before you enter it.",
  },
  {
    cat: "companies",
    q: "Can companies participate?",
    a: "Yes. Companies can join as hiring partners, as challenge partners, or both — defining a problem and reviewing the submissions it produces.",
  },
  {
    cat: "companies",
    q: "Can companies sponsor the event?",
    a: "Yes. Sponsorship can cover a challenge, technology and cloud support, the finale, or broader community partnership. Reach out and we will share the current options.",
  },
  {
    cat: "companies",
    q: "How do I become a mentor or judge?",
    a: "Practitioners who build AI systems professionally can apply through the partner form. Mentors are confirmed and announced ahead of the challenge window.",
  },
]

/* ─── jobingen bridge ──────────────────────────────────────────────────── */

export const JOBINGEN_LAYERS = [
  { word: "Build", body: "Solve a real AI engineering challenge." },
  { word: "Prove", body: "Have the work evaluated on its merits." },
  { word: "Discover", body: "Become visible to companies that are hiring." },
  { word: "Connect", body: "Carry that proof into the wider Jobingen ecosystem." },
] as const

/* ─── nav + footer ─────────────────────────────────────────────────────── */

export const NAV_LINKS = [
  { label: "Challenges", href: "#tracks" },
  { label: "How it works", href: "#how" },
  { label: "For companies", href: "#companies" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Mentors", href: "#mentors" },
  { label: "FAQ", href: "#faq" },
] as const

export const FOOTER_COLS: { title: string; links: { label: string; href: string | null }[] }[] = [
  {
    title: "The arena",
    links: [
      { label: "Challenges", href: "#tracks" },
      { label: "How it works", href: "#how" },
      { label: "Evaluation", href: "#evaluation" },
      { label: "Grand finale", href: "#finale" },
    ],
  },
  {
    title: "Take part",
    links: [
      { label: "Participants", href: "#participants" },
      { label: "Companies", href: "#companies" },
      { label: "Sponsors", href: "#sponsors" },
      { label: "Mentors", href: "#mentors" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Rules", href: LINKS.rules },
      { label: "Privacy", href: LINKS.privacy },
      { label: "Terms", href: LINKS.terms },
    ],
  },
]

/* ─── seo ──────────────────────────────────────────────────────────────── */

export const SEO = {
  title: "JobHackathon — The AI Engineering Hiring Arena | Jobingen",
  description:
    "Build real AI solutions, prove your engineering skills, and get discovered by companies through JobHackathon by Jobingen.",
  url: "https://ai.jobingen.com/jobhackathon",
  ogImage: "/jobhackathon-og.png",
} as const

/* ─── registration form options ────────────────────────────────────────── */

export const CURRENT_STATUS = [
  "Student",
  "Recent graduate",
  "Working professional",
  "Freelancer",
  "Between roles",
] as const

export const AI_EXPERIENCE = [
  { value: "exploring", label: "Exploring", note: "Built a few things, still learning the stack" },
  { value: "building", label: "Building", note: "Shipped projects using LLMs or AI APIs" },
  { value: "production", label: "In production", note: "Run AI systems real users depend on" },
] as const

export const SKILL_OPTIONS = [
  "Python", "TypeScript", "Go", "Rust", "Java",
  "LLM APIs", "RAG", "Vector databases", "Agent frameworks", "Fine-tuning",
  "React", "Next.js", "Node.js", "FastAPI",
  "Docker", "Kubernetes", "AWS", "GCP", "Azure",
  "Postgres", "Evaluation & testing", "MLOps",
] as const

export const TEAM_PREFERENCE = [
  { value: "solo", label: "Solo", note: "I'll build on my own" },
  { value: "team", label: "I have a team", note: "We're entering together" },
  { value: "looking", label: "Looking for a team", note: "Match me with other builders" },
] as const

export const HIRING_AREAS = [
  "AI / ML engineering",
  "Backend engineering",
  "Full-stack engineering",
  "Data engineering",
  "Platform / infrastructure",
  "Applied research",
  "Internships",
] as const

export const PARTNERSHIP_TYPES = [
  { value: "hiring", label: "Hiring partner", note: "Discover and shortlist builders" },
  { value: "challenge", label: "Challenge partner", note: "Put a real problem in the arena" },
  { value: "technology", label: "Technology partner", note: "Provide tools, cloud or API access" },
  { value: "finale", label: "Finale partner", note: "Stand behind the showcase" },
  { value: "community", label: "Community partner", note: "Help us reach builders" },
] as const

export const BUDGET_RANGES = [
  "Prefer not to say",
  "Under ₹1 L",
  "₹1 L – ₹5 L",
  "₹5 L – ₹15 L",
  "₹15 L+",
  "In-kind / technology only",
] as const
