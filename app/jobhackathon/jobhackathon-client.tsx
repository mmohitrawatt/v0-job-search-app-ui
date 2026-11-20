"use client"

/* ──────────────────────────────────────────────────────────────────────────
   JobHackathon — the landing page.

   Section order follows the narrative, not a template:
     problem → new model → the build → the proof → the discovery →
     the opportunity → the ecosystem.
   ────────────────────────────────────────────────────────────────────────── */

import { CSS } from "./styles"
import { Nav } from "@/components/jobhackathon/nav"
import { Hero } from "@/components/jobhackathon/hero"
import { ValueStrip, WhyJobHackathon, HowItWorks } from "@/components/jobhackathon/story"
import {
  ChallengeTracks,
  ChallengePreview,
  EvaluationSection,
} from "@/components/jobhackathon/arena"
import {
  ParticipantsSection,
  CompaniesSection,
  PartnersSection,
  SponsorsSection,
  MentorsSection,
} from "@/components/jobhackathon/audiences"
import {
  Marquee,
  FinalistsSection,
  FinaleSection,
  JobingenSection,
  FAQ,
  FinalCTA,
  Footer,
  StickyCTA,
} from "@/components/jobhackathon/close"

export function JobHackathonClient() {
  return (
    <>
      <style>{CSS}</style>

      <div className="jh">
        <a href="#main" className="jh-skip">
          Skip to content
        </a>

        <Nav />

        <main id="main">
          {/* ── the promise ── */}
          <Hero />
          <ValueStrip />

          {/* ── the problem, and the new model ── */}
          <WhyJobHackathon />
          <HowItWorks />

          {/* ── the build ── */}
          <ChallengeTracks />
          <ChallengePreview />

          <Marquee />

          {/* ── the proof ── */}
          <EvaluationSection />

          {/* ── the three audiences ── */}
          <ParticipantsSection />
          <CompaniesSection />
          <PartnersSection />

          {/* ── the discovery ── */}
          <FinalistsSection />
          <FinaleSection />

          {/* ── the ecosystem ── */}
          <SponsorsSection />
          <MentorsSection />
          <JobingenSection />

          <FAQ />
          <FinalCTA />
        </main>

        <Footer />
        <StickyCTA />
      </div>
    </>
  )
}
