"use client";
import Link from "next/link";
import FillImage from "@/components/ui/FillImage";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

/** One gentle mobile pass through the real category list, with no duplicate slides or looping. */
export default function CategoryCirclesClient({ compact = false, categories }: { compact?: boolean; categories: { slug: string; name: string; image: string }[] }) {
  const track = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const finished = useRef(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const pause = () => { pausedUntil.current = Date.now() + 2500; };

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    pause();
    const item = el.querySelector("a")?.getBoundingClientRect().width || 84;
    el.scrollBy({ left: dir * (item + (window.innerWidth >= 768 ? 24 : 12)) * 2, behavior: "smooth" });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0, visible = false, touching = false, last = el.scrollLeft;
    const stop = () => { if (timer) window.clearInterval(timer); timer = 0; };
    const max = () => Math.max(0, el.scrollWidth - el.clientWidth);
    const update = () => {
      const end = el.scrollLeft >= max() - 2;
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(end);
      if (max() > 2 && end) { finished.current = true; stop(); }
    };
    const run = () => {
      stop();
      if (!visible || finished.current || !mobile.matches || reduced.matches || document.hidden || max() <= 2) return;
      last = el.scrollLeft;
      timer = window.setInterval(() => {
        if (touching || Date.now() < pausedUntil.current) { last = el.scrollLeft; return; }
        if (el.scrollLeft >= max() - 2) { finished.current = true; update(); stop(); return; }
        last = Math.min(max(), Math.max(last, el.scrollLeft) + 2);
        el.scrollLeft = last;
      }, 50);
    };
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - last) > 3) { pausedUntil.current = Date.now() + 2500; last = el.scrollLeft; }
      update();
    };
    const down = () => { touching = true; pausedUntil.current = Date.now() + 2500; };
    const up = () => { touching = false; pausedUntil.current = Date.now() + 2500; last = el.scrollLeft; };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up, { passive: true });
    el.addEventListener("touchcancel", up, { passive: true });
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }, { threshold: 0.25 });
    let delay = 0;
    const start = () => { delay = window.setTimeout(() => { update(); io.observe(el); }, 1600); };
    const resize = () => { update(); run(); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    mobile.addEventListener("change", resize);
    reduced.addEventListener("change", resize);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    update();
    return () => {
      stop(); clearTimeout(delay); io.disconnect();
      window.removeEventListener("load", start);
      mobile.removeEventListener("change", resize);
      reduced.removeEventListener("change", resize);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
      el.removeEventListener("touchcancel", up);
    };
  }, [categories.length]);

  return (
    <section className={`container-x ${compact ? "mt-6" : "mt-10 md:mt-14"}`} aria-labelledby="shop-by-category">
      <div className="flex items-end justify-between gap-3 mb-4 md:mb-6">
        <div>
          {!compact && <div className="eyebrow mb-1">Browse</div>}
          <h2 id="shop-by-category" className={compact ? "text-xl sm:text-2xl font-semibold" : "text-[22px] sm:text-3xl md:text-4xl font-semibold"}>Shop by category</h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/shop" prefetch={false} className="hidden sm:inline-flex text-xs md:text-sm font-semibold text-brand items-center gap-1 mr-1">Shop all <ArrowRight className="w-4 h-4" /></Link>
          <button onClick={() => step(-1)} disabled={atStart} className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-brand/25 grid place-items-center hover:bg-blush disabled:opacity-30 disabled:cursor-default" aria-label="Previous categories"><ChevronLeft className="w-4 h-4 md:w-5 md:h-5" /></button>
          <button onClick={() => step(1)} disabled={atEnd} className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-brand/25 grid place-items-center hover:bg-blush disabled:opacity-30 disabled:cursor-default" aria-label="More categories"><ChevronRight className="w-4 h-4 md:w-5 md:h-5" /></button>
        </div>
      </div>
      <div ref={track} data-category-track onPointerDown={pause} onWheel={pause}
        className="-mx-4 px-4 md:mx-0 md:px-0 flex gap-3 md:gap-6 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} prefetch={false} className="group shrink-0 w-[84px] sm:w-[104px] md:w-[124px] text-center">
            <span className="block p-[3px] rounded-full bg-gradient-to-br from-gold via-petal to-brand shadow-sm group-hover:scale-[1.03] transition-transform">
              <span className="relative block aspect-square rounded-full overflow-hidden border-2 border-cream bg-blush">
                <FillImage src={c.image} alt={c.name} w={124} h={124} sizes="(max-width: 639px) 84px, (max-width: 767px) 104px, 124px" quality={70} className="object-cover" />
              </span>
            </span>
            <span className="mt-2.5 block text-[12px] sm:text-sm font-medium leading-tight min-h-[3em] group-hover:text-brand">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
