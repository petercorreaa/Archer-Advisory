"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { STATS, PARTNERS } from "@/lib/data";
import { SERVICES } from "@/lib/services";

// ── Static data ────────────────────────────────────────────────────────────

const HEADLINE = ["Precise accounting.", "Streamlined compliance.", "Built for law firms."];

const WHY_POINTS = [
  {
    label: "Proactive trust account monitoring",
    body: "Monthly reconciliations catch what annual reviews miss - if a trust account runs short or over, you hear it from us immediately, not from a surprise at year-end.",
  },
  {
    label: "Law-firm-only focus",
    body: "We don't serve restaurants, retailers, or startups. Our entire practice is built around the economics and ethics of legal service delivery.",
  },
  {
    label: "Integrated compliance",
    body: "Financial reporting and regulatory advisory delivered as a single, coordinated service, never siloed, never duplicated.",
  },
];


const DIFF_PILLARS = [
  [
    "Law Society & Trust Account Ethics",
    "Monthly three-way reconciliations, fiduciary rule compliance, and preparation for spot audits, compliance reviews, and trust examinations.",
  ],
  [
    "AML & Know-Your-Client",
    "Anti-money laundering program design and client risk classification for matters and retainers.",
  ],
  [
    "Conflict Check Frameworks",
    "Process design and technology integration for comprehensive matter-level conflict identification.",
  ],
  [
    "Financial Regulatory Filings",
    "Law Society trust report filings, trust shortage notifications, and mandatory disclosure compliance.",
  ],
];

const TESTIMONIALS = [
  {
    quote: [
      "I've had the opportunity to work with the Archer Advisory team for the past few years, and it has been a very positive experience. They are knowledgeable, responsive, and genuinely focused on helping law firms stay compliant with Law Society requirements.",
      "During that time, our firm has gone through two Law Society audits, including trust-related reviews, both of which were successful. Archer has been particularly helpful with the day-to-day management of our trust accounting, reconciliations, and ensuring funds are properly recorded and transferred.",
      "They are also excellent at identifying potential issues early, communicating clearly, and being available when questions arise. Having their support gives me confidence that the financial and compliance side of the practice is being managed carefully and professionally. I would gladly recommend the Archer Advisory team to other law firms.",
    ],
    firm: "Cedric Marin Immigration Law PC",
  },
  {
    quote: [
      "Archer Advisory has been an incredible resource for both my business and personal accounting needs. They are thorough, responsive, cost-effective, and especially knowledgeable when it comes to Clio and legal accounting. As a small business owner, I truly value having a team I can trust with my finances.",
    ],
    firm: "Conron Law PC",
  },
];

// ── Component ──────────────────────────────────────────────────────────────

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ── Full-motion experience ─────────────────────────────────────
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        // Hero — staggered word reveal, runs once on load
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(
            ".hero-word",
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.045, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            ".hero-fade",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power2.out" },
            "-=0.3"
          );

        // Hero background parallax — scrubbed to scroll
        gsap.to(".hero-bg", {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Scroll-scrub reveals — each section slides up as it enters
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

        // Why Archer — numbered points reveal one at a time, not simultaneously
        gsap.fromTo(
          ".js-why-point",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.22,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-why-points",
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );

        // Differentiator interior lines stagger when diff section comes into view
        gsap.fromTo(
          ".js-diff-line",
          { x: -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.09,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-diff-section",
              start: "top 65%",
              toggleActions: "play none none none",
            },
          }
        );

        // Service cards — stagger from below, play-once
        gsap.fromTo(
          ".js-service-card",
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.11,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-services-grid",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        // Stats count-up — each counter fires independently when in view
        STATS.forEach((stat, i) => {
          if (stat.placeholder) return; // "[NUMBER]" stays static until real figures land
          const el = rootRef.current?.querySelectorAll(".js-stat-value")[i] as HTMLElement | null;
          if (!el) return;
          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: stat.end,
            duration: 2.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
            onUpdate() {
              el.textContent = Math.round(proxy.val) + stat.suffix;
            },
          });
        });

        // Testimonial cards stagger
        gsap.fromTo(
          ".js-testimonial-card",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.13,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-testimonials-grid",
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );

      });

      // ── Reduced-motion: show everything at final state immediately ─
      mm.add("(prefers-reduced-motion: reduce), (max-width: 1023px)", () => {
        gsap.set(
          ".hero-word, .hero-fade, .js-reveal, .js-why-archer, .js-why-point, .js-diff-line, .js-service-card, .js-testimonial-card",
          { opacity: 1, y: 0, x: 0, scale: 1 }
        );
        STATS.forEach((stat, i) => {
          const el = rootRef.current?.querySelectorAll(".js-stat-value")[i] as HTMLElement | null;
          if (el) el.textContent = stat.placeholder ? "[NUMBER]" : stat.end + stat.suffix;
        });
      });

      // Refresh once after all triggers are registered
      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* ═══════════════════════════════════════════════════════════════
          1. HERO
          Full-viewport dark hero with CSS architectural grid + GSAP parallax.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="js-hero relative min-h-screen flex items-center overflow-hidden">
        {/* Background layer — parallax target */}
        <div
          className="hero-bg absolute inset-0 will-change-transform"
          style={{
            backgroundImage: [
              "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(150deg, #090914 0%, #12122e 45%, #0b1828 100%)",
            ].join(", "),
            backgroundSize: "72px 72px, 72px 72px, 100% 100%",
            top: "-15%",
            bottom: "-15%",
          }}
        />

        {/* Brand-blue radial accent — top-right quadrant */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 78% 20%, rgba(16,12,158,0.22) 0%, transparent 68%)",
          }}
        />

        {/* Subtle vignette at the bottom for content legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(9,9,20,0.6) 0%, transparent 100%)",
          }}
        />

        {/* Hero content */}
        <Container className="relative z-10 pt-36 pb-32 lg:pt-44 lg:pb-40">
          <div className="max-w-5xl">
            {/* Eyebrow */}
            <p className="hero-fade font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-9">
              Archer Advisory - Law Firm Financial Services
            </p>

            {/* Headline — each word is individually animated */}
            <h1
              className="text-white mb-9"
              style={{ fontSize: "clamp(2.1rem, 6.5vw, 5.25rem)", lineHeight: 1.04, letterSpacing: "-0.02em" }}
            >
              {HEADLINE.map((line, li) => (
                <span key={li} className="block">
                  {line.split(" ").map((word, wi, arr) => (
                    <span
                      key={wi}
                      className="hero-word inline-block"
                      style={{ marginRight: wi < arr.length - 1 ? "0.3em" : 0 }}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            {/* Subhead */}
            <p className="hero-fade max-w-2xl text-lg lg:text-xl text-white/60 leading-relaxed mb-11">
              Archer Advisory serves as your firm's financial and compliance backbone, from Law
              Society compliance to AML advisory, so your lawyers can focus entirely on the law.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="hero-fade"
              >
                Book a consultation
              </Button>
              <Button
                href="/services"
                variant="ghost"
                size="lg"
                className="hero-fade"
              >
                Our services
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2 + 3. STICKY SLIDE-OVER BLOCK
          Why Archer is sticky within this wrapper. Once the Differentiator
          scrolls past, the wrapper ends and Why Archer unsticks — preventing
          it from reappearing below the Differentiator.
      ══════════════════════════════════════════════════════════════════ */}
      <div>

      {/* 2. VALUE PROPOSITION */}
      <section className="js-why-archer sticky top-[112px] z-[1] min-h-screen flex flex-col justify-center bg-white py-28 lg:py-36">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            {/* Left — intro, left-aligned */}
            <div className="max-w-xl text-left">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-7">
                Why Archer Advisory
              </p>
              <h2 className="text-ink" style={{ lineHeight: 1.06 }}>
                The standard for financial integrity in legal practice.
              </h2>
              <p className="mt-7 text-lg text-ink/60 leading-relaxed">
                Law firms operate in one of the most compliance-dense environments in professional
                services. We built our practice around that reality, combining accounting depth with
                regulatory fluency so nothing falls through the cracks.
              </p>
            </div>

            {/* Right — numbered points, staggered reveal on scroll */}
            <div className="js-why-points space-y-10 lg:pt-2">
              {WHY_POINTS.map(({ label, body }, i) => (
                <div key={label} className="js-why-point flex gap-6">
                  <span
                    aria-hidden="true"
                    className="font-heading font-bold text-brand-orange/35 shrink-0 w-9"
                    style={{ fontSize: "1.5rem", lineHeight: 1.2 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-heading font-semibold text-base text-ink mb-2">{label}</p>
                    <p className="text-base text-ink/55 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. DIFFERENTIATOR SPOTLIGHT — slides up over the pinned Why Archer section
          Sand section housing the blue gradient panel — compliant with the
          rule that .gradient-blue only lives on sand surfaces.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="js-diff-section relative z-[2] py-28 lg:py-36 bg-brand-sand">
        <Container>
          {/* Section label above the panel */}
          <div className="mb-12 flex items-center gap-4">
            <div className="w-6 h-px bg-ink/25" aria-hidden="true" />
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40">
              Our Differentiator
            </p>
          </div>

          {/* The gradient panel */}
          <div
            className="js-diff-panel gradient-blue rounded-2xl overflow-hidden"
            style={{
              boxShadow:
                "0 40px 80px rgba(16,12,158,0.28), 0 8px 24px rgba(0,0,0,0.18)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {/* Left — the claim */}
              <div className="p-10 lg:p-16">
                <h2
                  className="js-diff-line text-white mb-8"
                  style={{ lineHeight: 1.05, fontSize: "clamp(1.6rem, 4vw, 3rem)" }}
                >
                  Compliance beyond accounting.
                </h2>
                <p className="js-diff-line text-base text-white/68 leading-relaxed mb-5">
                  Archer leads your Law Society regulatory response, from audit defence to
                  catching trust account shortages early enough to satisfy the prompt reporting
                  obligations imposed by your Law Society, before they become a bigger problem.
                </p>
                <p className="js-diff-line text-base text-white/68 leading-relaxed mb-10">
                  We also advise on conflict checks, AML compliance, and the financial and
                  ethical calls that come with running a compliant practice.
                </p>
                <Link
                  href="/services"
                  className="js-diff-line js-tap-link inline-flex items-center gap-2.5 font-heading font-semibold text-sm
                             text-white/80 border-b border-white/30 pb-0.5
                             hover:text-white hover:border-white transition-colors duration-200"
                >
                  Explore our advisory services
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              {/* Right — compliance pillars */}
              <div className="p-10 lg:p-16">
                <p className="js-diff-line font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-9">
                  Areas of advisory
                </p>
                <ul className="space-y-7">
                  {DIFF_PILLARS.map(([title, desc]) => (
                    <li key={title} className="js-diff-line flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-5 h-5 rounded-full border border-white/25 flex items-center justify-center shrink-0"
                      >
                        <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                          <path
                            d="M1.5 3.5l2 2 4-4"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="font-heading font-semibold text-sm text-white mb-1">
                          {title}
                        </p>
                        <p className="text-sm text-white/52 leading-relaxed">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      </div>{/* end sticky slide-over block */}

      {/* ═══════════════════════════════════════════════════════════════
          4. SERVICES PREVIEW
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-white">
        <Container>
          <div className="js-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-5">
                Services
              </p>
              <h2 className="text-ink max-w-xs" style={{ lineHeight: 1.06 }}>
                What we do for your firm.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 font-heading font-semibold text-base
                         text-white bg-brand-orange rounded-full px-7 py-3.5 whitespace-nowrap
                         shadow-[0_4px_20px_rgba(207,67,43,0.28)]
                         hover:bg-brand-orange/90 hover:shadow-[0_6px_28px_rgba(207,67,43,0.38)]
                         transition-all duration-250 ease-brand"
            >
              View all services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="js-services-grid grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="js-service-card group block border border-ink/[0.08] rounded-xl p-9
                           shadow-[0_4px_24px_rgba(26,26,26,0.07)]
                           hover:border-brand-orange/25 hover:shadow-[0_6px_32px_rgba(207,67,43,0.09)]
                           transition-all duration-300 ease-brand"
              >
                <h3
                  className="font-heading font-semibold text-ink mb-4 leading-snug"
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}
                >
                  {svc.title}
                </h3>
                <p className="text-base text-ink/55 leading-relaxed mb-7">{svc.teaser}</p>
                <span
                  className="inline-flex items-center gap-1.5 font-heading font-semibold text-sm
                             text-brand-orange opacity-0 translate-y-1
                             group-hover:opacity-100 group-hover:translate-y-0
                             transition-all duration-250 ease-brand"
                >
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. STATS
          Dark ink section — count-up animation via GSAP.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="js-reveal py-28 lg:py-36 bg-ink">
        <Container>
          <div className="flex justify-center">
            {STATS.map(({ end, suffix, label, placeholder }) => (
              <div key={label} className="text-center">
                <p
                  className="js-stat-value font-heading font-bold text-white"
                  style={{
                    fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                  aria-label={placeholder ? `[NUMBER] ${label}` : `${end}${suffix} ${label}`}
                >
                  {/* Initial value shown before GSAP fires (or permanently, if placeholder) */}
                  {placeholder ? "[NUMBER]" : `0${suffix}`}
                </p>
                <p className="mt-3 text-base text-white/45 font-body leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. PLATFORM PARTNERS MARQUEE
          CSS-animated infinite horizontal scroll. Reduced-motion falls
          back to a static centered list (handled in globals.css).
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-white border-t border-b border-ink/[0.07]">
        <Container>
          <p className="text-center font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/30 mb-5">
            Trusted integrations
          </p>
          {/* Tier upgrade to Gold expected; bump this label once confirmed. */}
          <div className="flex justify-center mb-10">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                         border border-brand-orange/25 bg-brand-orange/5
                         font-heading text-xs font-semibold text-brand-orange"
            >
              Clio Silver Partner
            </span>
          </div>
        </Container>

        {/* Visually hidden accessible list */}
        <ul className="sr-only" aria-label="Integration partners">
          {PARTNERS.map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ul>

        {/* Visual marquee — aria-hidden so screen readers use the list above */}
        <div className="overflow-hidden" aria-hidden="true">
          <div className="marquee-track flex items-center gap-24 w-max px-8">
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <span key={i} className="shrink-0 flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto max-w-[190px] object-contain"
                />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. TESTIMONIALS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-white">
        <Container>
          <div className="js-reveal text-center mb-16">
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-6">
              Client Perspectives
            </p>
            <h2 className="text-ink" style={{ lineHeight: 1.06 }}>
              Trusted by leading law firms.
            </h2>
          </div>

          <div className="js-testimonials-grid grid grid-cols-1 md:grid-cols-2 gap-5 items-start max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.firm}
                className="js-testimonial-card bg-white rounded-xl p-9 flex flex-col border border-ink/[0.08]"
                style={{ boxShadow: "0 4px 24px rgba(26,26,26,0.07)" }}
              >
                {/* Open-quote mark */}
                <svg
                  width="30"
                  height="22"
                  viewBox="0 0 30 22"
                  fill="none"
                  className="mb-7 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M0 22V13.6C0 9.87 .74 6.93 2.22 4.62 3.7 2.3 5.97.73 9.02 0L10.56 2.42C8.72 3 7.34 4.03 6.38 5.5 5.42 6.97 4.91 8.65 4.84 10.56h4.62V22H0zm16.56 0V13.6c0-3.73.74-6.67 2.22-8.98C20.26 2.3 22.53.73 25.58 0L27.12 2.42c-1.84.58-3.22 1.61-4.18 3.08-.96 1.47-1.47 3.15-1.54 5.06h4.62V22H16.56z"
                    fill="#CF432B"
                    fillOpacity="0.12"
                  />
                </svg>

                <blockquote className="text-base text-ink/72 leading-relaxed mb-8 space-y-4">
                  {t.quote.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </blockquote>

                <figcaption className="border-t border-ink/[0.07] pt-5 mt-auto">
                  <p className="font-heading font-semibold text-sm text-ink">{t.firm}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

    </div>
  );
}
