"use client";
import { useState } from "react";
import { Ban, Feather, Cog, CalendarClock, Check, Plus, Sparkles, Camera, Leaf, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { productMessages, waLink } from "@/lib/whatsapp";
import { useAuth, displayName } from "@/components/auth/AuthProvider";
import { useWhatsAppChooser } from "@/components/whatsapp/WhatsAppChooser";
import { useOrderList } from "@/components/order/OrderListProvider";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppIcon";
import Stars from "./Stars";
import SoldBadge from "./SoldBadge";

const icons = { none: Ban, wings: Feather, motor: Cog };
const cards = [
  { id: "handwritten", label: "Handwritten card" },
  { id: "blank", label: "Blank card" },
  { id: "none", label: "No card" },
] as const;

/**
 * Compact "build your bouquet" box for products with choices (size, add-ons).
 * Every pick sits in one card with the live total and the order button, so nothing needs scrolling.
 */
export default function BuilderPanel({ p }: { p: Product }) {
  const groups = p.choices ?? [];
  const { user } = useAuth();
  const openChooser = useWhatsAppChooser();
  const list = useOrderList();
  const [picks, setPicks] = useState<Record<string, string>>(() => Object.fromEntries(groups.map((g) => [g.id, g.options[0].id])));
  const [card, setCard] = useState<(typeof cards)[number]["id"]>("handwritten");
  const [msg, setMsg] = useState("");
  const chosen = groups.map((g) => ({ g, o: g.options.find((o) => o.id === picks[g.id]) ?? g.options[0] }));
  const total = p.price + chosen.reduce((s, c) => s + c.o.add, 0);
  const summary = chosen.filter(({ o }) => o.add || o.icon !== "none").map(({ o }) => o.label).join(" + ");
  const extras = [
    ...chosen.map(({ g, o }) => `${g.title.replace(/^(Choose your |Add )/, "")}: ${o.label}${o.add ? ` (+${formatPrice(o.add)})` : ""}`),
    ...(p.giftCard !== false ? [`Card: ${cards.find((c) => c.id === card)!.label}${card === "handwritten" && msg.trim() ? ` – "${msg.trim()}"` : ""}`] : []),
  ];
  const order = () =>
    openChooser({
      title: p.name,
      subtitle: `${summary} · ${formatPrice(total)} · Pre-order`,
      options: productMessages(
        { name: p.name, sku: p.sku, slug: p.slug, price: total, extras },
        "Pre-order (I will share my date)",
        user ? { name: displayName(user), email: user.email } : undefined,
      ),
    });

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Stars slug={p.slug} />
        <SoldBadge slug={p.slug} />
      </div>

      <div className="mt-4 rounded-3xl border border-blush-2 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-blush/60 text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold"><CalendarClock className="w-4 h-4 text-gold" /> Pre-order only</span>
          <span className="text-muted">Order 24 to 48 hours ahead</span>
        </div>

        <div className="p-5 space-y-5">
          {groups.map((g, gi) => (
            <div key={g.id} role="radiogroup" aria-label={g.title}>
              <p className="text-sm font-semibold mb-2">
                <span className="text-gold-deep mr-1.5">{gi + 1}.</span>{g.title}{g.hint && <span className="font-normal text-muted"> {g.hint}</span>}
              </p>
              <div className={`grid gap-2 ${({ 1: "grid-cols-1", 2: "grid-cols-2", 4: "grid-cols-2 sm:grid-cols-4", 5: "grid-cols-3 sm:grid-cols-5", 6: "grid-cols-3", 7: "grid-cols-3 sm:grid-cols-4" } as Record<number, string>)[g.options.length] ?? "grid-cols-3"}`}>
                {g.options.map((o) => {
                  const on = picks[g.id] === o.id;
                  const Icon = o.icon ? icons[o.icon] : null;
                  return (
                    <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setPicks({ ...picks, [g.id]: o.id })}
                      className={`relative rounded-2xl border-2 px-2 py-2.5 text-center transition ${on ? "border-brand bg-brand text-white" : "border-blush-2 bg-white hover:border-brand/50"}`}>
                      {Icon && <Icon className={`w-5 h-5 mx-auto mb-1 ${on ? "text-gold" : "text-muted"}`} />}
                      <span className="block text-sm font-semibold leading-tight">{o.label}</span>
                      <span className={`block text-xs mt-1 ${on ? "text-white/80" : "text-muted"}`}>{gi === 0 ? formatPrice(p.price + o.add) : o.add ? `+${formatPrice(o.add)}` : o.icon === "none" ? "Free" : "Included"}</span>
                      {on && <Check className="absolute top-1.5 right-1.5 w-3.5 h-3.5 text-gold" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {p.giftCard !== false && (
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="card-pick" className="text-sm font-semibold"><span className="text-gold-deep mr-1.5">{groups.length + 1}.</span>Gift card</label>
              <select id="card-pick" value={card} onChange={(e) => setCard(e.target.value as typeof card)} className="input !w-auto !py-1.5 text-sm">
                {cards.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              {card === "handwritten" && (
                <input value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={150} className="input !py-1.5 text-sm flex-1 min-w-[180px]"
                  placeholder="Your message, e.g. Happy anniversary sayang" aria-label="Card message" />
              )}
            </div>
          )}
        </div>

        <div className="border-t border-blush-2 px-5 py-4 flex items-center gap-4">
          <div className="min-w-0" aria-live="polite">
            <p className="text-xs text-muted truncate">{summary}</p>
            <p className="text-2xl font-semibold text-brand leading-tight">{formatPrice(total)}</p>
            <p className="text-[11px] text-muted">+ delivery, confirmed on WhatsApp</p>
          </div>
          <button type="button" onClick={order} className="btn btn-wa flex-1 !py-3.5 whitespace-nowrap shadow-lg shadow-wa/25">
            <WhatsAppIcon className="w-5 h-5 shrink-0" /> <span className="sm:hidden">Order now</span><span className="hidden sm:inline">Order on WhatsApp</span>
          </button>
        </div>
      </div>

      <button type="button" onClick={() => { list.add({ slug: p.slug, size: extras.join(", "), price: total }); list.open(); }}
        className="btn btn-outline w-full !py-3.5 mt-3">
        <Plus className="w-5 h-5" /> Add to order list
      </button>
      <p className="mt-2 text-xs text-muted text-center">Ordering more than one bouquet? Add them to your order list and send everything in one WhatsApp message.</p>

      <div className="mt-5 rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-gold/15 to-blush/60 p-5">
        <p className="flex items-center gap-2 font-semibold text-lg"><Sparkles className="w-5 h-5 text-gold" /> Want it your way? We can customise it</p>
        <p className="mt-1 text-sm text-muted">Tell us your idea and we'll tell you what's possible and the price before you pay.</p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {["Different colour", "More or fewer stems", "Your own idea or theme"].map((t) => (
            <span key={t} className="rounded-full bg-white border border-gold/40 px-3 py-1">{t}</span>
          ))}
        </div>
        <a href={waLink(`Hi BikaFlora! I'd like to customise the ${p.name} (${p.sku}). My idea: `)} target="_blank" rel="noopener"
          className="btn btn-primary w-full !py-3 mt-4"><WhatsAppIcon className="w-5 h-5" /> Ask about customising</a>
        {p.choiceNotes?.[0] && <p className="mt-2 text-xs text-muted text-center">{p.choiceNotes[0]}</p>}
      </div>

      <ul className="mt-5 grid grid-cols-3 gap-2 text-xs text-center">
        {[[Leaf, p.categories.includes("fresh-flowers") ? "Fresh from our supplier" : "Handmade by our florists"], [Camera, "Photo before delivery"], [Truck, "KL & Selangor delivery"]].map(([Icon, t]) => {
          const I = Icon as typeof Leaf;
          return <li key={t as string} className="rounded-2xl bg-white border border-blush-2/70 px-2 py-3"><I className="w-5 h-5 mx-auto mb-1 text-brand" />{t as string}</li>;
        })}
      </ul>

      {/* Phones: the live total and order button stay on screen while choosing. */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-blush-2 px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-muted truncate">{summary}</div>
          <div className="text-brand font-semibold text-lg leading-tight">{formatPrice(total)}</div>
        </div>
        <button type="button" onClick={order} className="btn btn-wa !py-2.5"><WhatsAppIcon className="w-5 h-5" /> Order</button>
      </div>
    </>
  );
}
