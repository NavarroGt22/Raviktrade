import { publicRoutes } from "./site";
export const CONSENT_KEY = "ravik-consent";

const TRACK_NAMES = new Set([
  "login",
  "register",
  "risks",
  "cookie_accept",
  "cookie_reject",
]);

const campaigns = new Set(
  (process.env.NEXT_PUBLIC_UTM_ALLOWLIST || "google,organic,newsletter,social")
    .split(",").map(value => value.trim()).filter(value => /^[a-z][a-z0-9_-]{0,63}$/i.test(value))
);
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type ConsentChoice = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let sessionChoice: ConsentChoice | null = null;

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return sessionChoice;
  }
}

export function writeConsent(choice: ConsentChoice) {
  sessionChoice = choice;
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* armazenamento indisponível: a escolha vale só nesta visita */
  }
}

export function measurementId() {
  return cleanId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, /^G-[A-Z0-9]+$/);
}

export function containerId() {
  return cleanId(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/);
}

function cleanId(value: string | undefined, pattern: RegExp) {
  const id = value?.trim() ?? "";
  return pattern.test(id) ? id : "";
}

export function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  return window.gtag;
}

export function applyConsent(choice: ConsentChoice) {
  const gtag = ensureGtag();
  const analytics = choice === "granted" ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: analytics,
    functionality_storage: "denied",
    personalization_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function safeLocation() {
  const url = new URL(window.location.href);
  if (!publicRoutes.some(route => route.path === (url.pathname.replace(/\/$/, "") || "/"))) url.pathname = "/404";
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = url.searchParams.get(key);
    if (!value || !campaigns.has(value)) continue;
    params.set(key, value.slice(0, 80));
  }
  const query = params.toString();
  return {
    page_referrer: "",
    page_path: `${url.pathname}${query ? `?${query}` : ""}`,
    page_location: `${url.origin}${url.pathname}${query ? `?${query}` : ""}`,
    page_title: document.title.slice(0, 120),
  };
}

export function trackPageView() {
  if (readConsent() !== "granted") return;
  const gtag = window.gtag;
  if (!gtag) return;
  gtag("event", "page_view", safeLocation());
}

export function trackClick(name: string) {
  if (!TRACK_NAMES.has(name) || readConsent() !== "granted") return;
  const gtag = window.gtag;
  if (!gtag) return;
  gtag("event", "select_content", {
    ...safeLocation(),
    content_type: "button",
    content_id: name,
  });
}

export function trackForm(formId: string) {
  if (readConsent() !== "granted") return;
  const gtag = window.gtag;
  if (!gtag) return;
  if (formId !== "contact" && formId !== "register") return;
  gtag("event", "form_submit", { ...safeLocation(), form_id: formId });
}
