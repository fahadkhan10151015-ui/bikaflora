"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Menu, ShoppingBag } from "lucide-react";
import { useOrderList } from "@/components/order/OrderListProvider";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";

/** A little flower for the raised centre button. */
function Bloom({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse key={r} cx="12" cy="5.6" rx="2.4" ry="4.4" fill="currentColor" transform={`rotate(${r} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="3.1" fill="#8a5a12" />
    </svg>
  );
}

const item = "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink/70 active:scale-95 transition";

/**
 * App-style bar fixed to the bottom of the screen on phones: Menu, Home, Shop (raised centre button),
 * WhatsApp and My List. Hidden on product pages (they have their own order bar) and in the admin.
 */
export default function MobileNav() {
  const path = usePathname() || "/";
  const { count, open } = useOrderList();
  if (path.startsWith("/product/") || path.startsWith("/admin")) return null;
  const on = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      {/* Space so the bar never covers the end of the page */}
      <div className="md:hidden h-[76px]" aria-hidden="true" />
      <nav aria-label="Quick links"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-blush-2 shadow-[0_-6px_24px_-12px_rgba(74,29,51,.25)] pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5 h-16 items-end">
          <button type="button" className={`${item} h-full`} onClick={() => window.dispatchEvent(new Event("bf:open-menu"))} aria-label="Open menu">
            <Menu className="w-6 h-6" /><span>Menu</span>
          </button>
          <Link href="/" className={`${item} h-full ${on("/") ? "!text-brand" : ""}`} aria-current={on("/") ? "page" : undefined}>
            <Home className="w-6 h-6" /><span>Home</span>
          </Link>
          <Link href="/shop" className="relative flex flex-col items-center h-full justify-end pb-1.5 text-[11px] font-semibold text-brand" aria-current={on("/shop") ? "page" : undefined}>
            <span className="absolute -top-6 w-[60px] h-[60px] rounded-full bg-gradient-to-br from-brand to-deep grid place-items-center shadow-lg shadow-brand/30 ring-4 ring-white">
              <Bloom className="w-8 h-8 text-gold" />
            </span>
            <span>Shop</span>
          </Link>
          <WhatsAppButton label="WhatsApp" className={`${item} h-full [&>svg]:text-wa`} iconClassName="w-6 h-6" />
          <button type="button" onClick={open} className={`${item} h-full relative`} aria-label={`My list, ${count} item${count === 1 ? "" : "s"}`}>
            <span className="relative">
              <ShoppingBag className="w-6 h-6" />
              {count > 0 && <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-deep text-[10px] font-bold grid place-items-center">{count}</span>}
            </span>
            <span>My List</span>
          </button>
        </div>
      </nav>
    </>
  );
}
