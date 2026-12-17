"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  useEffect(() => {
    let dead = false;
    let cleanup = () => {};

    import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      const lenis = new Lenis({
        lerp: 0.12,
        anchors: { offset: -120 },
        stopInertiaOnNavigate: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const ticker = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);

      const onLock = (event: Event) => {
        const locked = (event as CustomEvent<boolean>).detail;
        if (locked) lenis.stop();
        else lenis.start();
      };
      window.addEventListener("ravik-scroll-lock", onLock);

      const frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (window.location.hash) {
          try {
            const target = document.querySelector(window.location.hash);
            if (target) lenis.scrollTo(target, { offset: -120 });
          } catch {
            /* hash inválido não deve quebrar a página */
          }
        }
      });

      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("ravik-scroll-lock", onLock);
        gsap.ticker.remove(ticker);
        lenis.destroy();
      };
    });

    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  return null;
}
