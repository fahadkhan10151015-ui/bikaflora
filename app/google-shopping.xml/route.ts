// Google Merchant Center product feed (RSS 2.0 with the g: namespace).
// Merchant Center reads it from https://bikaflora.my/google-shopping.xml once a day.
// Built from the same product list the site uses, so prices and sale prices always match the product pages.
import { products, isAddOn } from "@/data/products";
import { allCategories } from "@/data/categories";
import { site, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const abs = (u: string) => (u.startsWith("http") ? u : absoluteUrl(u));
const money = (n: number) => `${n.toFixed(2)} MYR`;
const catName = (slug: string) => allCategories.find((c) => c.slug === slug)?.name;

// Soap, crochet and chenille bouquets are long-lasting decor, so they sit under Artificial Flora.
const GOOGLE_CAT_ARTIFICIAL = "Home & Garden > Decor > Artificial Flora";
const GOOGLE_CAT_FRESH = "Home & Garden > Plants > Flowers";

export function GET() {
  const items = products
    .filter((p) => !isAddOn(p))
    .map((p) => {
      const onSale = p.compareAt && p.compareAt > p.price;
      const types = p.categories.filter((c) => c !== "best-seller").map(catName).filter(Boolean);
      const text = (p.description || p.short).replace(/\s+/g, " ").trim().slice(0, 4900);
      const lines = [
        `<g:id>${esc(p.sku)}</g:id>`,
        `<title>${esc(p.name.slice(0, 150))}</title>`,
        `<description>${esc(text)}</description>`,
        `<link>${esc(absoluteUrl(`/product/${p.slug}`))}</link>`,
        `<g:image_link>${esc(abs(p.images[0]))}</g:image_link>`,
        ...p.images.slice(1, 11).map((i) => `<g:additional_image_link>${esc(abs(i))}</g:additional_image_link>`),
        `<g:availability>in_stock</g:availability>`,
        // Same as the product page: the crossed-out price is the normal price, the shown price is the sale price.
        `<g:price>${money(onSale ? p.compareAt! : p.price)}</g:price>`,
        ...(onSale ? [`<g:sale_price>${money(p.price)}</g:sale_price>`] : []),
        `<g:condition>new</g:condition>`,
        `<g:brand>${esc(site.name)}</g:brand>`,
        `<g:identifier_exists>no</g:identifier_exists>`,
        `<g:google_product_category>${esc(p.categories.includes("fresh-flowers") ? GOOGLE_CAT_FRESH : GOOGLE_CAT_ARTIFICIAL)}</g:google_product_category>`,
        ...(types.length ? [`<g:product_type>${esc(types[0]!)}</g:product_type>`] : []),
        ...(p.size ? [`<g:product_detail><g:section_name>Size</g:section_name><g:attribute_name>Size</g:attribute_name><g:attribute_value>${esc(p.size)}</g:attribute_value></g:product_detail>`] : []),
      ];
      return `<item>\n${lines.map((l) => "  " + l).join("\n")}\n</item>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(site.name)} products</title>
<link>${esc(site.url)}</link>
<description>Handmade soap flower bouquets with same-day delivery in Kuala Lumpur and Selangor.</description>
${items.join("\n")}
</channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
      // The feed is for Merchant Center, not for search results.
      "X-Robots-Tag": "noindex",
    },
  });
}
