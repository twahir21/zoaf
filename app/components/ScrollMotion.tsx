"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EXPO = "expo.out";

/**
 * Owns every GSAP moment on the page. Markup opts in with data attributes:
 *  data-hero-title   – hero headline, revealed line by line
 *  data-intro        – hero supporting elements (hidden pre-hydration via CSS)
 *  data-parallax="n" – drifts n px against scroll
 *  data-statement    – words light up as the paragraph scrolls through
 *  data-heading      – section heading, lines rise from a mask on enter
 *  data-reveal       – rises in, batched with siblings
 *  data-programs     – pinned horizontal track on large screens
 *  data-timeline     – milestone rail drawn by scroll
 */
export default function ScrollMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);

        /* ── Hero intro ── */
        const intro = gsap.timeline({ defaults: { ease: EXPO } });
        const title = q("[data-hero-title]")[0];
        if (title) {
          gsap.set(title, { opacity: 1 });
          const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "pb-[0.08em]" });
          intro.from(split.lines, { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0.15);
        }
        intro
          .fromTo(
            q("[data-intro]"),
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 },
            0.55,
          )
          .from(q("[data-hero-photo]"), { scale: 1.18, filter: "blur(10px)", duration: 2.4 }, 0)
          .from(q("[data-hero-wave]"), { yPercent: 60, duration: 1.6, stagger: 0.12 }, 0.3);

        /* ── Parallax drift ── */
        q("[data-parallax]").forEach((el) => {
          const amount = parseFloat((el as HTMLElement).dataset.parallax || "60");
          gsap.to(el, {
            y: -amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        /* ── Hero photo sinks slower than the page ── */
        gsap.to(q("[data-hero-photo]"), {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
        });

        /* ── Photo bands open from a framed card to full bleed ── */
        q("[data-band]").forEach((el) => {
          const media = el.querySelector("[data-band-media]");
          gsap.fromTo(
            el,
            { clipPath: "inset(10% 6% 10% 6% round 2rem)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0rem)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 15%", scrub: true },
            },
          );
          if (media)
            gsap.fromTo(
              media,
              { yPercent: -8 },
              { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
        });

        /* ── Framed photos: image drifts inside its frame ── */
        q("[data-photo] img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* ── Section background photos drift ── */
        q("[data-bg-drift]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* ── Statement: words brighten with scroll ── */
        q("[data-statement]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
            },
          );
        });

        /* ── Section headings ── */
        q("[data-heading]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.2,
                stagger: 0.1,
                ease: EXPO,
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              }),
          });
        });

        /* ── Batched rise-ins ── */
        gsap.set(q("[data-reveal]"), { opacity: 0, y: 40 });
        ScrollTrigger.batch(q("[data-reveal]"), {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: EXPO, overwrite: true }),
        });

        /* ── Orbit diagram: ring turns with scroll, programs pop in around ZOAFO ── */
        q("[data-orbit]").forEach((el) => {
          gsap.to(el.querySelector("[data-orbit-ring]"), {
            rotate: 140,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
          gsap.from(el.querySelectorAll("[data-orbit-node]"), {
            opacity: 0,
            scale: 0.6,
            duration: 1,
            stagger: 0.12,
            ease: "back.out(2)",
            scrollTrigger: { trigger: el, start: "top 75%", once: true },
          });
        });

        /* ── Timeline rail ── */
        q("[data-timeline]").forEach((el) => {
          const rail = el.querySelector("[data-rail]");
          const dots = el.querySelectorAll("[data-dot]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.8 },
          });
          if (rail) tl.fromTo(rail, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
          dots.forEach((d, i) =>
            tl.fromTo(d, { scale: 0 }, { scale: 1, ease: "back.out(3)", duration: 0.15 }, i * 0.42),
          );
        });
      });

      /* ── Programs: pinned horizontal track, large screens only ── */
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current?.querySelector<HTMLElement>("[data-programs]");
        const track = section?.querySelector<HTMLElement>("[data-track]");
        const bar = section?.querySelector<HTMLElement>("[data-progress]");
        if (!section || !track) return;

        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true },
            },
          );
        }
        track.querySelectorAll<HTMLElement>("[data-panel-icon]").forEach((icon) => {
          gsap.from(icon, {
            rotate: -30,
            scale: 0.6,
            ease: EXPO,
            scrollTrigger: { trigger: icon, containerAnimation: tween, start: "left 85%", end: "left 50%", scrub: true },
          });
        });
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
