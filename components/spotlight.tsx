"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const el = ref.current;
      const section = el?.closest("section");
      if (!el || !section) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
      const onMove = (event: Event) => {
        const pointer = event as PointerEvent;
        const rect = section.getBoundingClientRect();
        el.style.opacity = "1";
        xTo(pointer.clientX - rect.left);
        yTo(pointer.clientY - rect.top);
      };
      section.addEventListener("pointermove", onMove);
      return () => section.removeEventListener("pointermove", onMove);
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="spot-wrap" aria-hidden="true">
      <div className="spot" />
    </div>
  );
}
