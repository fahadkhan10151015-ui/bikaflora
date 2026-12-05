import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FillImage from "@/components/ui/FillImage";
import { ArrowDown, CalendarHeart, Gift, Sparkles } from "lucide-react";

/** Hero for the Christmas & New Year collection: deep festive green and wine, gold details, CSS-only sparkles (no extra images). */
export default function FestiveHero({ h1, intro, count, image, name, path }: { h1: string; intro: string; count: number; image: string; name: string; path: string }) {
  const dates = [
    { d: "24 Dec", t: "Christmas Eve" },
    { d: "25 Dec", t: "Christmas Day" },
    { d: "31 Dec", t: "New Year's Eve" },
  ];
  return (
    <div className="festive-hero relative overflow-hidden text-white">
      <div aria-hidden="true" className="festive-sparkles absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#c9a45c]/15 blur-3xl" />
      <div className="container-x relative pb-12 md:pb-16 grid md:grid-cols-[minmax(0,1fr)_360px] lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-14 items-center">
        <div>
          <div className="festive-crumbs"><Breadcrumbs items={[{ name: "Shop", path: "/shop" }, { name, path }]} /></div>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#e8cf98]"><Sparkles className="w-4 h-4" /> Festive collection · {count} bouquets</p>
          <h1 className="text-4xl md:text-6xl font-semibold leading-[1.05]">{h1}</h1>
          <div className="mt-5 text-lg md:text-xl text-white/85 max-w-3xl leading-relaxed festive-intro" dangerouslySetInnerHTML={{ __html: intro }} />
          <div className="mt-7 grid grid-cols-3 gap-2.5 max-w-md">
            {dates.map((x) => (
              <div key={x.d} className="rounded-2xl border border-[#e8cf98]/35 bg-white/[.06] px-3 py-3 text-center">
                <p className="font-serif text-xl md:text-2xl font-semibold text-[#e8cf98]">{x.d}</p>
                <p className="mt-0.5 text-[12px] md:text-[13px] text-white/80">{x.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/80"><CalendarHeart className="w-4 h-4 text-[#e8cf98]" /> Busiest days of the year: pre-order early on WhatsApp.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#bouquets" className="btn bg-[#c9a45c] text-[#14110a] hover:bg-[#d8b56c]">See festive bouquets <ArrowDown className="w-4 h-4" /></a>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white/90"><Gift className="w-4 h-4 text-[#e8cf98]" /> From RM65 · card included</span>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div className="festive-frame relative aspect-[4/5] rounded-[2rem] overflow-hidden -rotate-1">
            <FillImage src={image} alt="Christmas and New Year bouquets: Ferrero red roses, a red rose heart and a glowing gift box for delivery in KL and Selangor" w={420} h={525} sizes="420px" quality={75} loading="eager" className="object-cover" />
          </div>
          <span className="absolute -top-4 -right-3 rounded-2xl bg-[#7a1f2b] px-4 py-3 text-sm font-semibold shadow-xl ring-1 ring-[#e8cf98]/40">Selamat Hari Krismas ✦ 新年快乐</span>
        </div>
      </div>
    </div>
  );
}
