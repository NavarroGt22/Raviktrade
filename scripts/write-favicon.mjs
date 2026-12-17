import sharp from "sharp";
import { readFileSync, statSync, writeFileSync } from "node:fs";

// Keep only the monogram above the wordmark at tab sizes.
const logo = await sharp("public/marca-ravik.png").trim().png().toBuffer();
const { width, height } = await sharp(logo).metadata();
const mark = await sharp(logo)
  .extract({ left: 0, top: 0, width, height: Math.floor(height * 0.75) })
  .png().toBuffer();

for (const size of [16, 32, 48, 192, 512]) {
  const png = await sharp(mark).trim()
    .resize(size, size, { fit: "contain", background: "transparent" })
    .png().toBuffer();
  const filename = size === 48 ? "favicon" : size < 48 ? "favicon-" + size : "icon-" + size;
  writeFileSync("public/" + filename + ".png", png);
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

const png = readFileSync("public/icon-192.png").toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>@media(prefers-reduced-motion:no-preference){image{animation:shine 2s ease-in-out 2}}@keyframes shine{50%{opacity:.7}}</style><image width="32" height="32" href="data:image/png;base64,${png}"/></svg>`;
writeFileSync("public/favicon.svg", svg);
writeFileSync("app/icon.svg", svg);

console.log("ico", statSync("public/favicon.ico").size, "svg", statSync("public/favicon.svg").size);
