"use client";

import { useEffect, useState, type ComponentType } from "react";

export function HeroVisual() {
  const [Scene, setScene] = useState<ComponentType | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 1024px)");
    let alive = true;

    const sync = () => {
      if (motion.matches || !wide.matches) {
        setScene(null);
        return;
      }
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl2") || probe.getContext("webgl");
      if (!gl) return;
      import("./hero-scene").then((mod) => {
        if (alive) setScene(() => mod.default);
      });
    };

    sync();
    motion.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    return () => {
      alive = false;
      motion.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
    };
  }, []);

  if (Scene) return <Scene />;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="css-orb absolute right-[8%] top-[10%]" />
      <div className="css-ring absolute bottom-[8%] left-[6%]" />
    </div>
  );
}
