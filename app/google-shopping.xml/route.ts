// Google Merchant Center product feed (RSS 2.0 with the g: namespace).
// Merchant Center reads it from https://bikaflora.my/google-shopping.xml once a day.
//
// Products come from Supabase: the admin panel's product edits (content table, kind "product") and
// price edits (product_overrides table) are fetched here and laid over the built-in product list.
// It is built on each deploy / admin "Publish", the same moment the product pages are rebuilt, so the
// feed's prices always match the pages (Merchant Center rejects products when they differ).
import { products as builtProducts, isAddOn, type Product } from "@/data/products";
import { restGet } from "@/lib/rest";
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

type PriceRow = { slug: string; price: number | null; compare_at: number | null };
type ContentRow = { key: string; data: Partial<Product> | null; deleted: boolean | null };
const EDITABLE = ["name", "sku", "short", "description", "size", "categories", "images"] as const;

/** The product list with the latest Supabase edits applied (falls back to the built list if Supabase can't be reached). */
async function productsFromSupabase(): Promise<Product[]> {
  const list = builtProducts.map((p) => ({ ...p }));
  const [prices, docs] = await Promise.all([
    restGet<PriceRow[]>("product_overrides?select=slug,price,compare_at"),
    restGet<ContentRow[]>("content?select=key,data,deleted&kind=eq.product"),
  ]);
  for (const row of docs ?? []) {
    const slug = row.key.replace(/^product:/, "");
    const i = list.findIndex((p) => p.slug === slug);
    if (row.deleted) { if (i >= 0) list.splice(i, 1); continue; }
    const d = row.data ?? {};
    if (i >= 0) {
      for (const k of EDITABLE) if (d[k] !== undefined && d[k] !== null) (list[i] as Record<string, unknown>)[k] = d[k];
    } else if (d.name && d.price !== undefined && Array.isArray(d.images) && d.images.length) {
      list.push({ ...(d as Product), slug, sku: d.sku || slug, price: Number(d.price), categories: d.categories ?? [] });
    }
  }
  for (const row of prices ?? []) {
    const p = list.find((x) => x.slug === row.slug);
    if (!p) continue;
    if (row.price != null) p.price = Number(row.price);
    if (row.compare_at != null) p.compareAt = Number(row.compare_at) > p.price ? Number(row.compare_at) : undefined;
  }
  return list;
}

export async function GET() {
  const products = await productsFromSupabase();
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
