// Build step: make resized WebP copies of every site photo, so pages never call Vercel's
// image service (the Hobby plan allows only 5,000 transformations a month).
//
// Output: public/_img/<width>/<path>.webp for each width in WIDTHS.
//   - local photos:  /images/site/kl.webp            -> /_img/640/images/site/kl.webp
//   - Supabase:      .../object/public/site-media/x.webp -> /_img/640/sb/site-media/x.webp
// lib/image-loader.ts turns <Image> requests into these URLs.
// A photo is never enlarged: if it is smaller than a width, that file keeps its own size.
// Supabase photos are listed in lib/remote-images.json, so the loader only rewrites the ones that exist;
// anything else (for example a photo uploaded in the admin after this build) is shown from Supabase as is.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUB = path.join(ROOT, "public");
const OUT = path.join(PUB, "_img");
const WIDTHS = [128, 320, 640, 1080, 1920]; // keep in sync with lib/image-loader.ts
const QUALITY = 74;
// Cards and mobile galleries are viewed much smaller than full HD. Keep the originals
// and existing URLs; make small product variants lighter without adding any new sizes.
const productQuality = (key, width) => width <= 640 && /(^|\/)products\//.test(key) ? 68 : QUALITY;
const SB_MARK = "/storage/v1/object/public/";
const SKIP_DIRS = new Set(["_img", "video", "fonts", "brand"]);
const EXT = /\.(webp|jpe?g|png|avif)$/i;

async function walk(dir, out = []) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) await walk(path.join(dir, e.name), out); }
    else if (EXT.test(e.name)) out.push(path.join(dir, e.name));
  }
  return out;
}

async function exists(p) { try { await fs.access(p); return true; } catch { return false; } }

async function variants(input, key) {
  // key: path below /_img/<w>/ without extension, e.g. "images/site/kl"
  const img = sharp(input, { failOn: "none" });
  const meta = await img.metadata();
  for (const w of WIDTHS) {
    const file = path.join(OUT, String(w), key + ".webp");
    if (await exists(file)) continue; // already made (Vercel keeps nothing between builds, local runs reuse)
    await fs.mkdir(path.dirname(file), { recursive: true });
    await sharp(input, { failOn: "none" })
      .rotate()
      .resize({ width: Math.min(w, meta.width || w), withoutEnlargement: true })
      .webp({ quality: productQuality(key, w), effort: 4 })
      .toFile(file);
  }
}

async function remoteUrls() {
  const found = new Set();
  for (const f of await fs.readdir(path.join(ROOT, "data"))) {
    if (!/\.(ts|json)$/.test(f)) continue;
    const t = await fs.readFile(path.join(ROOT, "data", f), "utf8");
    for (const m of t.matchAll(/https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/[^"'\s)\\?]+\.(?:webp|jpe?g|png|avif)/gi)) found.add(m[0]);
  }
  return [...found];
}

async function main() {
  const t0 = Date.now();
  let local = 0, remote = 0, failed = 0;

  for (const file of await walk(PUB)) {
    const key = path.relative(PUB, file).split(path.sep).join("/").replace(EXT, "");
    try { await variants(file, key); local++; } catch (e) { failed++; console.warn("[images] skipped", key, e.message); }
  }

  const done = [];
  const urls = await remoteUrls();
  const queue = [...urls];
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      const key = "sb/" + decodeURIComponent(url.split(SB_MARK)[1]).replace(EXT, "");
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
        if (!r.ok) throw new Error("HTTP " + r.status);
        await variants(Buffer.from(await r.arrayBuffer()), key);
        done.push(decodeURIComponent(url.split(SB_MARK)[1]));
        remote++;
      } catch (e) { failed++; console.warn("[images] remote skipped", url, e.message); }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));

  await fs.writeFile(path.join(ROOT, "lib/remote-images.json"), JSON.stringify(done.sort()) + "\n");
  console.log(`[images] ${local} local + ${remote} remote photos, ${WIDTHS.length} sizes each, ${failed} skipped, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

main().catch((e) => { console.error("[images] failed:", e); process.exit(1); });
