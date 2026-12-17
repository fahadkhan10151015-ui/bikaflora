"use client";
import Link from "next/link";
import FillImage from "@/components/ui/FillImage";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import Petals from "./Petals";
import { siteImages } from "@/lib/images";
import HeroStage, { type StageSlide } from "./HeroStage";
import { Rose, Daisy, Sunflower, GoldBall, Sprig, Orchid, Leaf } from "./Flowers";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";
import { site } from "@/lib/site";

type Slide = StageSlide & { slug: string; bg: string; eyebrow: string; title: [string, string]; text: string };

/** Each slide shows one of our bouquets, with the same flowers it is made of floating around it. */
const slides: Slide[] = [
  {
    slug: "red-soap-rose-heart-large",
    bg: siteImages.klNight,
    image: "/images/hero/red-soap-rose-heart-large.webp",
    alt: "Red Soap Rose Heart Large bouquet",
    eyebrow: "Best seller in KL",
    title: ["Soap rose heart,", "made to last"],
    text: "Twenty-five red soap roses shaped into one big heart. It looks real, smells lovely and stays bright for months. Order today for same-day delivery in KL.",
    orbiters: [<Rose key="1" tint="red" />, <Sprig key="2" color="#b98a96" />, <Rose key="3" tint="red" />, <Leaf key="4" />, <Rose key="5" tint="blush" />],
  },
  {
    slug: "ferrero-rocher-pink-roses",
    bg: siteImages.klTowers,
    image: "/images/hero/ferrero-rocher-pink-roses.webp",
    alt: "Ferrero Rocher Pink Roses soap bouquet",
    eyebrow: "Chocolate bouquets",
    title: ["Ferrero bouquet,", "sweet & pretty"],
    text: "Ten pink soap roses with seven Ferrero Rocher chocolates. A gift that tastes as good as it looks, delivered across KL and Selangor.",
    orbiters: [<Rose key="1" tint="pink" />, <GoldBall key="2" />, <Sprig key="3" color="#b0227a" />, <Rose key="4" tint="blush" />, <GoldBall key="5" />],
  },
  {
    slug: "graduation-signature",
    bg: siteImages.klCity,
    image: "/images/hero/graduation-signature.webp",
    alt: "The Graduation Signature soap bouquet with sunflowers and teddy",
    eyebrow: "Convocation season",
    title: ["Graduation bouquets", "for convo day"],
    text: "Sunflowers, roses and a little graduate teddy. Pre-order a graduation bouquet in their university colours, delivered on the big day.",
    orbiters: [<Sunflower key="1" />, <Daisy key="2" />, <Rose key="3" tint="blue" />, <Sunflower key="4" />, <Rose key="5" tint="ivory" />],
  },
  {
    slug: "blue-noir-for-him",
    bg: siteImages.cover,
    image: "/images/hero/blue-noir-for-him.webp",
    alt: "Blue Noir For Him soap rose bouquet",
    eyebrow: "Flowers for him",
    title: ["Bold, elegant,", "made for him"],
    text: "Twenty-five blue and black soap roses in sleek black wrap. A bouquet for him that he will actually keep on his desk.",
    orbiters: [<Rose key="1" tint="blue" />, <Rose key="2" tint="black" />, <Orchid key="3" />, <Rose key="4" tint="blue" />, <Rose key="5" tint="black" />],
  },
];

// Hero text and photos edited in the admin panel (Pages → Homepage hero).
type HeroEdit = { eyebrow?: string; title1?: string; title2?: string; text?: string; image?: string; alt?: string };
const heroEdits = siteConfig.hero as { slides?: HeroEdit[]; video?: HeroEdit } | undefined;
heroEdits?.slides?.forEach((e, i) => {
  const sl = slides[i];
  if (!sl || !e) return;
  if (e.eyebrow) sl.eyebrow = e.eyebrow;
  if (e.title1) sl.title = [e.title1, e.title2 ?? ""];
  if (e.text) sl.text = e.text;
  if (e.image) sl.image = e.image;
  if (e.alt) sl.alt = e.alt;
});

const DURATION = 4000;
const OPENING_DURATION = 12000;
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

export const heroDefaults = { video: { ...opening }, slides: slides.map((s) => ({ eyebrow: s.eyebrow, title1: s.title[0], title2: s.title[1], text: s.text, image: s.image, alt: s.alt })) };

export default function HeroSlider({ freshFlowersAvailable = false }: { freshFlowersAvailable?: boolean }) {
  const [active, setActive] = useState(0);
  const total = slides.length + 1;
  const isOpening = active === 0;
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibility = () => setPaused(document.hidden || reduced.matches);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", visibility);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % total), isOpening ? OPENING_DURATION : DURATION);
    return () => clearTimeout(t);
  }, [active, paused, isOpening, total]);

  const go = (d: number) => setActive((a) => (a + d + total) % total);
  const touch = {
    onTouchStart: (e: TouchEvent) => { touchX.current = e.touches[0].clientX; },
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };
  const labels = ["Elegant Blooms", ...slides.map((sl) => sl.alt)];

  if (isOpening) return (
    <section className="relative isolate overflow-hidden bg-[#aa8a77] text-white min-h-[520px] max-md:aspect-[3/4] md:min-h-[560px] lg:min-h-[620px] flex items-end md:items-center" aria-roledescription="carousel" aria-label="Featured bouquets" {...touch}>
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
          <div role="tablist" aria-label="Featured bouquets" className="mt-5 flex gap-1 justify-center md:justify-start">
            {labels.map((label, i) => <button key={label} role="tab" aria-selected={i === active} aria-label={`Show ${label}`} onClick={() => setActive(i)} className="w-6 h-6 grid place-items-center"><span className={`w-2.5 h-2.5 rounded-full ${i === active ? "bg-[#9e1235] ring-1 ring-white/70" : "bg-white/75"}`} /></button>)}
          </div>
        </div>
      </div>
      <button onClick={() => go(-1)} aria-label="Previous slide" className="hidden md:grid absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/40 bg-black/10 place-items-center"><ChevronLeft className="w-5 h-5" /></button>
      <button onClick={() => go(1)} aria-label="Next slide" className="hidden md:grid absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/40 bg-black/10 place-items-center"><ChevronRight className="w-5 h-5" /></button>
    </section>
  );

  const s = slides[active - 1];
  return (
    <section className="relative overflow-hidden bg-deep text-white" aria-roledescription="carousel" aria-label="Featured bouquets" {...touch}>
      {slides.map((sl, i) => (
        <div key={sl.bg} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i + 1 === active ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          <FillImage src={sl.bg} alt="" w={1080} h={720} quality={70} className={`object-cover object-center opacity-80 ${i + 1 === active ? "hero-bg-zoom" : ""}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/65 to-deep/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-deep/30" />
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-petal/10 blur-3xl" />
      <Petals />
      <button onClick={() => go(-1)} aria-label="Previous slide" className="hidden md:grid absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/25 place-items-center hover:bg-white/20 transition"><ChevronLeft className="w-6 h-6" /></button>
      <button onClick={() => go(1)} aria-label="Next slide" className="hidden md:grid absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/25 place-items-center hover:bg-white/20 transition"><ChevronRight className="w-6 h-6" /></button>
      <div className="relative container-x pt-8 pb-14 lg:py-16 grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
        <div className="max-w-2xl order-2 lg:order-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-deep/45 border border-white/25 rounded-full px-4 py-1.5 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-gold" /> Same-day flower delivery in KL &amp; Selangor
          </div>
          <div key={active} className="hero-text-in" aria-live="polite">
            <p className="mt-6 text-sm uppercase tracking-[0.25em] text-gold font-semibold">{s.eyebrow}</p>
            <h1 className="mt-3 font-serif text-[2.6rem] sm:text-6xl xl:text-7xl font-semibold leading-[1.05]">{s.title[0]} <span className="block italic text-petal">{s.title[1]}</span></h1>
            <p className="mt-5 text-lg md:text-xl text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0">{s.text}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
            <Link href="/shop" className="btn bg-white text-brand hover:bg-blush !px-7 !py-4">Shop Bouquets <ArrowRight className="w-4 h-4" /></Link>
            <WhatsAppButton label="Order on WhatsApp" className="btn btn-wa !px-7 !py-4 shadow-xl shadow-wa/30" />
          </div>
          <div className="mt-8 flex items-center gap-2 justify-center lg:justify-start">
            <button onClick={() => go(-1)} aria-label="Previous slide" className="md:hidden w-8 h-8 rounded-full bg-white/10 grid place-items-center mr-1"><ChevronLeft className="w-4 h-4" /></button>
            <div role="tablist" aria-label="Featured bouquets" className="flex items-center gap-2">
              {labels.map((label, i) => <button key={label} role="tab" aria-selected={i === active} aria-label={`Show ${label}`} onClick={() => setActive(i)}
                className={`relative h-1.5 rounded-full overflow-hidden transition-all ${i === active ? "w-14 bg-white/25" : "w-6 bg-white/25 hover:bg-white/40"}`}>
                {i === active && <span key={`${active}-${paused}`} className={`absolute inset-y-0 left-0 bg-gold ${paused ? "w-full" : "hero-progress"}`} style={{ animationDuration: `${DURATION}ms` }} />}
              </button>)}
            </div>
            <button onClick={() => go(1)} aria-label="Next slide" className="md:hidden w-8 h-8 rounded-full bg-white/10 grid place-items-center ml-1"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="order-1 lg:order-2"><HeroStage slides={slides} active={active - 1} /></div>
      </div>
    </section>
  );
}
