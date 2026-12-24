import type { Metadata, Viewport } from "next";
// Fonts: self-hosted and trimmed in /public/fonts (see globals.css). The two main ones are preloaded; all use
// font-display: optional, so text never jumps (a slow first visit keeps the size-matched backup font).
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/whatsapp/FloatingWhatsApp";
import BackToTop from "@/components/ui/BackToTop";
import MobileNav from "@/components/layout/MobileNav";
import WaTracker from "@/components/analytics/WaTracker";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { WhatsAppChooserProvider } from "@/components/whatsapp/WhatsAppChooser";
import { OrderListProvider } from "@/components/order/OrderListProvider";
import { FavouritesProvider } from "@/components/favourites/FavouritesProvider";
import { RatingsProvider } from "@/components/product/RatingsProvider";
import OrderListDrawer from "@/components/order/OrderListDrawer";
import ChatBot from "@/components/chat/ChatBot";
import JsonLd from "@/components/ui/JsonLd";
import { orgSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import { siteImages } from "@/lib/images";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Florist & Flower Delivery KL & Selangor`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Google Search Console ownership (fahadkhan10151015 account)
  verification: { google: "VX2O0EHoXViu902dv4UFJmTwtDmZeT15PjenfpHDoBE" },
  openGraph: { siteName: site.name, locale: "en_MY", type: "website", images: [siteImages.cover] },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#1f2a44" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-MY" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/jost-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/cormorant-garamond-latin-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Apply the saved theme before the page paints (no white flash in dark mode). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("bf-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}` }} />
        <JsonLd data={orgSchema()} />
      </head>
      <body>
        <AuthProvider>
          <WhatsAppChooserProvider>
            <RatingsProvider>
            <FavouritesProvider>
            <OrderListProvider>
              <Header />
              <main className="pb-24">{children}</main>
              <Footer />
              <FloatingWhatsApp />
              <BackToTop />
              <MobileNav />
              <OrderListDrawer />
              <ChatBot />
              <WaTracker />
            </OrderListProvider>
            </FavouritesProvider>
            </RatingsProvider>
          </WhatsAppChooserProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
