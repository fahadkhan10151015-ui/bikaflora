// Custom loader for next/image: serves the resized WebP files made at build time by
// scripts/build-images.mjs, instead of Vercel's image service (Hobby plan limit: 5,000/month).
import remote from "./remote-images.json";

const WIDTHS = [128, 320, 640, 1080, 1920]; // keep in sync with scripts/build-images.mjs
const SB_MARK = "/storage/v1/object/public/";
const RASTER = /\.(webp|jpe?g|png|avif)$/i;
const remoteSet = new Set<string>(remote as string[]);

function pick(width: number) {
  for (const w of WIDTHS) if (w >= width) return w;
  return WIDTHS[WIDTHS.length - 1];
}

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const w = pick(width);
  // "?v=2" on a photo URL means the file was replaced under the same name: pass it on so browsers fetch the new one.
  const v = src.match(/[?&]v=([\w.-]+)/)?.[1];
  const ver = v ? `?v=${v}` : "";
  if (src.startsWith("/") && !src.startsWith("//")) {
    const clean = src.split(/[?#]/)[0];
    if (!RASTER.test(clean) || clean.startsWith("/_img/")) return src;
    return `/_img/${w}${clean.replace(RASTER, "")}.webp${ver}`;
  }
  const i = src.indexOf(SB_MARK);
  if (i > -1) {
    const rel = decodeURIComponent(src.slice(i + SB_MARK.length).split(/[?#]/)[0]);
    if (remoteSet.has(rel)) return `/_img/${w}/sb/${rel.replace(RASTER, "")}.webp${ver}`;
  }
  return src; // not made at build time (e.g. a new admin upload): show the original file
}
