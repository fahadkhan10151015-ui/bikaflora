"use client";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowRight, LayoutGrid } from "lucide-react";
import { prepare, search, type SearchItem } from "./fuzzy";
import { waLink } from "@/lib/whatsapp";

const POPULAR = ["Soap flower bouquet", "Graduation", "Fresh flowers", "Ferrero", "Below RM100", "Flowers for him"];

let cache: Promise<SearchItem[]> | null = null;
const load = () => (cache ??= fetch("/search-index.json").then((r) => r.json()).catch(() => { cache = null; return []; }));

/** Search button in the header. Opens a box that finds products and categories by name, even with spelling mistakes. */
export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<ReturnType<typeof prepare>>([]);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const sent = useRef("");

  const show = useCallback(() => { setOpen(true); load().then((d) => setItems(prepare(d))); }, []);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => input.current?.focus(), 30);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); window.removeEventListener("keydown", esc); document.body.style.overflow = prev; };
  }, [open]);

  const results = useMemo(() => search(items, q, 10), [items, q]);
  useEffect(() => setActive(0), [q]);
  // Tell Analytics what people search for (once they pause typing).
  useEffect(() => {
    const term = q.trim();
    if (term.length < 3) return;
    const t = setTimeout(() => {
      if (sent.current === term) return;
      sent.current = term;
      window.gtag?.("event", "search", { search_term: term, results: results.length });
    }, 1200);
    return () => clearTimeout(t);
  }, [q, results.length]);

  const go = (u: string) => { setOpen(false); setQ(""); window.location.assign(u); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active].u); }
  };

  return (
    <>
      <button type="button" onClick={show} onPointerEnter={() => load()} aria-label="Search bouquets and categories" title="Search"
        className="flex items-center justify-center gap-1.5 h-8 min-w-8 px-1.5 min-[400px]:h-9 min-[400px]:min-w-9 min-[400px]:px-2 xl:px-3.5 rounded-full bg-brand text-white shadow-sm ring-1 ring-gold/60 hover:bg-brand-dark transition">
        <Search className="w-[18px] h-[18px]" strokeWidth={2.5} />
        <span className="hidden xl:inline text-sm font-semibold">Search</span>
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-[60] bg-deep/50 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-0 sm:mt-20 w-full sm:max-w-xl bg-white sm:rounded-2xl shadow-2xl border border-line overflow-hidden max-h-[100dvh] sm:max-h-[75vh] flex flex-col">
            <div className="flex items-center gap-2 px-4 border-b border-line">
              <Search className="w-5 h-5 text-muted shrink-0" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} type="search" enterKeyHint="go"
                placeholder="Search bouquets, e.g. sunflower, ferrero, konvo" aria-label="Search bouquets and categories"
                className="flex-1 py-4 bg-transparent outline-none text-base text-ink placeholder:text-muted [&::-webkit-search-cancel-button]:hidden" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close search" className="p-2 rounded-full hover:bg-blush"><X className="w-5 h-5" /></button>
            </div>
            <div className="overflow-y-auto p-2">
              {!q.trim() && (
                <div className="p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR.map((p) => <button key={p} type="button" onClick={() => setQ(p)} className="px-3 py-1.5 rounded-full bg-cream hover:bg-blush text-sm">{p}</button>)}
                  </div>
                </div>
              )}
              {q.trim() && results.length === 0 && (
                <div className="p-4 text-sm text-muted">
                  <p>No match for &ldquo;{q}&rdquo;. Try another word, or <Link href="/shop" onClick={() => setOpen(false)} className="text-brand font-semibold underline">see all bouquets</Link>.</p>
                  <p className="mt-2">Looking for something special? <a href={waLink(`Hi BikaFlora, I'm looking for: ${q}`)} target="_blank" rel="noopener nofollow" className="text-wa font-semibold underline">Ask us on WhatsApp</a></p>
                </div>
              )}
              <ul>
                {results.map((r, i) => (
                  <li key={r.u}>
                    <a href={r.u} onClick={(e) => { e.preventDefault(); go(r.u); }} onPointerEnter={() => setActive(i)}
                      className={`flex items-center gap-3 p-2 rounded-xl ${i === active ? "bg-blush" : ""}`}>
                      {r.t === "p" && r.img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.img} alt="" width={48} height={48} loading="lazy" className="w-12 h-12 rounded-lg object-cover bg-cream shrink-0" />
                      ) : (
                        <span className="w-12 h-12 rounded-lg bg-cream grid place-items-center shrink-0"><LayoutGrid className="w-5 h-5 text-gold-deep" /></span>
                      )}
                      <span className="flex-1 min-w-0">
                        <span className="block font-medium text-ink truncate">{r.n}</span>
                        <span className="block text-xs text-muted truncate">{r.t === "c" ? "Category" : `${r.f ? "From " : ""}RM${r.pr}${r.z ? ` · ${r.z}` : ""}`}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
