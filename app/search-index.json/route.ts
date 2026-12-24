import { products, isAddOn } from "@/data/products";
import { categories } from "@/data/categories";
import imageLoader from "@/lib/image-loader";

export const dynamic = "force-static";

/** Small list of products and categories for the header search box. Made at build time and loaded only when someone opens search. */
export function GET() {
  const catName = new Map(categories.map((c) => [c.slug, c.name]));
  const items = [
    ...products.filter((p) => !isAddOn(p)).map((p) => ({
      t: "p" as const,
      u: `/product/${p.slug}`,
      n: p.name,
      z: p.nameZh ?? "",
      img: p.images[0] ? imageLoader({ src: p.images[0], width: 128 }) : "",
      pr: p.price,
      f: Boolean(p.choices?.length),
      k: [...(p.tags ?? []), ...p.categories.map((c) => catName.get(c) ?? ""), p.short].join(" "),
    })),
    ...categories.filter((c) => c.slug !== "add-ons").map((c) => ({ t: "c" as const, u: `/category/${c.slug}`, n: c.name, z: "", img: "", pr: 0, f: false, k: c.short ?? "" })),
  ];
  return new Response(JSON.stringify(items), {
    headers: { "content-type": "application/json; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=0, must-revalidate" },
  });
}
