export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://raviktrade.com"
).replace(/\/$/, "");

export const SITE_NAME = "RAVIK TRADE";

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim();

export const UPDATED = "2026-12-17";

export const publicRoutes = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/riscos", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/termos", changeFrequency: "yearly" as const, priority: 0.4 },
  { path: "/privacidade", changeFrequency: "yearly" as const, priority: 0.4 },
  { path: "/cookies", changeFrequency: "yearly" as const, priority: 0.4 },
  { path: "/aviso-legal", changeFrequency: "yearly" as const, priority: 0.4 },
];

export function absoluteUrl(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  const suffix = publicRoutes.some(route => route.path === path) ? "/" : "";
  return `${SITE_URL}${path}${suffix}`;
}
