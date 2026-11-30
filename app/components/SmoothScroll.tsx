"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Route change: start the new page at its top, or at its #hash target.
  // The hash jump waits for the page's GSAP pins to settle, otherwise their
  // spacers shift the target after we've scrolled.
  useEffect(() => {
    const lenis = lenisRef.current;
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });

    const hash = window.location.hash;
    if (!hash) return;
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -72, force: true, duration: 1.4 });
      else target.scrollIntoView();
    }, 450);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -72 },
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
