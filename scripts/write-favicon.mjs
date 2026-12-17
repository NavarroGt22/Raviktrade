import sharp from "sharp";
import { readFileSync, statSync, writeFileSync } from "node:fs";

// The monogram uses a bold silhouette so it stays readable at 16 px.
const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#fff1bd"/>
      <stop offset=".52" stop-color="#efbd55"/>
      <stop offset="1" stop-color="#d59427"/>
    </linearGradient>
  </defs>
  <path fill="#d9e1eb" d="M3 14h1.5v3H6v7H4.5v3H3v-3H1.5v-7H3z"/>
  <path fill="url(#gold)" d="M8.5 8H10v3h1.5v8H10v3H8.5v-3H7v-8h1.5z"/>
  <path fill="url(#gold)" d="M15 2.5c8-.2 13.5 2.4 13.5 8.5 0 4-2.4 6.8-6.4 8.1l8.4 10.4h-6.9l-8-9.6c-3.2.6-6.5 1.8-10 3.7 3.7-4.7 8.2-7.3 13.5-8.3 2.8-.6 4-1.9 4-4.1 0-2.6-2.2-4-6.2-4.1v6.4l-4 1.5V2.6z"/>
</svg>`;

const animation = `<style>
  @media (prefers-reduced-motion: no-preference) {
    path { animation: shine 2s ease-in-out 2; }
  }
  @keyframes shine { 50% { opacity: .8; } }
</style>`;
const svg = artwork.replace("</svg>", animation + "</svg>");

for (const size of [16, 32, 48, 180, 192, 512]) {
  const png = await sharp(Buffer.from(artwork), { density: 1152 })
    .resize(size, size)
    .png().toBuffer();
  const filename = size === 48 ? "favicon" : size === 180 ? "apple-touch-icon" :
    size < 48 ? "favicon-" + size : "icon-" + size;
  writeFileSync("public/" + filename + ".png", png);
  if (size === 180) writeFileSync("app/apple-icon.png", png);
  if (size === 512) writeFileSync("app/icon.png", png);
}

const images = [
  { size: 48, path: "public/favicon.png" },
  { size: 16, path: "public/favicon-16.png" },
  { size: 32, path: "public/favicon-32.png" },
];

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);

let offset = 6 + 16 * images.length;
const entries = [];
const datas = [];

for (const img of images) {
  const data = readFileSync(img.path);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(img.size, 0);
  entry.writeUInt8(img.size, 1);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(data.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += data.length;
  entries.push(entry);
  datas.push(data);
}

writeFileSync("public/favicon.ico", Buffer.concat([header, ...entries, ...datas]));

writeFileSync("public/favicon.svg", svg);
writeFileSync("app/icon.svg", svg);

console.log("ico", statSync("public/favicon.ico").size, "svg", statSync("public/favicon.svg").size);
