"use client";

import { useEffect, useRef } from "react";
import { GlobePulse } from "@/components/ui/cobe-globe-pulse";
import Link from "next/link";
import { Container } from "@/components/Container";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { STATS } from "@/lib/data";

// ── Static data ────────────────────────────────────────────────────────────

const VALUES = [
  {
    n: "01",
    name: "Excellence",
    body: "We do not accept close enough. Every reconciliation, every report, every advisory engagement is held to a standard we would not hesitate to defend before a regulator, a Law Society examiner, or a managing partner.",
  },
  {
    n: "02",
    name: "Integrity",
    body: "We advise with candor. If your trust account practices carry risk, we will tell you, plainly, and before a regulator does. Our interest is your firm's long-term health, not your short-term comfort.",
  },
  {
    n: "03",
    name: "Partnership",
    body: "We measure our success by yours. Our advisors are accessible, proactive, and invested in your firm's trajectory, not just its quarterly reports. We are colleagues, not vendors.",
  },
];

// Headshots not yet supplied — cards fall back to the initials treatment below.
const TEAM = [
  {
    initials: "MD",
    name: "Mathias Dos",
    email: "mathias.dos@archeradvisory.ca",
    role: "Founder & Partner",
    bio: [
      "Mathias specializes in trust accounting, legal bookkeeping, and regulatory compliance for lawyers and law firms across Canada. Working with sole practitioners, boutique firms, and multi-lawyer practices, he has extensive experience supporting firms with trust accounting requirements, Law Society compliance obligations, trust reconciliations, audit preparation, and financial reporting under the rules established by various provincial Law Societies.",
      "His expertise extends across multiple Canadian jurisdictions, helping legal professionals navigate the unique trust accounting and record-keeping requirements imposed by provincial regulators while maintaining efficient and compliant accounting systems. Mathias works closely with firms to strengthen internal controls, improve financial processes, and ensure they always remain audit ready.",
      "He is one of the few accountants to have successfully represented law firms during Law Society spot audits, compliance reviews, and full-scope trust examinations in Canada, across various Canadian Law Societies. His practical understanding of both legal accounting operations and regulatory expectations enables him to provide valuable guidance to firms seeking to reduce compliance risk and safeguard client trust funds.",
      "In his spare time, you can find him travelling the world, experimenting with new recipes, or spending time with his dog, Cuddles, who proudly serves as the firm's official Head of Security.",
    ],
    accent: "from-[#0a0a18] to-[#1a1a38]",
  },
  {
    initials: "KC",
    name: "Kanwar Cheema",
    email: "kanwar.cheema@archeradvisory.ca",
    role: "Accounting Manager",
    bio: [
      "After studying Accounting at St. Lawrence College, Kanwar gained experience across a variety of industries before discovering his passion for trust accounting and compliance within the legal profession. Over the years, he has developed extensive expertise in helping lawyers and law firms maintain compliance with the requirements of Law Societies and Bar Associations across North America.",
      "In addition to his compliance expertise, Kanwar specialises in sales tax matters and accounting process optimisation. He works closely with legal professionals to review and improve accounting workflows, helping firms implement practical and efficient processes that support both compliance and operational effectiveness.",
      "Outside of work, Kanwar enjoys drawing, running, exploring new restaurants and cuisines, travelling, and continuing his quest to find the best vanilla cake in the city.",
    ],
    accent: "from-[#0f0a1e] to-[#1e1028]",
  },
  {
    initials: "JG",
    name: "Jessica Graham",
    email: "jessica.graham@archeradvisory.ca",
    role: "Client Success Specialist",
    bio: [
      "Jessica joined Archer Advisory in 2024 and is often one of the first people clients connect with when joining our firm. She is dedicated to creating a smooth and stress-free onboarding experience while building meaningful client relationships. In addition to client communications, Jessica helps manage internal systems, coordinates file organisation, and supports technology initiatives that keep the team operating efficiently.",
      "Before joining Archer Advisory, Jessica managed the day-to-day operations of a construction company specialising in insurance restoration projects. Working closely with homeowners and insurance providers gave her valuable experience in customer service, communication, and project management.",
      "Outside of work, Jessica enjoys spending time outdoors, whether camping, hiking with her dogs, or simply enjoying nature. She also enjoys experimenting with new recipes and relaxing with a good book.",
    ],
    accent: "from-[#0a1018] to-[#102030]",
  },
];

const PAGE_HEADLINE = ["Specialists in the", "business of law."];

// ── Component ──────────────────────────────────────────────────────────────

export function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        // ── Page header — word stagger + fade, same cadence as Home hero ─
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(
            ".about-word",
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            ".about-fade",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power2.out" },
            "-=0.25"
          );

        // Page header background parallax
        gsap.to(".about-hero-bg", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-about-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // ── Scroll-scrub section reveals — identical to Home ─────────────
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

        // ── Value cards — lift + stagger, play-once ───────────────────────
        gsap.fromTo(
          ".js-value-card",
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.13,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-values-grid",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        // ── Stats count-up — same pattern as Home ─────────────────────────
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

        // ── Team cards — stagger from below ──────────────────────────────
        gsap.fromTo(
          ".js-team-card",
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.11,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-team-grid",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        ScrollTrigger.refresh();
      });

      // ── Reduced-motion: snap everything to final state ────────────────
      mm.add("(prefers-reduced-motion: reduce), (max-width: 1023px)", () => {
        gsap.set(
          ".about-word, .about-fade, .js-reveal, .js-value-card, .js-team-card",
          { opacity: 1, y: 0, x: 0 }
        );
        STATS.forEach((stat, i) => {
          const el = rootRef.current?.querySelectorAll(".js-stat-value")[i] as HTMLElement | null;
          if (el) el.textContent = stat.placeholder ? "[NUMBER]" : stat.end + stat.suffix;
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>

      {/* ═══════════════════════════════════════════════════════════════
          1. PAGE HEADER
          Same dark architectural grid as Home hero, condensed to ~55vh.
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="js-about-hero relative flex items-center overflow-hidden"
        style={{ minHeight: "68vh" }}
      >
        {/* Parallax background */}
        <div
          className="about-hero-bg absolute inset-0 will-change-transform"
          style={{
            backgroundImage: [
              "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
              "linear-gradient(155deg, #090914 0%, #12122e 50%, #0b1828 100%)",
            ].join(", "),
            backgroundSize: "72px 72px, 72px 72px, 100% 100%",
            top: "-15%",
            bottom: "-15%",
          }}
        />

        {/* Brand-blue radial accent — bottom-left this time for variety */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 15% 90%, rgba(16,12,158,0.18) 0%, transparent 65%)",
          }}
        />

        <Container className="relative z-10 pt-36 pb-16 lg:pt-40 lg:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-16">
            {/* Left — headline + copy */}
            <div className="flex-1 min-w-0">
              {/* Eyebrow */}
              <p className="about-fade font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-8">
                About Archer Advisory
              </p>

              {/* Headline — word-split for stagger */}
              <h1
                className="text-white"
                style={{
                  fontSize: "clamp(2rem, 6vw, 4.75rem)",
                  lineHeight: 1.06,
                  letterSpacing: "-0.02em",
                }}
              >
                {PAGE_HEADLINE.map((line, li) => (
                  <span key={li} className="block">
                    {line.split(" ").map((word, wi, arr) => (
                      <span
                        key={wi}
                        className="about-word inline-block"
                        style={{ marginRight: wi < arr.length - 1 ? "0.3em" : 0 }}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              {/* Intro line */}
              <p className="about-fade mt-8 max-w-xl text-lg text-white/58 leading-relaxed">
                We are not a general accounting firm that happens to serve law firms. We are accountants
                and compliance advisors who have spent our entire careers inside the legal industry.
              </p>
            </div>

            {/* Right — interactive globe */}
            <div className="about-fade shrink-0 w-full lg:w-[420px] xl:w-[460px] hidden lg:block">
              <GlobePulse
                markers={[{ id: "ontario", location: [43.65, -79.38], delay: 0 }]}
                speed={0.003}
                className="opacity-90"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. FIRM STORY
          White, two-column editorial layout.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-white">
        <Container>
          {/* Two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 lg:gap-24">

            {/* Left — heading */}
            <div className="js-reveal">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-7">
                Our Story
              </p>
              <h2 className="text-ink" style={{ lineHeight: 1.06 }}>
                Founded to serve one client: the law firm.
              </h2>
            </div>

            {/* Right — body copy */}
            <div className="js-reveal space-y-6">
              <p className="text-base text-ink/70 leading-relaxed">
                Founded in 2023 by an experienced team of legal accountants, Archer Advisory offers
                specialized services to law firms across Canada to fill a growing gap in the
                legal accounting space. Far too often, law firms encounter accounting or bookkeeping
                firms that simply don't understand the intricacies of trust accounting and Law Society
                compliance or don't have the capacity to support such compliance. This often results
                in a law firm being non-compliant and falling into bad graces with their Law Society.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. CORE VALUES
          Sand surface — three numbered cards with staggered entrance.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-brand-sand">
        <Container>
          <div className="js-reveal text-center mb-16">
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-6">
              Core Values
            </p>
            <h2 className="text-ink" style={{ lineHeight: 1.06 }}>
              What we stand for.
            </h2>
            <p className="mt-6 text-base text-ink/58 max-w-xl mx-auto leading-relaxed">
              Three principles govern every engagement, every client conversation, and every
              decision we make at Archer.
            </p>
          </div>

          <div className="js-values-grid grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALUES.map((v) => (
              <div
                key={v.name}
                className="js-value-card bg-white rounded-xl p-9 flex flex-col"
                style={{ boxShadow: "0 2px 20px rgba(26,26,26,0.055)" }}
              >
                {/* Number + decorative rule */}
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-heading font-bold text-3xl text-ink/10 leading-none">
                    {v.n}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex-1 h-px bg-ink/10"
                  />
                </div>

                <h3
                  className="font-heading font-bold text-ink mb-4"
                  style={{ fontSize: "1.4rem", lineHeight: 1.1 }}
                >
                  {v.name}
                </h3>
                <p className="text-base text-ink/60 leading-relaxed flex-1">{v.body}</p>

                {/* Orange accent at the bottom */}
                <div className="mt-8 w-8 h-0.5 bg-brand-orange" aria-hidden="true" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. STATS BAND
          Identical markup + animation to Home — dark ink, count-up.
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
                  {placeholder ? "[NUMBER]" : `0${suffix}`}
                </p>
                <p className="mt-3 text-base text-white/45 font-body leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. TEAM
          White section, 3-up grid of team member cards.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 bg-white">
        <Container>
          <div className="js-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange mb-5">
                Our Team
              </p>
              <h2 className="text-ink max-w-xs" style={{ lineHeight: 1.06 }}>
                The people behind Archer.
              </h2>
            </div>
            <p className="text-base text-ink/45 max-w-xs leading-relaxed">
              A small, senior team by design. At Archer, client relationships are managed by
              the advisors who signed the engagement, not delegated to juniors.
            </p>
          </div>

          <div className="js-team-grid grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
            {TEAM.map((member) => (
              <div key={member.name} className="js-team-card group">
                {/* Photo placeholder */}
                <div
                  className={`relative aspect-[3/4] rounded-xl overflow-hidden mb-5 bg-gradient-to-br ${member.accent}`}
                >
                  {/* Subtle architectural grid overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      backgroundImage: [
                        "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)",
                        "linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
                      ].join(", "),
                      backgroundSize: "40px 40px",
                    }}
                  />

                  {/* Initials watermark */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-5 right-5 font-heading font-bold text-white/10 select-none"
                    style={{ fontSize: "clamp(2.5rem, 10.4vw, 5rem)", lineHeight: 1 }}
                  >
                    {member.initials}
                  </span>

                  {/* Bottom gradient for name overlap */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)",
                    }}
                  />
                </div>

                {/* Name + role */}
                <p className="font-heading font-semibold text-base text-ink leading-tight mb-1">
                  {member.name}
                </p>
                <p className="font-heading text-xs font-semibold uppercase tracking-wider text-brand-orange mb-3">
                  {member.role}
                </p>
                <a
                  href={`mailto:${member.email}`}
                  className="js-tap-link block text-sm text-ink/55 hover:text-brand-orange transition-colors duration-150 mb-3"
                >
                  {member.email}
                </a>
                <div className="text-base text-ink/55 leading-relaxed space-y-3">
                  {member.bio.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>


    </div>
  );
}
