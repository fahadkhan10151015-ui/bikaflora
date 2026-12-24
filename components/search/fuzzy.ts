/** Forgiving search: matches whole words, word starts, Chinese text and small spelling mistakes (e.g. "boquet", "sunflwer", "chocolat"). */
export type SearchItem = { t: "p" | "c"; u: string; n: string; z: string; img: string; pr: number; f: boolean; k: string };

// Malay and common words people type, mapped to the words used on the site.
const ALIAS: Record<string, string> = {
  bunga: "flower", sabun: "soap", mawar: "rose", ros: "rose", hadiah: "gift", konvo: "graduation", konvokesyen: "graduation",
  graduate: "graduation", grad: "graduation", bday: "birthday", hari: "birthday", jadi: "birthday", buket: "bouquet", jambangan: "bouquet",
  coklat: "chocolate", kotak: "box", murah: "below", cheap: "below", teddy: "bear", beruang: "bear", segar: "fresh", matahari: "sunflower",
  isteri: "her", wife: "her", girlfriend: "her", gf: "her", husband: "him", suami: "him", boyfriend: "him", bf: "him", mom: "mother", mum: "mother", ibu: "mother",
  valentine: "valentine", kekasih: "valentine", roses: "rose", flowers: "flower", bouquets: "bouquet", gifts: "gift", sunflowers: "sunflower",
};

// General words that alone say little: when other words are typed, these may be missing from a match.
const GENERIC = new Set(["flower", "bouquet", "gift", "for", "the", "and", "a", "of", "kl", "malaysia", "delivery"]);

export const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u3400-\u9fff]+/g, " ").trim();

function dist(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev[j - 2] + 1);
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** How well one typed word matches one word on the site (0 = no match). */
function wordScore(q: string, w: string) {
  if (w === q) return 3;
  if (w.startsWith(q) && q.length >= 2) return 2.4;
  if (q.length >= 4 && w.includes(q)) return 1.8;
  if (q.length < 4) return 0;
  const max = q.length >= 7 ? 2 : 1;
  if (dist(q, w, max) <= max) return 1.6;
  // typo inside a word the person is still typing: compare with the start of the word
  if (w.length > q.length && dist(q, w.slice(0, q.length), max) <= max) return 1.2;
  return 0;
}

type Prepared = SearchItem & { _n: string[]; _k: string[]; _raw: string };
export const prepare = (items: SearchItem[]): Prepared[] =>
  items.map((it) => ({ ...it, _n: norm(it.n).split(" "), _k: norm(it.k).split(" ").filter(Boolean), _raw: (it.n + " " + it.z + " " + it.k).toLowerCase() }));

export function search(list: Prepared[], query: string, limit = 8) {
  const raw = query.trim().toLowerCase();
  if (!raw) return [];
  const cjk = /[\u3400-\u9fff]/.test(raw);
  const words = norm(raw).split(" ").filter((w) => w.length > 0).map((w) => ALIAS[w] ?? w);
  const scored = [] as { it: Prepared; s: number }[];
  for (const it of list) {
    let s = 0;
    let hit = 0;
    if (cjk && it._raw.includes(raw)) { s += 5; hit = words.length; }
    else for (const q of words) {
      let best = 0;
      for (const w of it._n) best = Math.max(best, wordScore(q, w) * 1.5);
      if (best < 3) for (const w of it._k) best = Math.max(best, wordScore(q, w));
      if (best > 0) { hit++; s += best; }
    }
    if (!hit) continue;
    // every important typed word should match; with 3+ words allow one miss
    const need = Math.max(1, words.filter((w) => !GENERIC.has(w)).length);
    if (hit < need - (need >= 3 ? 1 : 0)) continue;
    if (it.t === "c") s += 0.5;
    if (norm(it.n).startsWith(norm(raw))) s += 2;
    scored.push({ it, s });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.it);
}
