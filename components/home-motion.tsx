"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rootEl = root.current;
      if (!rootEl) return;

      rootEl.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      rootEl.querySelectorAll<HTMLElement>("[data-stagger-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger]");
        if (!items.length) return;
        gsap.from(items, {
          y: 16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });

      const parallax = rootEl.querySelectorAll<HTMLElement>("[data-parallax]");
      const hero = rootEl.querySelector<HTMLElement>("[data-hero]");
      if (parallax.length && hero) {
        gsap.to(parallax, {
          y: -48,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      const path = rootEl.querySelector<SVGPathElement>("[data-draw]");
      const method = rootEl.querySelector<HTMLElement>("[data-method]");
      if (path && method) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: method,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.8,
          },
        });
      }
    });
    return () => mm.revert();
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
