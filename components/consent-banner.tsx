"use client";

import { useEffect, useState } from "react";
import { applyConsent, readConsent, writeConsent, type ConsentChoice } from "@/lib/analytics";

export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | "pending" | null>(null);

  useEffect(() => {
    const show = () => setChoice("pending");
    setChoice(readConsent() ?? "pending");
    window.addEventListener("manage-cookies", show);
    return () => window.removeEventListener("manage-cookies", show);
  }, []);

  if (choice !== "pending") return null;

  const choose = (next: ConsentChoice) => {
    const revoke = readConsent() === "granted" && next === "denied";
    writeConsent(next);
    applyConsent(next);
    setChoice(next);
    if (revoke) {
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (!/^_ga(?:_|$)/.test(name)) continue;
        for (const domain of ["", "; Domain=" + location.hostname, "; Domain=raviktrade.com"]) {
          document.cookie = name + "=; Max-Age=0; Path=/" + domain;
        }
      }
      location.reload();
      return;
    }
    window.dispatchEvent(new Event("ravik-consent"));
  };

  return (
    <aside className="cookie-bar glass" aria-labelledby="cookie-title">
      <p id="cookie-title" className="font-display text-base text-ice">
        Cookies desta página
      </p>
      <p className="mt-2 text-sm leading-relaxed text-silver">
        Com sua permissão, usamos o Google Analytics para medir visitas e cliques.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button type="button" className="btn btn-ghost w-full sm:w-auto" onClick={() => choose("granted")}>
          Aceitar medição
        </button>
        <button type="button" className="btn btn-ghost w-full sm:w-auto" onClick={() => choose("denied")}>
          Recusar
        </button>
        <a href="/cookies" className="btn btn-ghost w-full sm:w-auto">
          Política de cookies
        </a>
      </div>
    </aside>
  );
}

export function CookieSettings() {
  return (
    <button className="link inline-flex min-h-11 cursor-pointer items-center text-left" type="button"
      onClick={() => window.dispatchEvent(new Event("manage-cookies"))}>
      Gerenciar cookies
    </button>
  );
}
