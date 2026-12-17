"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  applyConsent,
  containerId,
  ensureGtag,
  measurementId,
  readConsent,
  safeLocation,
  trackClick,
  trackForm,
  trackPageView,
} from "@/lib/analytics";

let lastPage: string | null = null;
let tagsRequested = false;

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const name = target.closest("[data-track]")?.getAttribute("data-track");
      if (name) trackClick(name);
    };
    const onSubmit = (event: Event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      trackForm(form.getAttribute("data-form") || form.id || "form");
    };
    const onConsent = () => {
      if (readConsent() === "granted") startTags();
    };
    const syncConsent = (event: StorageEvent) => {
      if (event.key && event.key !== "ravik-consent") return;
      location.reload();
    };
    window.addEventListener("storage", syncConsent);
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("ravik-consent", onConsent);
    return () => {
      window.removeEventListener("storage", syncConsent);
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("ravik-consent", onConsent);
    };
  }, []);

  useEffect(() => {
    if (readConsent() !== "granted") return;
    if (lastPage === pathname) return;
    lastPage = pathname;
    const first = !tagsRequested;
    startTags();
    if (!first) trackPageView();
  }, [pathname]);

  return null;
}

function startTags() {
  if (tagsRequested) return;
  const gtm = containerId();
  const ga = measurementId();
  if (!gtm && !ga) return;
  tagsRequested = true;
  applyConsent("granted");
  ensureGtag()("set", safeLocation());
  if (gtm) injectGtm(gtm);
  else injectGa(ga);
}

function injectGa(id: string) {
  ensureGtag();
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  script.async = true;
  script.onload = () => {
    if (readConsent() !== "granted") return;
    window.gtag?.("js", new Date());
    window.gtag?.("config", id, {
      ...safeLocation(),
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
    });
    trackPageView();
  };
  document.head.appendChild(script);
}

function injectGtm(id: string) {
  ensureGtag();
  window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  script.async = true;
  script.onload = () => trackPageView();
  document.head.appendChild(script);
}
