import { siteReviews } from "@/lib/reviews-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Zap, CalendarClock, Camera, ShieldCheck, Truck } from "lucide-react";
import { products, getProduct, relatedProducts, isAddOn, addOns } from "@/data/products";
import { getCategory } from "@/data/categories";
import Gallery from "@/components/product/Gallery";
import { VariantProvider } from "@/components/product/VariantProvider";
import ProductDetails from "@/components/product/ProductDetails";
import BuilderPanel from "@/components/product/BuilderPanel";
import OrderPanel from "@/components/product/OrderPanel";
import HeartButton from "@/components/favourites/HeartButton";
import ProductReviews from "@/components/product/ProductReviews";
import MobileOrderBar from "@/components/product/MobileOrderBar";
import ProductCard from "@/components/product/ProductCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import Faq from "@/components/sections/Faq";
import SectionTitle from "@/components/sections/SectionTitle";
import { pageMeta } from "@/lib/seo";
import { productSeo } from "@/data/product-seo";
import { site, absoluteUrl, paymentMethods } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const seo = productSeo[p.slug];
  if (seo) return pageMeta({ title: seo.title, description: seo.description, path: `/product/${p.slug}`, image: p.images[0], absoluteTitle: true });
  return pageMeta({
    title: `${p.name} – RM${p.price} | Delivery KL & Selangor`,
    description: `${p.short} Order on WhatsApp with ${p.instant ? "same-day delivery or pre-order" : "pre-order delivery"} in Kuala Lumpur & Selangor. From RM${p.price}.`,
    path: `/product/${p.slug}`,
    image: p.images[0],
  });
}

const perks = [
  { icon: Zap, text: "Same-day delivery", instant: true },
  { icon: CalendarClock, text: "Pre-order for any date" },
  { icon: Camera, text: "Photo before delivery" },
  { icon: ShieldCheck, text: "Confirmed on WhatsApp" },
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = getCategory(p.categories[0]);
  const seo = productSeo[p.slug];
  const prices = [p.price];
  const reviews = siteReviews.filter((r) => r.product_slug === p.slug && r.rating >= 1 && r.rating <= 5 && r.name && r.comment);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    image: [...new Set([...p.images, ...(p.variants?.flatMap((v) => v.images) ?? [])])].map((i) => (i.startsWith("http") ? i : absoluteUrl(i))),
    description: seo?.short ?? p.description,
    ...(p.video && {
      subjectOf: { "@type": "VideoObject", name: `${p.name} video`, description: seo?.short ?? p.short, uploadDate: p.videoDate ?? "2026-12-19",
        thumbnailUrl: p.images[0].startsWith("http") ? p.images[0] : absoluteUrl(p.images[0]), contentUrl: absoluteUrl(p.video) },
    }),
    brand: { "@type": "Brand", name: site.name },
    ...(cat ? { category: cat.name } : {}),
    // Star rating + reviews, only when this bouquet has real customer reviews (never made up).
    ...(reviews.length > 0 && {
      aggregateRating: { "@type": "AggregateRating", ratingValue: (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1), reviewCount: reviews.length, bestRating: 5, worstRating: 1 },
      review: reviews.slice(0, 10).map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, datePublished: r.created_at.slice(0, 10), reviewBody: r.comment, reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 } })),
    }),
    offers: {
      "@type": "Offer",
      priceCurrency: "MYR",
      price: Math.min(...prices).toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: absoluteUrl(`/product/${p.slug}`),
      areaServed: ["Kuala Lumpur", "Selangor"],
      seller: { "@id": absoluteUrl("/#business") },
      validFrom: "2026-11-01",
      priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
      shippingDetails: {
        "@type": "OfferShippingDetails",
        // Delivery fee range across KL & Selangor (exact fee confirmed on WhatsApp, also shown on the page).
        shippingRate: { "@type": "MonetaryAmount", minValue: 10, maxValue: 30, currency: "MYR" },
        shippingDestination: [{ "@type": "DefinedRegion", addressCountry: "MY", addressRegion: "Kuala Lumpur" }, { "@type": "DefinedRegion", addressCountry: "MY", addressRegion: "Selangor" }],
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: p.instant ? 0 : 3, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "MY",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnLink: absoluteUrl("/refund-policy"),
      },
    },
  };

  const faqs = seo?.faqs ?? [
    { q: `Can ${p.name} be delivered today?`, a: !p.instant ? `This item is made to order, so please pre-order and tell us your date on WhatsApp.` : `Yes. Choose Instant Delivery and we deliver it the same day, any time. We deliver within Kuala Lumpur and Selangor.` },
    { q: "Can I order it for a future date?", a: "Yes. Choose Pre-order and tell us the date and time in your WhatsApp message. We prepare it for you and deliver on the day." },
    { q: "Will it look exactly like the photo?", a: "We follow the design closely. Flowers and wrapping may vary slightly with the season, and we always send you a photo of your actual bouquet before delivery." },
    { q: "How do I pay?", a: `Payment is made in advance. After you message us on WhatsApp we confirm the total including delivery, then share payment details: ${paymentMethods}. We start preparing once payment is received.` },
  ];

  return (
    <div className="container-x pb-24 lg:pb-0">
      <JsonLd data={schema} />
      <VariantProvider p={p}>
      <MobileOrderBar p={p} />
      <Breadcrumbs items={[...(cat ? [{ name: cat.name, path: `/category/${cat.slug}` }] : []), { name: p.name, path: `/product/${p.slug}` }]} />

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="lg:sticky lg:top-32">
          <Gallery alt={`${p.name} by ${site.name}`} alts={seo?.alts} video={p.video} />
        <ul className="hidden lg:grid mt-5 grid-cols-2 gap-3 text-sm">
              {perks.filter((k) => !("instant" in k) || p.instant).map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 border border-blush-2/70"><Icon className="w-4 h-4 text-brand" /> {text}</li>
              ))}
            </ul>
        </div>
        <div>
          {p.badge && <span className="inline-block bg-blush text-brand text-xs font-semibold px-3 py-1 rounded-full">{p.badge}</span>}
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold leading-tight">{p.name}</h1>
              {p.nameZh && <p className="mt-1 text-lg text-muted">{p.nameZh}</p>}
            </div>
            <HeartButton slug={p.slug} name={p.name} className="w-11 h-11 shrink-0 border border-blush-2" />
          </div>
          <p className="mt-1 text-sm text-muted">Product code: {p.sku}</p>
          <p className="mt-4 text-muted leading-relaxed">{seo?.short ?? p.short}</p>
          {p.choices ? <div id="order" className="mt-5 scroll-mt-24"><BuilderPanel p={p} /></div> : <div className="mt-6"><OrderPanel p={p} /></div>}
          <ul className={`mt-8 grid grid-cols-2 gap-3 text-sm lg:hidden ${p.choices ? "hidden" : ""}`}>
            {perks.filter((k) => !("instant" in k) || p.instant).map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 border border-blush-2/70"><Icon className="w-4 h-4 text-brand" /> {text}</li>
            ))}
          </ul>
        </div>
      </div>

      <ProductDetails p={p} html={seo?.html}>
        <div className="rounded-3xl bg-gradient-to-br from-brand to-deep text-white p-6">
          <h3 className="font-sans font-semibold text-[15px] flex items-center gap-2"><Truck className="w-5 h-5 text-gold" /> Delivery in KL &amp; Selangor</h3>
          <ul className="mt-3 space-y-2 text-[15px] text-white/85">
            {p.instant && <li><b className="text-white">Instant Delivery:</b> same day, any time</li>}
            <li><b className="text-white">Pre-order:</b> choose your date</li>
            <li><b className="text-white">Custom:</b> send us a photo on WhatsApp</li>
            <li><b className="text-white">Payment:</b> in advance, after we confirm</li>
          </ul>
          <Link href="/flower-delivery" className="mt-4 inline-flex items-center gap-1 text-gold font-semibold text-sm hover:underline">See delivery areas →</Link>
        </div>
      </ProductDetails>
      </VariantProvider>

      <ProductReviews slug={p.slug} productName={p.name} />

      <section className="mt-16"><SectionTitle title={seo ? `${p.name.replace(" (Soap)", "").replace(" (Pre-order)", "")} FAQs` : "Questions about this bouquet"} /><Faq items={faqs} /></section>

      {!isAddOn(p) && addOns().length > 0 && (
        <section className="mt-16">
          <SectionTitle eyebrow="Make it extra special" title="Add a little extra" sub="Tap + to add these to your order list with this bouquet." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">{addOns().map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </section>
      )}

      <section className="mt-20">
        <SectionTitle eyebrow="You may also like" title="Related bouquets" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">{relatedProducts(p).map((r) => <ProductCard key={r.slug} p={r} />)}</div>
      </section>
    </div>
  );
}
