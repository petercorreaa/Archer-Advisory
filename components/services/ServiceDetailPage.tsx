"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { gsap } from "@/lib/gsap";
import type { Service } from "@/lib/services";

type Props = {
  service: Service;
  otherServices: Service[];
};

export function ServiceDetailPage({ service, otherServices }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        gsap
          .timeline({ delay: 0.1 })
          .fromTo(
            ".svcd-word",
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.04, duration: 0.65, ease: "power2.out" }
          )
          .fromTo(
            ".svcd-fade",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power2.out" },
            "-=0.3"
          );

        gsap.fromTo(
          ".svcd-outcome",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-svcd-outcomes",
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          ".svcd-other-card",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.09,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-svcd-other",
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce), (max-width: 1023px)", () => {
        gsap.set(".svcd-word, .svcd-fade, .svcd-outcome, .svcd-other-card", {
          opacity: 1,
          y: 0,
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative flex items-center overflow-hidden"
        style={{ minHeight: "52vh" }}
      >
        <div
          className="absolute inset-0"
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
          style={{
            background:
              "radial-gradient(ellipse 60% 65% at 85% 15%, rgba(16,12,158,0.2) 0%, transparent 65%)",
          }}
        />

        <Container className="relative z-10 pt-36 pb-16 lg:pt-40 lg:pb-20">
          <Link
            href="/services"
            className="svcd-fade js-tap-link inline-flex items-center gap-2 text-base text-white/45
                       hover:text-white/75 transition-colors duration-200 mb-8 group"
          >
            <span aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-200">←</span>
            All services
          </Link>

          <p className="svcd-fade font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-orange mb-6">
            Service {service.n}
          </p>

          <h1
            className="text-white max-w-3xl"
            style={{ fontSize: "clamp(1.9rem, 5vw, 3.75rem)", lineHeight: 1.08, letterSpacing: "-0.02em" }}
          >
            {service.title.split(" ").map((word, wi, arr) => (
              <span
                key={wi}
                className="svcd-word inline-block"
                style={{ marginRight: wi < arr.length - 1 ? "0.28em" : 0 }}
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="svcd-fade mt-7 max-w-2xl text-lg text-white/60 leading-relaxed">
            {service.description}
          </p>

          <div className="svcd-fade mt-10">
            <Button href="/contact" size="lg">
              Discuss this service
            </Button>
          </div>
        </Container>
      </section>

      {/* ── Detail body ──────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Outcomes */}
            <div className="js-svcd-outcomes">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40 mb-6">
                What you get
              </p>
              <ul className="space-y-4">
                {service.outcomes.map((out) => (
                  <li key={out} className="svcd-outcome flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-4 h-4 rounded-full border border-brand-orange/40 flex items-center justify-center shrink-0"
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

            {/* Image */}
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ height: "clamp(320px, 40vw, 480px)" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${service.imgUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute bottom-6 left-6">
                <span
                  aria-hidden="true"
                  className="font-heading font-bold text-white/20 select-none"
                  style={{ fontSize: "clamp(2.25rem, 8.33vw, 4rem)", lineHeight: 1 }}
                >
                  {service.n}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Other services ───────────────────────────────────────────── */}
      {otherServices.length > 0 && (
        <section className="js-svcd-other bg-brand-sand py-16 lg:py-24">
          <Container>
            <div className="flex items-center gap-4 mb-10">
              <span aria-hidden="true" className="w-6 h-px bg-brand-orange" />
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">
                Other services
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="svcd-other-card group block bg-white border border-ink/[0.08] rounded-xl p-7
                             shadow-[0_4px_24px_rgba(26,26,26,0.06)]
                             hover:border-brand-orange/25 hover:shadow-[0_6px_28px_rgba(207,67,43,0.08)]
                             transition-all duration-300 ease-brand"
                >
                  <span className="font-heading text-xs font-semibold text-ink/25 mb-4 block">{svc.n}</span>
                  <h3 className="font-heading font-semibold text-ink mb-2 leading-snug" style={{ fontSize: "1.05rem" }}>
                    {svc.title}
                  </h3>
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
      )}
    </div>
  );
}
