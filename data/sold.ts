// How many of each bouquet have been sold (all channels). Shown as "58 sold" on cards and product pages.
// Numbers saved in the admin panel (Products → Sold) win over this list.
import { overrides } from "@/lib/overrides";

const base: Record<string, number> = {
  // Best sellers
  "pink-soap-rose-heart-large": 58,
  "red-soap-rose-heart-large": 55,
  "pink-white-rose-heart-large": 52,
  "365-days-of-love": 50,
  "graduation-signature": 47,
  "hearts-desire": 45,
  "pinky-promise": 43,
  // Other bouquets
  "ferrero-rocher-pink-roses": 40,
  "ferrero-rocher-red-roses": 38,
  "pink-charm": 36,
  "forever-yours": 35,
  "white-blue-soap-rose-heart": 34,
  "bestie-blossoms": 32,
  "graduates-sunshine": 31,
  "red-rose-gift-box": 30,
  "pink-gift-box": 29,
  "blue-noir-for-him": 28,
  "kitkat-pink-roses": 27,
  "heavenly-blue": 26,
  "dark-obsession": 25,
  "midnight-romance": 24,
  "everlasting-stem": 23,
  "ocean-whisper": 22,
  "pink-pearl-whisper": 21,
  "orchid-elegance": 20,
  "chenille-stem-flowers": 19,
  "crochet-pink-paradise": 18,
  "52-roses-heart": 16,
  "99-roses-heart": 15,
  "bouquet-protection-bag": 37,
  // New arrivals (19 Nov 2026)
  "blue-serenity": 35,
  "red-black-imperial": 28,
  "royal-pearl": 24,
  "golden-dreams-graduation-bouquet": 40,
  "blue-dreams-graduation-bouquet": 32,
  "a-new-beginning-graduation-bouquet": 20,
  "blue-white-25-roses-premium": 26,
  "graduation-dream-premium": 38,
  // New arrivals (28 Nov 2026)
  "sweet-affection": 27,
  "pink-awakening-12-roses": 33,
  "12-pink-roses-heart-balloon": 22,
  "sunshine-lily-graduation-bouquet": 36,
  "sunflower-rose-graduation-bouquet": 31,
  "red-rose-convocation-bouquet": 25,
  // New arrival (4 Dec 2026)
  "cappuccino-elegance-19-roses": 29,
  "graduation-teddy-bear-bouquet": 21,
  "diamond-red-rose-heart-box": 17,
  "nude-blossom-rose-heart-box": 14,
  "dairy-milk-chocolate-bouquet": 26,
  "rosebella-15-red-roses-bouquet": 12,
  "velvet-romance-6-roses-bouquet": 18,
  "blush-blue-6-roses-bouquet": 15,
  "52-pink-soap-roses-bouquet": 6,
  "green-carnation-heart-bouquet": 3,
  "premium-sunflower-bouquet": 5,
  "classic-red-rose-bouquet": 4,
  "premium-pink-rose-bouquet": 3,
  "royal-red-rose-bouquet": 4,
  "pastel-paradise-mixed-flower-bouquet": 2,
  "champagne-pearl-soap-rose-bouquet": 5,
};

export const sold: Record<string, number> = { ...base };
for (const [slug, o] of Object.entries(overrides.products)) if (o.sold !== undefined) sold[slug] = o.sold;
