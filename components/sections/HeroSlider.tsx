"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { site } from "@/lib/site";

type HeroEdit = { eyebrow?: string; title1?: string; title2?: string; text?: string; image?: string; alt?: string };
const heroEdits = siteConfig.hero as { video?: HeroEdit } | undefined;
// Keep the existing "video" admin data key for compatibility with saved hero settings.
const opening = {
  eyebrow: "",
  title: ["Elegant Blooms", "for Every Occasion"] as [string, string],
  text: "Beautiful flowers, thoughtfully arranged to make every moment unforgettable.",
  image: "/images/hero/elegant-blooms-mobile.webp",
  alt: "Woman holding a hand-arranged bouquet of pink roses against soft ivory drapery",
};
if (heroEdits?.video?.title1) opening.title = [heroEdits.video.title1, heroEdits.video.title2 ?? ""];
if (heroEdits?.video?.eyebrow) opening.eyebrow = heroEdits.video.eyebrow;
if (heroEdits?.video?.text) opening.text = heroEdits.video.text;
if (heroEdits?.video?.image) opening.image = heroEdits.video.image;
if (heroEdits?.video?.alt) opening.alt = heroEdits.video.alt;

export const heroDefaults = { video: { ...opening } };

export default function HeroSlider({ freshFlowersAvailable = false }: { freshFlowersAvailable?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#aa8a77] text-white min-h-[520px] max-md:aspect-[3/4] md:min-h-[560px] lg:min-h-[620px] flex items-end md:items-center" aria-label="Featured bouquets">
      <div className="absolute inset-0 md:left-[44%] -z-10">
        <Image src={opening.image} alt={opening.alt} fill sizes="(max-width: 767px) 100vw, 56vw" quality={80} loading="eager" fetchPriority="high" className="object-cover object-[center_18%] md:object-[center_28%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(54,32,24,.76)_0%,rgba(74,42,29,.42)_28%,transparent_62%)] md:bg-[linear-gradient(to_right,#6f4c3e_0%,#9a7561_40%,rgba(154,117,97,.3)_57%,transparent_75%)]" />
      <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-7 md:px-16 lg:px-24 pb-7 pt-40 md:py-16">
        <div className="text-center max-w-[570px] mx-auto md:mx-0 md:w-[49%] md:text-left [text-shadow:0_2px_8px_rgba(42,22,12,.35)]">
          {opening.eyebrow && <p className="text-xs uppercase tracking-[.18em] mb-3">{opening.eyebrow}</p>}
          <h1 className="font-serif italic !font-medium leading-[.98] text-[clamp(2.05rem,9.3vw,3.7rem)] md:text-[clamp(3rem,5.2vw,5.5rem)]">
            {opening.title[0]} <span className="block text-[.78em] leading-[1.08] mt-1">{opening.title[1]}</span>
          </h1>
          <div className="my-4 md:my-6 flex items-center justify-center md:justify-start gap-3" aria-hidden="true">
            <span className="h-px w-16 md:w-20 bg-white/75" /><span className="text-white text-lg leading-none">♥</span><span className="h-px w-16 md:w-20 bg-white/75" />
          </div>
          <p className="text-[clamp(1rem,4.1vw,1.3rem)] md:text-xl leading-snug font-serif !font-medium max-w-[430px] mx-auto md:mx-0">{opening.text}</p>
          <div className="mt-5 md:mt-8 flex flex-wrap gap-2 sm:gap-3 justify-center md:justify-start [text-shadow:none]">
            <Link href={freshFlowersAvailable ? "/category/fresh-flowers" : `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi BikaFlora! Are fresh flower bouquets available?")}`} className="flex flex-1 md:flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full max-[360px]:whitespace-normal max-[360px]:text-center border border-white/90 bg-[#9e1235] hover:bg-[#81102c] text-white font-medium px-2.5 sm:px-5 md:px-5 py-3 md:py-3.5 text-[clamp(.75rem,3.15vw,1rem)] transition">Shop Fresh Flowers <ArrowRight className="w-3.5 h-3.5 shrink-0" /></Link>
            <Link href="/category/premium-bouquets" className="flex flex-1 md:flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full max-[360px]:whitespace-normal max-[360px]:text-center border border-white/90 bg-white/10 hover:bg-white/25 text-white font-medium px-2.5 sm:px-5 md:px-5 py-3 md:py-3.5 text-[clamp(.75rem,3.15vw,1rem)] transition">Explore Soap Flowers <ArrowRight className="w-3.5 h-3.5 shrink-0" /></Link>
          </div>
        </div>
      </div>
    </section>
  );

}
