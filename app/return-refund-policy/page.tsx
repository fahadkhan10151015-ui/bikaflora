import PageShell from "@/components/ui/PageShell";
import PageSidebar from "@/components/ui/PageSidebar";
import JsonLd from "@/components/ui/JsonLd";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

const PATH = "/return-refund-policy";

export const metadata = pageMeta({
  title: "Return & Refund Policy | BikaFlora Florist KL",
  description: "BikaFlora's return and refund policy: full refund if you cancel 24 hours before delivery, and a replacement or refund for damaged or wrong bouquets.",
  path: PATH,
  absoluteTitle: true,
});

const faqs = [
  { q: "Can I cancel my order and get a full refund?", a: "Yes. You can cancel for a full refund up to 24 hours before your delivery date. Just message us on WhatsApp with your order details." },
  { q: "What if my bouquet arrives damaged?", a: "Message us on WhatsApp within 24 hours of delivery, with clear photos. After checking, we offer a replacement or a refund." },
  { q: "What if I receive the wrong bouquet?", a: "Send us photos on WhatsApp within 24 hours of delivery. After checking, we replace it or refund you." },
  { q: "Can I get a refund for a custom bouquet?", a: "Custom and made-to-order bouquets can't be refunded once we've started making them, because they are built just for you." },
  { q: "Do you refund if the address was wrong?", a: "No. We can't offer a refund if the address given was wrong, or if the receiver can't be reached after reasonable attempts." },
  { q: "Will my bouquet look exactly like the photo?", a: "Very close. Each bouquet is handmade, so small differences in wrapping or flower shape are normal. We also send you a photo before delivery." },
];

export default function Page() {
  const wa = waLink("Hi BikaFlora, I need help with my order (return or refund).");
  return (
    <PageShell
      title="Return & Refund Policy"
      path={PATH}
      intro="You can cancel for a full refund up to 24 hours before your delivery date. If your bouquet arrives damaged or different from your order, WhatsApp us photos within 24 hours, and we'll replace it or refund you after checking."
    >
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 lg:gap-10 items-start">
        <div className="prose-bf prose-location bg-white rounded-3xl border border-blush-2/70 px-5 py-8 sm:px-10 sm:py-12">
          <p className="!mt-0">We want every bouquet to make someone smile, and that includes you. This page explains, in plain words, what happens if you need to cancel, or if something isn&apos;t right when your bouquet arrives. Everything here is handled personally by our florists on WhatsApp.</p>

          <h2>Quick Answers</h2>
          <div className="overflow-x-auto not-prose">
            <table className="w-full text-sm sm:text-base border-collapse">
              <thead>
                <tr className="text-left border-b border-blush-2"><th className="py-2 pr-4 font-semibold text-ink">Situation</th><th className="py-2 font-semibold text-ink">What we do</th></tr>
              </thead>
              <tbody className="text-muted">
                <tr className="border-b border-blush-2/70"><td className="py-2.5 pr-4">You cancel 24 hours or more before delivery</td><td className="py-2.5">Full refund</td></tr>
                <tr className="border-b border-blush-2/70"><td className="py-2.5 pr-4">Bouquet arrives damaged</td><td className="py-2.5">Replacement or refund, after checking your photos</td></tr>
                <tr className="border-b border-blush-2/70"><td className="py-2.5 pr-4">You receive the wrong bouquet</td><td className="py-2.5">Replacement or refund, after checking your photos</td></tr>
                <tr className="border-b border-blush-2/70"><td className="py-2.5 pr-4">Custom bouquet we&apos;ve already started</td><td className="py-2.5">No refund</td></tr>
                <tr><td className="py-2.5 pr-4">Wrong address, or receiver can&apos;t be reached</td><td className="py-2.5">No refund</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Can I Cancel My Order?</h2>
          <p>Yes. You can cancel for a <strong>full refund up to 24 hours before your delivery date</strong>. Plans change, and we understand. Send us a WhatsApp message with your name and order details, and we&apos;ll sort it out with you.</p>
          <p>Within 24 hours of delivery, your bouquet is usually already being prepared, so we can&apos;t cancel it then. Need a different date or address instead? Message us as early as you can, and we&apos;ll do our best to help.</p>

          <h2>What If My Bouquet Arrives Damaged or Wrong?</h2>
          <p>Every bouquet is wrapped by hand and checked before it leaves us. Still, if it arrives damaged, or it&apos;s different from what you ordered, here&apos;s what to do:</p>
          <ol className="list-decimal ml-6 my-4 space-y-1.5">
            <li>Message us on WhatsApp <strong>within 24 hours of delivery</strong>.</li>
            <li>Send clear photos of the bouquet and the wrapping.</li>
            <li>Share your order details, so we can find it quickly.</li>
          </ol>
          <p>After checking, we&apos;ll offer you a <strong>replacement or a refund</strong>. We&apos;ll agree the next step with you on WhatsApp.</p>

          <h2>Can I Get a Refund on a Custom Bouquet?</h2>
          <p>Custom and made-to-order bouquets are pre-orders. We build them just for you, often from a photo you send us. Because of that, <strong>once we&apos;ve started making a custom bouquet, it can&apos;t be refunded</strong>. Before we begin, we confirm the design and price with you, so please check everything then.</p>

          <h2>Can I Return a Bouquet I No Longer Want?</h2>
          <p>Each bouquet is handmade for your order, so we don&apos;t take bouquets back after delivery because of a change of mind. If something is wrong with it, please follow the damaged or wrong item steps above, and we&apos;ll help.</p>

          <h2>Why Might My Bouquet Look Slightly Different?</h2>
          <p>Our soap, crochet and chenille flowers are shaped by hand, so no two bouquets are exactly alike. Small differences in petal shape, wrapping folds or ribbon are normal, and part of the handmade charm.</p>
          <p>Sometimes a wrapping paper or material runs out. When that happens, we replace it with one of <strong>equal or higher value</strong>, and we always tell you first. Also, our florist sends you a <strong>photo before delivery</strong>, so you see the real bouquet before it leaves.</p>

          <h2>What If the Address Is Wrong or No One Is Home?</h2>
          <p>Please double-check the address, unit number and the receiver&apos;s phone number before you pay. We can&apos;t offer a refund if the address given was wrong, or if the receiver can&apos;t be reached after reasonable attempts.</p>
          <p>If no one answers, we call both the receiver and you. With your permission, we can leave the bouquet at the guardhouse, reception or with a neighbour, or arrange a re-delivery (an extra fee may apply). See our <a className="text-brand underline" href="/delivery-information">delivery information</a> for more tips.</p>

          <h2>How Do I Ask for a Refund or Replacement?</h2>
          <p>Just WhatsApp us at <a className="text-brand underline" href={wa} rel="nofollow">{site.phoneDisplay}</a>. Tell us your name, order details and what happened, and add photos if something is wrong. A real florist replies, not a form. We&apos;ll explain the next step and arrange your refund or replacement with you directly.</p>
          <p>For the rest of our ordering rules, read our <a className="text-brand underline" href="/terms">terms and conditions</a>, or browse answers on our <a className="text-brand underline" href="/faq">FAQ page</a>.</p>

          <h2>Return &amp; Refund FAQs</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <PageSidebar path={PATH} />
      </div>
    </PageShell>
  );
}
