import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";

/** Homepage seasonal shortcuts (Dec): convocation season + Christmas & New Year. Text and CSS only, so it costs nothing in speed. */
export default function SeasonBanner() {
  return (
    <section aria-label="Seasonal collections" className="container-x mt-10 md:mt-14">
      <div className="grid md:grid-cols-2 gap-3 md:gap-5">
        <Link href="/category/graduation-bouquets" className="group relative overflow-hidden rounded-3xl p-6 md:p-8 bg-[linear-gradient(135deg,#1b2d5c_0%,#24407e_55%,#c08a1e_140%)] text-white shadow-lg shadow-[#1b2d5c]/20">
          <span aria-hidden="true" className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-[#f5c84c]/25 blur-2xl" />
          <p className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5d77a]"><GraduationCap className="w-4 h-4" /> Convocation season</p>
          <p className="relative mt-2 font-serif text-2xl md:text-3xl font-semibold leading-tight">Graduation bouquets with teddies</p>
          <p className="relative mt-2 text-white/85 text-[15px]">Sunflowers, roses and grad teddies from RM71. Pre-order for your convo date and campus.</p>
          <span className="relative mt-4 inline-flex items-center gap-2 font-semibold text-[#f5d77a]">Shop graduation <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" /></span>
        </Link>
        <Link href="/category/christmas-new-year-flowers" className="group relative overflow-hidden rounded-3xl p-6 md:p-8 festive-hero text-white shadow-lg shadow-[#12352a]/25">
          <span aria-hidden="true" className="festive-sparkles absolute inset-0" />
          <p className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8cf98]"><Sparkles className="w-4 h-4" /> Christmas &amp; New Year</p>
          <p className="relative mt-2 font-serif text-2xl md:text-3xl font-semibold leading-tight">Festive bouquets that last past New Year</p>
          <p className="relative mt-2 text-white/85 text-[15px]">Red rose hearts, Ferrero roses and glowing gift boxes from RM65. Pre-order for 24, 25 &amp; 31 Dec.</p>
          <span className="relative mt-4 inline-flex items-center gap-2 font-semibold text-[#e8cf98]">Shop the festive collection <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" /></span>
        </Link>
      </div>
    </section>
  );
}
