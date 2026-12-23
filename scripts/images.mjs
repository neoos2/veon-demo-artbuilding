// Downloads the client's own images (Wix media from veon/research/images.json) and builds WebP srcsets in public/img.
// Usage: node scripts/images.mjs   (sources are cached in ../design/review/src-img)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const list = JSON.parse(readFileSync("../veon/research/images.json", "utf8"));
const items = Array.isArray(list) ? list : list.images;
const pick = {
  logo: 37, hero: 30, box: 43, window: 48, facade: 57,
  "p-lux": 0, "p-strichka": 18, "p-k110": 28, "p-k122": 8, "p-k112": 29,
  "b-51": 51, "b-41": 41, "b-55": 55, "b-58": 58, "b-59": 59,
  plan: 44, frame: 45,
};
const SRC = "../design/review/src-img";
const OUT = "public/img";
mkdirSync(SRC, { recursive: true });
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const manifest = {};
for (const [name, idx] of Object.entries(pick)) {
  const file = `${SRC}/${String(idx).padStart(2, "0")}.jpg`;
  if (!existsSync(file)) {
    const url = items[idx].url + "/v1/fit/w_1920,h_1920,q_85/x.jpg";
    execFileSync("curl", ["-s", "-f", "-o", file, url]);
    await sleep(2000);
  }
  if (name === "logo" && !existsSync(`${SRC}/logo-trim.png`)) {
    await sharp(file).trim({ threshold: 40 }).extend({ top: 16, bottom: 16, left: 20, right: 20, background: "#0e0e10" }).png().toFile(`${SRC}/logo-trim.png`);
  }
  const srcFile = name === "logo" ? `${SRC}/logo-trim.png` : file;
  const meta = await sharp(srcFile).metadata();
  const widths = (name === "logo" ? [meta.width] : [400, 800, 1200, 1600]).filter((w) => w <= meta.width);
  if (!widths.length || widths[widths.length - 1] < meta.width && widths.length < 4 && name !== "logo") widths.push(meta.width);
  for (const w of widths) {
    await sharp(srcFile).resize({ width: w }).webp({ quality: name === "logo" ? 90 : 72 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  manifest[name] = { w: meta.width, h: meta.height, widths: [...new Set(widths)] };
  console.log(name, meta.width, meta.height, widths.join(","));
}
writeFileSync("src/data/images.json", JSON.stringify(manifest, null, 2));
