import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import FillImage from "@/components/ui/FillImage";
import { getCategory } from "@/data/categories";
import { productsInCategory, isAddOn } from "@/data/products";

const people = [
  { slug: "flowers-for-her", label: "For Her", hint: "Isteri, girlfriend & mum" },
  { slug: "flowers-for-him", label: "For Him", hint: "Suami & boyfriend" },
  { slug: "graduation-bouquets", label: "Graduates", hint: "Hadiah konvo" },
  { slug: "birthday-flowers", label: "Birthday", hint: "Selamat hari jadi" },
  { slug: "anniversary-valentine-bouquets", label: "Your Partner", hint: "Anniversary & Valentine" },
];

const budgets = [
  { slug: "below-50", label: "Under RM50", hint: "Sweet little gifts" },
  { slug: "below-100", label: "Under RM100", hint: "Our most popular range" },
  { slug: "premium-bouquets", label: "Premium", hint: "Big, show-stopping bouquets" },
];

/** "Shop by person" photo cards and "Shop by budget" tiles, shown under the product rows on the home page. */
export default function ShopByPerson() {
  const used = new Set<string>();
  const cards = people.flatMap((p) => {
    const cat = getCategory(p.slug);
    if (!cat) return [];
    const items = productsInCategory(p.slug).filter((x) => !isAddOn(x));
    const pick = items.find((x) => !used.has(x.slug)) ?? items[0];
    if (pick) used.add(pick.slug);
    return [{ ...p, name: cat.name, image: pick?.images[0] ?? cat.image }];
  });
  const tiles = budgets.filter((b) => getCategory(b.slug));
  if (!cards.length) return null;
  return (
    <section className="mt-20 md:mt-24 bg-cream border-y border-line">
      <div className="container-x py-14 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="eyebrow mb-2">Shop by person</div>
          <h2 className="text-3xl md:text-4xl font-semibold">Who Are You Sending Flowers To?</h2>
          <p className="mt-3 text-muted">Pick the person, and we&apos;ll show you bouquets that suit them.</p>
        </div>
        <div className="mt-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {cards.map((c, i) => (
            <Link key={c.slug} href={`/category/${c.slug}`} prefetch={false}
              className={`group relative aspect-[4/5] rounded-2xl overflow-hidden bg-white ring-1 ring-line hover:ring-gold transition ${i === cards.length - 1 && cards.length % 2 === 1 ? "col-span-2 md:col-span-1 aspect-[8/5] md:aspect-[4/5]" : ""}`}>
              <FillImage src={c.image} alt={`${c.name} from BikaFlora`} w={300} sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 240px" loading="lazy" className="object-cover transition duration-500 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-white">
                <span className="block font-serif text-xl sm:text-2xl font-semibold leading-tight">{c.label}</span>
                <span className="block text-xs sm:text-sm text-white/80">{c.hint}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-gold">Shop now <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" /></span>
              </span>
            </Link>
          ))}
        </div>
        {tiles.length > 0 && (
          <div className="mt-10">
            <div className="text-center eyebrow mb-4">Shop by budget</div>
            <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
              {tiles.map((t) => (
                <Link key={t.slug} href={`/category/${t.slug}`} prefetch={false}
                  className="group flex items-center gap-3 rounded-2xl bg-white ring-1 ring-line hover:ring-gold px-4 py-3.5 transition">
                  <span className="w-11 h-11 rounded-full bg-brand text-gold grid place-items-center shrink-0"><Wallet className="w-5 h-5" /></span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-ink">{t.label}</span>
                    <span className="block text-sm text-muted truncate">{t.hint}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-brand transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
