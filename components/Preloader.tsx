"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

// Floor so the mark doesn't just flash on a fast connection; ceiling so a
// slow "load" event (or one that never fires) can't strand the overlay.
const MIN_DISPLAY_MS = 900;
const SAFETY_TIMEOUT_MS = 4000;

/**
 * Full-screen white preloader shown once on the initial page load — logo
 * fades in, then the whole overlay swipes up to reveal the site. Mounted
 * once in the root layout, so client-side navigation between pages never
 * re-triggers it (only a fresh document load does).
 */
export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setHidden(true);
      return;
    }

    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (!overlay || !logo) return;

    gsap.set(logo, { opacity: 0, y: 14 });
    gsap.to(logo, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", delay: 0.1 });

    const start = Date.now();
    let finished = false;

    function swipeUp() {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_DISPLAY_MS - (Date.now() - start));
      window.setTimeout(() => {
        gsap.to(overlay, {
          yPercent: -100,
          duration: 0.75,
          ease: "power3.inOut",
          onComplete: () => setHidden(true),
        });
      }, wait);
    }

    const safety = window.setTimeout(swipeUp, SAFETY_TIMEOUT_MS);

    if (document.readyState === "complete") {
      swipeUp();
    } else {
      window.addEventListener("load", swipeUp, { once: true });
    }

    return () => {
      window.removeEventListener("load", swipeUp);
      window.clearTimeout(safety);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white will-change-transform"
    >
      <span className="sr-only">Loading Archer Advisory…</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={logoRef}
        src="/loader-logo.png"
        alt=""
        style={{ opacity: 0 }}
        className="w-20 sm:w-24 h-auto"
      />
    </div>
  );
}
