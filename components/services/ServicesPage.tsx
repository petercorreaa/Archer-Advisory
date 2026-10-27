"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SERVICES } from "@/lib/services";

// ── Static data ────────────────────────────────────────────────────────────

const COMPLIANCE_PILLARS = [
  {
    title: "Conflict Checks & AML Compliance",
    body: "Archer builds your firm's conflict check frameworks - automated intake screening, adverse-party database configuration, and clear escalation and waiver protocols - alongside a tailored AML compliance program covering client identification and verification, source-of-funds inquiry, cash receipt controls, and ongoing relationship monitoring under your Law Society's rules. Both are maintained with periodic reviews and ongoing staff training, so your compliance posture keeps pace with your practice.",
    detail: [],
  },
  {
    title: "Trust Account Ethics & Law Society Compliance",
    body: "Beyond the numbers, we advise on the ethical duties that govern your trust accounts, from the permissible uses of client funds to the precise record-keeping obligations imposed by your Law Society. We represent firms during Law Society spot audits, compliance reviews, and full-scope trust examinations, and prepare the supporting workpapers.",
    detail: [
      "Ethics-of-trust-accounts advisory and training",
      "Spot audit, compliance review, and trust examination preparation",
      "Internal control assessments and workpaper assembly",
      "Client funds usage and disbursement advisory",
    ],
  },
  {
    title: "Regulatory Filings & Reporting",
    body: "Law firms face a growing body of mandatory financial disclosure and reporting obligations, from Law Society trust report filings to CRA returns and foreign asset disclosure. Archer prepares and files these on your behalf, ensuring accuracy and meeting all deadlines. We monitor regulatory changes across Canadian Law Societies and proactively flag anything that affects your practice.",
    detail: [
      "Law Society trust report filings and annual financial reporting",
      // TODO: confirm scope of CRA/foreign-asset filings offered to Canadian firms
      "CRA returns and foreign asset disclosure (T1135)",
      "Trust account shortage or overage notification procedures",
      "Regulatory correspondence and audit support",
    ],
  },
];

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Discovery & Assessment",
    headline: "We begin by listening.",
    body: "Our first conversation is about understanding your firm, not accessing your systems. We interview your finance team and managing partners, ask what technology and practice management platforms you run, and talk through your reconciliation history and where you feel your compliance gaps are. From there, we put together a proposal - system access and detailed review only begin once you've signed on.",
    points: [
      "Structured interviews with finance team and managing partners",
      "Discussion of your current technology and practice management stack",
      "Conversation on reconciliation history and where you see compliance gaps",
      "Proposal delivered within 10 business days",
    ],
  },
  {
    n: "02",
    title: "Engagement Design",
    headline: "Bespoke, not templated.",
    body: "Based on our assessment, we design a service engagement tailored to your firm's scale, practice areas, and risk profile. We document the scope, deliverables, timelines, and success criteria, and you review and approve everything before we begin. No scope creep. No surprises.",
    points: [
      "Service scope document and deliverable schedule",
      "Engagement letter with clear KPIs and reporting cadence",
      "Dedicated partner assigned before engagement start",
    ],
  },
  {
    n: "03",
    title: "Implementation & Integration",
    headline: "Inside your systems, not alongside them.",
    body: "Our advisors work directly within your existing systems - your practice management platform, your accounting software, your document management system. We do not ask you to adopt new tools to suit our workflow. We adapt to yours, then improve it from within.",
    points: [
      "Direct integration with Clio, LEAP, PC Law, Cosmolex, Soluno, QuickBooks, Xero",
      "Live reconciliation walkthroughs with your finance team",
      "Process documentation and standard operating procedures",
      "Phased implementation with quality checkpoints at each stage",
    ],
  },
  {
    n: "04",
    title: "Ongoing Advisory",
    headline: "A partner, not a service ticket.",
    body: "A dedicated Archer partner is assigned to your firm for the life of the engagement. You will speak to the same person at every monthly review, someone who knows your accounts, your partners, and your history. Proactive alerts, quarterly strategic reviews with managing partners, and fast response times during the workweek, typically within an hour.",
    points: [
      "Named partner for the life of the engagement",
      "Monthly reporting and management accounts delivery",
      "Quarterly strategic review with managing partners",
      "Fast response times during the workweek, typically within an hour",
    ],
  },
];

const PAGE_HEADLINE = ["Every service your firm", "needs. Nothing it doesn't."];

// ── Component ──────────────────────────────────────────────────────────────

export function ServicesPage() {
  const rootRef        = useRef<HTMLDivElement>(null);
  const processOuterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ── Full-motion ──────────────────────────────────────────────────
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        // Page header — word stagger
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(
            ".svc-word",
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.048, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            ".svc-fade",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.65, ease: "power2.out" },
            "-=0.25"
          );

        // Page header background parallax
        gsap.to(".svc-hero-bg", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-svc-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Section reveals — scrub 1 (same cadence as Home/About)
        gsap.utils.toArray<HTMLElement>(".js-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 64, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                end: "top 52%",
                scrub: 1,
              },
            }
          );
        });

        // Service ledger rows — numeral, lead copy, then outcomes cascade in
        gsap.utils.toArray<HTMLElement>(".js-svc-row").forEach((row) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          });

          tl.fromTo(
            row.querySelector(".js-svc-num"),
            { x: -28, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: "power2.out" }
          )
            .fromTo(
              row.querySelector(".js-svc-lead"),
              { y: 26, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
              "-=0.45"
            )
            .fromTo(
              row.querySelectorAll(".js-svc-outcome"),
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.055, duration: 0.5, ease: "power2.out" },
              "-=0.4"
            );
        });

        // Compliance panel entrance (same as Home differentiator)
        gsap.fromTo(
          ".js-compliance-panel",
          { y: 56, opacity: 0, scale: 0.975 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-compliance-panel",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        // Compliance pillar cards stagger
        gsap.fromTo(
          ".js-pillar-card",
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-pillars-grid",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        // ── Pinned process section ───────────────────────────────────────
        // Capture element inside the callback so it's always current.
        const po = rootRef.current?.querySelector<HTMLElement>("[data-process-outer]");
        if (po) {
          const STEP_COUNT = PROCESS_STEPS.length;
          const activeIdx = { val: 0 };

          const panels   = po.querySelectorAll<HTMLElement>(".js-process-step");
          const navItems = po.querySelectorAll<HTMLElement>(".js-process-nav");
          panels.forEach((p, i)   => gsap.set(p, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 28 }));
          navItems.forEach((n, i) => gsap.set(n, { opacity: i === 0 ? 1 : 0.28 }));

          ScrollTrigger.create({
            trigger: po,
            start: "top top",
            end: "bottom bottom",
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) => {
              const newIdx = Math.min(Math.floor(progress * STEP_COUNT), STEP_COUNT - 1);
              if (newIdx === activeIdx.val) return;

              const prev = activeIdx.val;
              activeIdx.val = newIdx;
              const dir = newIdx > prev ? 1 : -1;

              if (panels[prev])    gsap.to(panels[prev], { opacity: 0, y: -24 * dir, duration: 0.3, ease: "power2.in" });
              if (panels[newIdx])  gsap.fromTo(
                panels[newIdx],
                { opacity: 0, y: 28 * dir },
                { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", delay: 0.15 }
              );

              navItems.forEach((n, i) =>
                gsap.to(n, { opacity: i === newIdx ? 1 : 0.28, duration: 0.3 })
              );

              const fill = po.querySelector<HTMLElement>(".js-process-bar-fill");
              if (fill) gsap.to(fill, { scaleX: (newIdx + 1) / STEP_COUNT, duration: 0.4, ease: "power2.inOut" });
            },
          });
        }
      });

      // ── Reduced-motion: snap all animated targets to final state ──────
      // (CSS handles the process section layout collapse via globals.css)
      mm.add("(prefers-reduced-motion: reduce), (max-width: 1023px)", () => {
        gsap.set(
          ".svc-word, .svc-fade, .js-reveal, .js-svc-num, .js-svc-lead, .js-svc-outcome, .js-compliance-panel, .js-pillar-card, .js-process-step, .js-process-nav",
          { opacity: 1, y: 0, x: 0, scale: 1 }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>

      {/* ═══════════════════════════════════════════════════════════════
          1. PAGE HEADER
      ══════════════════════════════════════════════════════════════════ */}
      <section className="js-svc-hero relative flex items-center overflow-hidden" style={{ minHeight: "58vh" }}>
        <div
          className="svc-hero-bg absolute inset-0 will-change-transform"
          style={{
            backgroundImage: [
              "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(155deg, #090914 0%, #12122e 50%, #0a1420 100%)",
            ].join(", "),
            backgroundSize: "72px 72px, 72px 72px, 100% 100%",
            top: "-15%",
            bottom: "-15%",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 65% at 85% 15%, rgba(16,12,158,0.2) 0%, transparent 65%)" }}
        />
        <Container className="relative z-10 pt-36 pb-16 lg:pt-40 lg:pb-20">
          <p className="svc-fade font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-8">
            Services
          </p>
          <h1
            className="text-white max-w-4xl"
            style={{ fontSize: "clamp(2rem, 6vw, 4.75rem)", lineHeight: 1.06, letterSpacing: "-0.02em" }}
          >
            {PAGE_HEADLINE.map((line, li) => (
              <span key={li} className="block">
                {line.split(" ").map((word, wi, arr) => (
                  <span key={wi} className="svc-word inline-block" style={{ marginRight: wi < arr.length - 1 ? "0.3em" : 0 }}>
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="svc-fade mt-8 max-w-xl text-lg text-white/58 leading-relaxed">
            Purpose-built financial and compliance services for law firms, each one designed around
            the specific obligations, rhythms, and risks of legal practice.
          </p>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. CORE SERVICES — numbered editorial ledger rows
          Image-free: the oversized outlined numeral carries the visual
          weight, and each row splits into "what it is" / "what's included".
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white">
        {SERVICES.map((svc) => (
          <div
            key={svc.n}
            className="js-svc-row group relative border-t border-ink/8
                       transition-colors duration-500 ease-brand hover:bg-brand-sand/25"
          >
            {/* Orange rule that draws across the top edge on hover */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-px w-0 bg-brand-orange
                         transition-all duration-700 ease-brand group-hover:w-full"
            />

            <Container className="py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8">

                {/* Numeral — outlined, fills orange on hover */}
                <div className="lg:col-span-2">
                  <span
                    aria-hidden="true"
                    className="js-svc-num block font-heading font-bold leading-none select-none
                               text-transparent transition-colors duration-500 ease-brand
                               group-hover:text-brand-orange/90"
                    style={{
                      fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                      WebkitTextStroke: "1.5px rgba(26,26,26,0.18)",
                    }}
                  >
                    {svc.n}
                  </span>
                </div>

                {/* What it is */}
                <div className="js-svc-lead lg:col-span-5">
                  <h2
                    className="text-ink mb-5"
                    style={{ fontSize: "clamp(1.4rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
                  >
                    {svc.title}
                  </h2>
                  <p className="text-base text-ink/65 leading-relaxed mb-8">{svc.description}</p>

                  <Link
                    href={`/services/${svc.slug}`}
                    className="js-tap-link inline-flex items-center gap-2 font-heading font-semibold text-sm text-brand-orange
                               border-b border-brand-orange/30 pb-0.5 hover:border-brand-orange
                               transition-colors duration-200"
                  >
                    Explore this service
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-brand group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>

                {/* What's included */}
                <div className="js-svc-outcomes lg:col-span-5">
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/35 mb-6">
                    What&rsquo;s included
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {svc.outcomes.map((out) => (
                      <li key={out} className="js-svc-outcome flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-4 h-4 rounded-full border border-brand-orange/40
                                     flex items-center justify-center shrink-0"
                        >
                          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                            <path d="M1 3l2 2 4-4" stroke="#CF432B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span className="text-base text-ink/65 leading-relaxed">{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </Container>
          </div>
        ))}
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. COMPLIANCE ADVISORY — sand + blue gradient (the differentiator)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-brand-sand">
        <Container>

          {/* Section intro */}
          <div className="js-reveal grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-20 mb-16">
            <div>
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-5">
                Compliance Advisory
              </p>
              <h2 className="text-ink" style={{ lineHeight: 1.06 }}>
                Beyond accounting. Into compliance.
              </h2>
            </div>
            <div className="flex items-center">
              <p className="text-base text-ink/65 leading-relaxed">
                Most accounting firms stop at the numbers. Archer goes further, advising your firm
                on the compliance obligations that sit alongside your financial management. This is
                the service that sets us apart, and the one our clients value most.
              </p>
            </div>
          </div>

          {/* Gradient panel */}
          <div
            className="js-compliance-panel gradient-blue rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 40px 80px rgba(16,12,158,0.28), 0 8px 24px rgba(0,0,0,0.18)" }}
          >
            {/* Panel header */}
            <div className="px-10 lg:px-16 pt-12 lg:pt-14 pb-10 border-b border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
                <div>
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 mb-5">
                    Our Differentiator
                  </p>
                  <h3
                    className="text-white"
                    style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.6rem)", lineHeight: 1.07 }}
                  >
                    Compliance beyond accounting.
                  </h3>
                </div>
                <p className="text-base text-white/65 leading-relaxed">
                  We advise on conflict checks, AML compliance programmes, trust account ethics, and
                  the regulatory decisions that expose firms to professional liability, areas no
                  standard accounting firm covers.
                </p>
              </div>
            </div>

            {/* Pillar cards grid */}
            <div className="js-pillars-grid grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
              {COMPLIANCE_PILLARS.map((pillar, i) => {
                const isTrailingOdd =
                  COMPLIANCE_PILLARS.length % 2 !== 0 && i === COMPLIANCE_PILLARS.length - 1;
                return (
                  <div
                    key={pillar.title}
                    className={`js-pillar-card bg-white/[0.04] p-10 lg:p-12 ${isTrailingOdd ? "md:col-span-2" : ""}`}
                  >
                    <div className="w-6 h-px bg-white/30 mb-6" aria-hidden="true" />
                    <h4 className="font-heading font-semibold text-white mb-4" style={{ fontSize: "1.1rem", lineHeight: 1.2 }}>
                      {pillar.title}
                    </h4>
                    <p className="text-base text-white/60 leading-relaxed mb-6">{pillar.body}</p>
                    {pillar.detail.length > 0 && (
                      <ul className="space-y-2">
                        {pillar.detail.map((d) => (
                          <li key={d} className="flex items-start gap-3 text-sm text-white/45">
                            <span aria-hidden="true" className="mt-0.5 text-white/30">-</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Panel footer CTA */}
            <div className="px-10 lg:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10">
              <p className="text-base text-white/55 max-w-lg leading-relaxed">
                All compliance advisory services are delivered by senior practitioners with direct
                Law Society regulatory experience, not junior staff working from a checklist.
              </p>
              <Button href="/contact" variant="ghost" className="shrink-0">
                Schedule a compliance review
              </Button>
            </div>
          </div>

        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. HOW WE WORK — pinned scroll-driven progression
          Outer div holds the extra scroll space; inner div is sticky.
          GSAP fires step transitions via onUpdate.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-t border-ink/8">
        {/* Outer: the scroll-space container */}
        <div
          ref={processOuterRef}
          data-process-outer
          style={{ height: `${PROCESS_STEPS.length * 100}vh` }}
        >
          {/* Sticky inner — occupies one viewport below the fixed header */}
          <div
            data-process-sticky
            className="sticky overflow-hidden flex flex-col"
            style={{ top: "120px", height: "calc(100vh - 120px)" }}
          >
            {/* Thin progress bar at the top */}
            <div className="shrink-0 h-px bg-ink/8">
              <div
                className="js-process-bar-fill h-full bg-brand-orange origin-left"
                style={{ transform: "scaleX(0.25)" }}
                aria-hidden="true"
              />
            </div>

            <Container className="flex-1 flex flex-col justify-center py-6">
              {/* Section label */}
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-6">
                How We Work
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-20">

                {/* Left: step navigation */}
                <div className="flex flex-col justify-center gap-4 lg:gap-6">
                  {PROCESS_STEPS.map((step) => (
                    <div
                      key={step.n}
                      className="js-process-nav flex items-center gap-4"
                    >
                      <span className="font-heading font-bold text-xs text-brand-orange/70 w-7 shrink-0">
                        {step.n}
                      </span>
                      <span className="font-heading font-semibold text-base text-ink leading-snug">
                        {step.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Right: step content — all stacked, GSAP shows one at a time */}
                <div className="relative" style={{ minHeight: "480px" }}>
                  {PROCESS_STEPS.map((step, i) => (
                    <div
                      key={step.n}
                      className={`js-process-step absolute inset-0 flex flex-col justify-center process-step-${i}`}
                    >
                      {/* Step number (large decorative) */}
                      <span
                        aria-hidden="true"
                        className="font-heading font-bold text-ink/[0.04] select-none mb-2"
                        style={{ fontSize: "clamp(2.75rem, 12.5vw, 6rem)", lineHeight: 1.2 }}
                      >
                        {step.n}
                      </span>

                      <h3
                        className="font-heading font-bold text-ink mb-4"
                        style={{ fontSize: "clamp(1.35rem, 3vw, 2.1rem)", lineHeight: 1.1 }}
                      >
                        {step.headline}
                      </h3>
                      <p className="text-base text-ink/65 leading-relaxed mb-7 max-w-lg">
                        {step.body}
                      </p>
                      <ul className="space-y-2.5">
                        {step.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-3">
                            <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                            <span className="text-base text-ink/60 leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

              </div>
            </Container>
          </div>
        </div>
      </section>


    </div>
  );
}
