const base = "http://127.0.0.1:3460";

async function get(path) {
  const response = await fetch(base + path);
  const text = await response.text();
  return { status: response.status, type: response.headers.get("content-type"), text };
}

const sitemap = await get("/sitemap.xml");
const robots = await get("/robots.txt");
const home = await get("/");
const cookies = await get("/cookies");

console.log("SITEMAP", sitemap.status, sitemap.type);
console.log(sitemap.text);
console.log("ROBOTS", robots.status);
console.log(robots.text);
console.log("COOKIES", cookies.status, cookies.text.includes("Política de cookies"));

const checks = [
  "RAVIK TRADE | Plataforma de Negociação Digital",
  'rel="canonical"',
  "https://raviktrade.com/",
  "og:title",
  "Tecnologia e Precisão",
  "og:image",
  "og-image.jpg",
  "twitter:card",
  "summary_large_image",
  "application/ld+json",
  "BreadcrumbList",
  "Organization",
  "index, follow",
];

for (const item of checks) {
  console.log(home.text.includes(item) ? "HAS" : "MISSING", item);
}

console.log("cookie json on home", home.text.includes("BreadcrumbList"));
console.log("cookies breadcrumb", cookies.text.includes("BreadcrumbList"));
