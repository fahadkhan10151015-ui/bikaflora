import { overrides } from "@/lib/overrides";
import { content } from "@/lib/content";
// ============================================================
//  PRODUCTS — BikaFlora's real catalogue.
//
//  Photos live in /public/products/<slug>/ (01.webp, 02.webp …).
//  Photo order: put the most attractive photo first. Mix it: some products open with the
//  bouquet-only photo, others with the person holding it. Never drop photos, only reorder.
//  Details card (size/what's inside) goes last.
//  Products with colours keep each colour's photos in its own folder (…/pink/, …/red/).
//
//  To add a product: copy one block below, change the text, put the photos in a new
//  folder, and use a category slug from data/categories.ts.
// ============================================================

export type Variant = {
  id: string;
  label: string;
  /** Colour dot shown on the colour button */
  swatch: string;
  images: string[];
  design?: string;
  includes?: string[];
  size?: string;
};

/** Custom wrapping-paper colour (pre-order only). The image is a preview of the bouquet in that paper. */
export type PaperColour = { id: string; label: string; swatch: string; image?: string };

/** One pick inside a choice group. `add` is added to the product's base price (the base is the cheapest set-up). */
export type ChoiceOption = { id: string; label: string; note?: string; add: number; icon?: "none" | "wings" | "motor" };
/** A step the customer picks on the product page, e.g. "Choose your size" or "Add wings". The first option is the default. */
export type ChoiceGroup = { id: string; title: string; hint?: string; options: ChoiceOption[] };

export type Product = {
  slug: string;
  sku: string;
  name: string;
  /** Optional Chinese name, shown under the title */
  nameZh?: string;
  price: number;
  /** Crossed-out "before" price */
  compareAt?: number;
  /** Size / price options (not used yet) */
  options?: { label: string; price: number }[];
  /** Colour versions: each has its own photos */
  variants?: Variant[];
  categories: string[];
  images: string[];
  tones?: string[];
  badge?: string;
  short: string;
  /** Intro paragraph */
  description: string;
  design: string;
  durability: string;
  occasions: string;
  care: string[];
  includes: string[];
  size?: string;
  /** Same-day instant delivery available */
  instant: boolean;
  /** Can be pre-ordered for a future date */
  preorder: boolean;
  /** Optional custom wrapping colours (pre-order only). First item = the original paper. */
  paperColours?: PaperColour[];
  /** Extra words that help search and the chat assistant */
  tags?: string[];
  /** Show the gift card choice when ordering (default yes) */
  giftCard?: boolean;
  /** Show the protection bag choice when ordering (default yes) */
  protectionBag?: boolean;
  /** Optional short product video (mp4 in /public), shown as the last slide of the gallery */
  video?: string;
  /** Date the video was added (YYYY-MM-DD), for search engines */
  videoDate?: string;
  /** Build-your-own steps (size, add-ons). When set, the price shown outside is "From" the base price. */
  choices?: ChoiceGroup[];
  /** Short notes shown under the choices, e.g. "Wrapping may vary" */
  choiceNotes?: string[];
};

const pics = (folder: string, n: number) => Array.from({ length: n }, (_, i) => `/products/${folder}/${String(i + 1).padStart(2, "0")}.webp`);

export const products: Product[] = [
  {
    slug: "ferrero-rocher-pink-roses",
    sku: "BF-001",
    name: "Ferrero Rocher Pink Roses (Soap)",
    price: 145,
    compareAt: 170,
    categories: ["premium-bouquets", "chocolate-flower-bouquets", "anniversary-valentine-bouquets", "graduation-bouquets", "flowers-for-her", "christmas-new-year-flowers"],
    images: ["/products/ferrero-rocher-pink-roses/ferrero-rocher-pink-rose-bouquet-kl.webp", "/products/ferrero-rocher-pink-roses/pink-soap-roses-ferrero-bouquet-table.webp", "/products/ferrero-rocher-pink-roses/ferrero-pink-roses-top-view.webp", "/products/ferrero-rocher-pink-roses/ferrero-pink-roses-size-35x45cm.webp"],
    badge: "Sweet & Long-lasting",
    short: "10 pink soap roses and 7 Ferrero Rocher chocolates in soft peach wrapping.",
    description: "A luxurious bouquet featuring 10 premium pink soap roses, 7 Ferrero Rocher chocolates in protective cases, preserved baby's breath, elegant premium wrapping and a beautiful satin ribbon.",
    design: "10 premium pink soap roses, 7 Ferrero Rocher chocolates in protective cases, preserved baby's breath, elegant premium wrapping and a beautiful satin ribbon.",
    durability: "Long-lasting soap roses and preserved fillers make this a beautiful keepsake. Chocolates are individually protected to maintain freshness.",
    occasions: "Birthdays, anniversaries, Valentine's Day, Mother's Day, graduations, surprises and all special occasions.",
    care: ["Keep away from direct sunlight and excessive heat.", "Avoid contact with water and moisture.", "Gently remove dust when needed.", "Store chocolates in a cool, dry place.", "Handle carefully to maintain the bouquet's beauty."],
    includes: ["10 premium pink soap roses", "7 Ferrero Rocher chocolates (each in a protective case)", "Preserved baby's breath", "Premium peach wrapping", "Pink satin ribbon"],
    size: "35 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["chocolate", "ferrero", "soap rose", "pink", "romantic"],
  },
  {
    slug: "ferrero-rocher-red-roses",
    sku: "BF-002",
    name: "Ferrero Rocher Red Roses (Soap)",
    price: 145,
    compareAt: 170,
    categories: ["premium-bouquets", "chocolate-flower-bouquets", "birthday-flowers", "anniversary-valentine-bouquets", "christmas-new-year-flowers"],
    images: ["/products/ferrero-rocher-red-roses/ferrero-rocher-red-rose-bouquet-kl.webp", "/products/ferrero-rocher-red-roses/woman-holding-red-roses-ferrero-bouquet.webp", "/products/ferrero-rocher-red-roses/ferrero-red-roses-top-view.webp", "/products/ferrero-rocher-red-roses/ferrero-red-roses-size-35x45cm.webp"],
    badge: "Sweet & Romantic",
    short: "10 red soap roses and 7 Ferrero Rocher chocolates in luxurious black wrapping.",
    description: "An elegant arrangement featuring 10 premium red soap roses, 7 Ferrero Rocher chocolates in protective round covers, preserved pink baby's breath, luxurious black wrapping and a beautiful red satin ribbon.",
    design: "10 premium red soap roses, 7 Ferrero Rocher chocolates in protective round covers, preserved pink baby's breath, luxurious black wrapping and a red satin ribbon.",
    durability: "Long-lasting soap roses and preserved fillers make this a beautiful keepsake. Chocolates are individually protected for a delightful sweet surprise.",
    occasions: "Birthdays, anniversaries, Valentine's Day, Mother's Day, proposals and other special celebrations.",
    care: ["Keep away from water, direct sunlight and excessive heat.", "Store in a cool, dry place to keep the flowers beautiful and the chocolates in good condition."],
    includes: ["10 premium red soap roses", "7 Ferrero Rocher chocolates (each in a protective cover)", "Preserved pink baby's breath", "Black premium wrapping", "Red satin ribbon"],
    size: "35 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["chocolate", "ferrero", "soap rose", "red", "romantic", "valentine"],
  },
  {
    slug: "pink-soap-rose-heart-large",
    sku: "BF-003",
    name: "Pink Soap Rose Heart Large",
    nameZh: "深愛不渝",
    price: 140,
    compareAt: 165,
    categories: ["premium-bouquets", "best-seller", "anniversary-valentine-bouquets", "flowers-for-her"],
    images: ["/products/pink-soap-rose-heart-large/pink-soap-rose-heart-bouquet-kl.webp", "/products/pink-soap-rose-heart-large/pink-rose-heart-bouquet-side-view.webp", "/products/pink-soap-rose-heart-large/pink-rose-heart-size-40x45cm.webp", "/products/pink-soap-rose-heart-large/pink-heart-bouquet-on-table.webp", "/products/pink-soap-rose-heart-large/pink-rose-heart-close-up-details.webp"],
    badge: "Top Seller",
    short: "25 pink and ivory soap roses layered into a heart. Our top-selling bouquet.",
    description: "Our top-selling bouquet. A heart-shaped bouquet of 25 soap roses in 5 layers with preserved baby's breath, wrapped in layered pink paper: an everlasting keepsake that stays beautiful without wilting.",
    design: "Heart-shaped bouquet of 25 pink and ivory soap roses (5 layers) and preserved baby's breath in layered pink wrapping.",
    durability: "An everlasting keepsake that stays fresh and fragrant without wilting.",
    occasions: "Anniversaries, weddings, Valentine's Day, birthdays and Mother's Day.",
    care: ["Keep in a cool, dry place.", "Keep away from sunlight and water."],
    includes: ["25 pink & ivory soap roses in a heart shape", "Preserved baby's breath", "Layered pink wrapping", "Pink organza ribbon"],
    size: "40 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["heart", "romantic", "anniversary", "valentine", "soap rose", "pink", "top selling"],
  },
  {
    slug: "red-soap-rose-heart-large",
    sku: "BF-004",
    name: "Red Soap Rose Heart Large",
    price: 140,
    compareAt: 165,
    categories: ["premium-bouquets", "best-seller", "anniversary-valentine-bouquets", "christmas-new-year-flowers"],
    images: ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-soap-rose-heart-large/red-soap-rose-heart-bouquet-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-soap-rose-heart-large/woman-holding-red-rose-heart-45x50cm.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-soap-rose-heart-large/red-rose-heart-top-view.webp", "/products/red-soap-rose-heart-large/red-rose-heart-product-details.webp"],
    badge: "Top Seller",
    short: "25 red soap roses layered into a heart with caspia. Our top-selling bouquet.",
    description: "Our top-selling bouquet in classic red. A heart-shaped bouquet of 25 red soap roses in 7 layers with preserved caspia, wrapped in layered blush paper and tied with a burgundy ribbon.",
    design: "Heart-shaped bouquet of 25 red soap roses (7 layers) and preserved caspia in layered blush wrapping.",
    durability: "An everlasting keepsake that stays fresh and fragrant without wilting.",
    occasions: "Anniversaries, weddings, Valentine's Day, birthdays and Mother's Day.",
    care: ["Keep in a cool, dry place.", "Keep away from sunlight and water."],
    includes: ["25 red soap roses in a heart shape", "Preserved caspia filler", "Layered blush-pink wrapping", "Burgundy satin ribbon"],
    size: "45 cm wide × 50 cm long",
    instant: true,
    preorder: true,
    tags: ["heart", "romantic", "anniversary", "valentine", "soap rose", "red", "top selling"],
  },
  {
    slug: "white-blue-soap-rose-heart",
    sku: "BF-005",
    name: "White & Blue Soap Rose Heart",
    price: 140,
    compareAt: 165,
    categories: ["premium-bouquets", "birthday-flowers", "graduation-bouquets", "flowers-for-him"],
    images: ["/products/white-blue-soap-rose-heart/blue-and-white-rose-heart-bouquet-kl.webp", "/products/white-blue-soap-rose-heart/white-blue-rose-heart-on-table.webp", "/products/white-blue-soap-rose-heart/white-blue-rose-heart-top-view.webp", "/products/white-blue-soap-rose-heart/white-blue-rose-heart-size-35x45cm.webp"],
    badge: "For Him & Her",
    short: "A heart of white soap roses framed by baby-blue roses, in light-blue wrapping.",
    description: "A beautiful combination of premium white and baby-blue soap roses, complemented by delicate caspia filler. Finished with multi-layered light-blue wrapping and a navy-blue satin ribbon for a sophisticated look. A lovely choice for both men and women.",
    design: "Premium white and baby-blue soap roses with caspia filler, multi-layered light-blue wrapping and a navy-blue satin ribbon.",
    durability: "Premium soap flowers keep their beautiful look for a long time. Unlike fresh flowers, they don't wilt or need water.",
    occasions: "Birthdays, anniversaries, graduations, Valentine's Day, Mother's Day, thank-you gifts and other special celebrations.",
    care: ["Keep away from direct sunlight and excessive heat.", "Avoid contact with water and moisture.", "Do not crush or press the flowers.", "Keep in a cool, dry place."],
    includes: ["White soap roses in a heart shape", "Baby-blue soap roses", "Caspia filler", "Multi-layer light-blue wrapping", "Navy-blue satin ribbon"],
    size: "35 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["blue", "white", "heart", "for him", "men"],
  },
  {
    slug: "blue-noir-for-him",
    sku: "BF-006",
    name: "Blue Noir For Him (Soap)",
    price: 150,
    compareAt: 175,
    categories: ["premium-bouquets", "flowers-for-him"],
    images: ["/products/blue-noir-for-him/blue-and-black-rose-bouquet-for-him.webp", "/products/blue-noir-for-him/blue-noir-bouquet-front-view.webp", "/products/blue-noir-for-him/blue-noir-roses-top-view.webp", "/products/blue-noir-for-him/blue-noir-bouquet-wooden-table.webp", "/products/blue-noir-for-him/blue-noir-bouquet-detail-collage.webp", "/products/blue-noir-for-him/blue-noir-bouquet-studio.webp"],
    badge: "For Him",
    short: "25 blue and black soap roses in sleek black wrapping. A bold gift for him.",
    description: "Bold, elegant and made for him. Twenty-five blue and black soap roses wrapped in premium black paper and tied with a white \"Love is eternal\" ribbon.",
    design: "25 stalks of blue and black soap roses wrapped in premium black paper with a white ribbon.",
    durability: "Long-lasting soap roses that won't wilt.",
    occasions: "Anniversaries, birthdays, Valentine's Day and romantic gifts.",
    care: ["Keep away from direct sunlight and water.", "Keep in a cool, dry place."],
    includes: ["25 blue & black soap roses", "Premium black wrapping", "White \"Love is eternal\" ribbon"],
    instant: true,
    preorder: true,
    tags: ["for him", "men", "boyfriend", "husband", "black", "blue"],
  },
  {
    slug: "graduation-signature",
    sku: "BF-007",
    name: "The Graduation Signature (Soap)",
    price: 150,
    compareAt: 175,
    categories: ["best-seller", "premium-bouquets", "graduation-bouquets"],
    images: ["/products/graduation-signature/sunflower-graduation-bouquet-kl.webp", "/products/graduation-signature/graduation-signature-bouquet-table.webp", "/products/graduation-signature/graduation-bouquet-sunflowers-teddy-front.webp", "/products/graduation-signature/graduation-bouquet-detail-collage.webp", "/products/graduation-signature/graduation-bouquet-size-50x60cm.webp"],
    badge: "Graduation",
    short: "Sunflowers, blue & white roses and a graduation teddy bear. Made for convocation day.",
    description: "Celebrate a student's achievement and encourage their dreams with this sunflower and rose bouquet, complete with a cute graduation teddy bear. Perfect for graduations, exam success and new beginnings: a gift that says Congratulations, Believe in Yourself and Keep Shining!",
    design: "Sunflowers, blue and white soap roses, daisies, a graduation teddy bear and premium blue wrapping.",
    durability: "Long-lasting decorative flowers. Keep dry and away from direct sunlight.",
    occasions: "Graduation, convocation, congratulations, student motivation and best wishes.",
    care: ["Store in a cool, dry place.", "Keep away from direct sunlight.", "Gently remove dust when needed."],
    includes: ["3 sunflowers", "Blue & white soap roses", "Daisies & gerbera", "Graduation teddy bear (cap & gown)", "Wheat stalks & eucalyptus", "Royal-blue premium wrapping", "White organza ribbon"],
    size: "50 cm wide × 60 cm long",
    instant: true,
    preorder: true,
    tags: ["graduation", "convocation", "convo", "konvo", "student", "sunflower", "teddy"],
  },
  {
    slug: "ocean-whisper",
    sku: "BF-008",
    name: "Ocean Whisper (Soap)",
    nameZh: "真诚之美",
    price: 135,
    compareAt: 160,
    categories: ["premium-bouquets", "graduation-bouquets", "flowers-for-him"],
    images: ["/products/ocean-whisper/white-rose-and-orchid-bouquet-kl.webp", "/products/ocean-whisper/ocean-whisper-bouquet-size-35x55cm.webp", "/products/ocean-whisper/ocean-whisper-navy-bouquet-front.webp", "/products/ocean-whisper/ocean-whisper-product-details.webp"],
    short: "White soap roses, orchid and daisies in elegant navy-blue wrapping.",
    description: "Fresh and calm like the ocean. White soap roses, a cymbidium orchid and daisies with soft blue accents, wrapped in textured navy-blue paper. A refined choice for graduations, thank-you gifts and anyone who loves blue.",
    design: "Premium soap roses, orchid, daisies and elegant navy-blue wrapping.",
    durability: "Long-lasting beauty with proper care.",
    occasions: "Birthdays, anniversaries, graduations and appreciation.",
    care: ["Keep dry.", "Keep away from sunlight and heat."],
    includes: ["White soap roses", "White cymbidium orchid", "Daisies", "Blue hydrangea accents", "Anthurium & eucalyptus greenery", "Navy-blue textured wrapping", "White organza ribbon"],
    size: "35 cm wide × 55 cm long",
    instant: true,
    preorder: true,
    tags: ["blue", "navy", "orchid", "for him", "graduation", "thank you"],
  },
  {
    slug: "bestie-blossoms",
    sku: "BF-009",
    name: "Bestie Blossoms (Soap)",
    nameZh: "永恆友誼",
    price: 130,
    compareAt: 150,
    categories: ["premium-bouquets", "birthday-flowers"],
    images: ["/products/bestie-blossoms/best-friend-bouquet-malaysia.webp", "/products/bestie-blossoms/bestie-blossoms-bouquet-table.webp", "/products/bestie-blossoms/bestie-blossoms-roses-orchids-close-up.webp", "/products/bestie-blossoms/bestie-blossoms-detail-collage.webp", "/products/bestie-blossoms/bestie-blossoms-size-40x56cm.webp"],
    badge: "Best Friends",
    short: "Pink soap roses with white orchids and daisies. The perfect gift for your bestie.",
    description: "A sweet thank-you for the friend who is always there. Pink and coral soap roses with white orchids and daisies, golden leaves and soft fillers in elegant pink wrapping.",
    design: "Pink soap roses with white orchids, daisies and elegant premium wrapping.",
    durability: "Long-lasting decorative flowers.",
    occasions: "Best friends, birthdays and thank-you gifts.",
    care: ["Keep away from water, sunlight and humidity."],
    includes: ["Pink & coral soap roses", "White cymbidium orchids", "White daisies", "Golden leaves & caspia fillers", "Pink textured wrapping", "Organza ribbon"],
    size: "40 cm wide × 56 cm long",
    instant: true,
    preorder: true,
    tags: ["friend", "bestie", "thank you", "pink"],
  },
  {
    slug: "orchid-elegance",
    sku: "BF-010",
    name: "Orchid Elegance (Soap)",
    nameZh: "兰花雅韵",
    price: 120,
    compareAt: 140,
    categories: ["premium-bouquets", "birthday-flowers", "flowers-for-her"],
    images: ["/products/orchid-elegance/orchid-and-gerbera-bouquet-kl.webp", "/products/orchid-elegance/orchid-elegance-close-up.webp", "/products/orchid-elegance/orchid-elegance-detail-collage.webp", "/products/orchid-elegance/orchid-elegance-size-50x40cm.webp"],
    short: "Ivory soap roses, white orchids and pink gerberas in soft lavender wrapping.",
    description: "Graceful and cheerful. Handmade ivory soap roses and white orchids meet bright pink gerbera daisies and preserved baby's breath, finished in lavender wrapping with a pink bow.",
    design: "Handmade soap roses, white orchids, pink gerberas and daisies, with preserved baby's breath and premium wrapping.",
    durability: "Long-lasting flowers.",
    occasions: "Birthdays, anniversaries, romantic gifts and special celebrations.",
    care: ["Keep away from water, direct sunlight and humidity."],
    includes: ["Ivory soap roses", "White cymbidium orchids", "Pink gerbera daisies", "White daisies", "Preserved baby's breath & eucalyptus", "Lavender textured wrapping", "Pink satin & organza bow"],
    size: "50 cm wide × 40 cm long",
    instant: true,
    preorder: true,
    tags: ["orchid", "gerbera", "pink", "lavender"],
  },
  // ---------- Imported from the Grab store (website price = Grab price − 6%) ----------
  {
    slug: "pink-white-rose-heart-large",
    sku: "BF-011",
    name: "Pink & White Roses Heart Large",
    price: 159,
    compareAt: 185,
    categories: ["premium-bouquets", "best-seller", "anniversary-valentine-bouquets", "flowers-for-her"],
    images: ["/products/pink-white-rose-heart-large/pink-and-white-rose-heart-bouquet-top.webp", "/products/pink-white-rose-heart-large/woman-holding-pink-white-rose-heart.webp", "/products/pink-white-rose-heart-large/pink-white-heart-bouquet-organza-bow.webp", "/products/pink-white-rose-heart-large/pink-white-rose-heart-size-40x45cm.webp"],
    badge: "Top Seller",
    short: "25 pink and white soap roses shaped into a heart, framed with magenta baby's breath.",
    description: "One of our top-selling bouquets. Twenty-five pink and white soap roses are set into a full heart, framed with magenta baby's breath and wrapped in soft layered pink paper. It looks fresh for months and never wilts.",
    design: "Heart-shaped bouquet of 25 pink and white soap roses and preserved baby's breath in layered pink wrapping with an organza ribbon.",
    durability: "An everlasting keepsake that stays fresh and fragrant without wilting.",
    occasions: "Anniversaries, weddings, Valentine's Day, birthdays and Mother's Day.",
    care: ["Keep in a cool, dry place.", "Keep away from sunlight and water."],
    includes: ["25 pink & white soap roses in a heart shape", "Preserved magenta baby's breath", "Layered pink wrapping", "Pink organza ribbon"],
    size: "40 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["heart", "romantic", "anniversary", "valentine", "soap rose", "pink", "white", "top selling"],
  },
  {
    slug: "dark-obsession",
    sku: "BF-012",
    name: "Dark Obsession (Soap)",
    nameZh: "深情迷戀",
    price: 102,
    compareAt: 115,
    categories: ["premium-bouquets", "flowers-for-him"],
    images: ["/products/dark-obsession/black-soap-rose-bouquet-dark-obsession.webp", "/products/dark-obsession/woman-holding-black-rose-bouquet.webp", "/products/dark-obsession/black-roses-caspia-top-view.webp", "/products/dark-obsession/dark-obsession-detail-collage.webp"],
    badge: "Bold & Mysterious",
    short: "10 black soap roses with preserved caspia in grey and black mesh wrapping.",
    description: "For a love that runs deep. Ten black soap roses with sprigs of preserved caspia, wrapped in soft grey paper and black mesh. It stands for mystery, intense passion and devotion, and it is a striking gift that no one forgets.",
    design: "10 black soap roses paired with preserved caspia flowers, grey paper and black mesh wrapping, finished with a black ribbon.",
    durability: "Long-lasting decorative flowers that need no watering.",
    occasions: "Anniversaries, birthdays and romantic surprises.",
    care: ["Keep away from direct sunlight and moisture.", "Do not water.", "Gently remove dust when needed."],
    includes: ["10 black soap roses", "Preserved caspia", "Grey & black mesh premium wrapping", "Black ribbon"],
    instant: true,
    preorder: true,
    tags: ["black", "soap rose", "romantic", "for him", "unique"],
  },
  {
    slug: "pinky-promise",
    sku: "BF-013",
    name: "Pinky Promise (Soap)",
    nameZh: "友誼之約",
    price: 102,
    compareAt: 115,
    categories: ["best-seller", "birthday-flowers"],
    images: ["/products/pinky-promise/pinky-promise-pink-rose-daisy-bouquet.webp", "/products/pinky-promise/pink-roses-daisies-caspia-top-view.webp", "/products/pinky-promise/pinky-promise-bouquet-table.webp", "/products/pinky-promise/pinky-promise-size-30x45cm.webp"],
    badge: "Friendship Gift",
    short: "10 blush-pink soap roses with daisies and pink caspia in soft pink wrapping.",
    description: "A promise to always cherish each other. Ten blush-pink soap roses with white daisies, pink caspia and bunny-tail grass, wrapped in soft pink paper with a pink ribbon. A sweet gift for a best friend, a sister or anyone who has your back.",
    design: "10 blush-pink soap roses with white daisies, pink caspia and dried bunny tails in pink premium wrapping.",
    durability: "Soap flowers last much longer than fresh flowers with proper care.",
    occasions: "Best friends, birthdays, friendship gifts, appreciation and surprises.",
    care: ["Keep away from water, direct sunlight and humid places."],
    includes: ["10 premium pink soap roses", "White daisies", "Pink caspia filler", "Premium pink wrapping", "Pink ribbon"],
    size: "30 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["friendship", "bestie", "pink", "soap rose", "daisy"],
  },
  {
    slug: "365-days-of-love",
    sku: "BF-014",
    name: "365 Days of Love (Soap)",
    nameZh: "愛意與日俱增",
    price: 102,
    compareAt: 115,
    categories: ["best-seller", "anniversary-valentine-bouquets", "christmas-new-year-flowers"],
    images: ["/products/365-days-of-love/12-red-roses-bouquet-top-view.webp", "/products/365-days-of-love/365-days-of-love-bouquet-table.webp", "/products/365-days-of-love/365-days-of-love-detail-collage.webp"],
    badge: "Classic Romance",
    short: "12 red soap roses (one for every month) in white paper and black mesh.",
    description: "Twelve roses for loving someone through all twelve months of the year. Vibrant red soap roses with fresh-looking greenery, wrapped in white paper and sheer black mesh, tied with a lettered ribbon. A classic romantic gift that stays beautiful all year.",
    design: "12 red soap roses with filler greenery in white paper and sheer black mesh, finished with an inscribed ribbon.",
    durability: "Long-lasting decorative flowers that need no watering.",
    occasions: "Anniversaries, proposals, Valentine's Day and romantic surprises.",
    care: ["Keep away from direct sunlight and moisture.", "Do not water."],
    includes: ["12 red soap roses", "Filler greenery", "White paper & black mesh wrapping", "Inscribed ribbon"],
    instant: true,
    preorder: true,
    tags: ["red", "romantic", "valentine", "anniversary", "soap rose", "12 roses"],
  },
  {
    slug: "kitkat-pink-roses",
    sku: "BF-015",
    name: "KitKat Pink Roses",
    price: 102,
    compareAt: 115,
    categories: ["chocolate-flower-bouquets", "birthday-flowers", "christmas-new-year-flowers"],
    images: ["/products/kitkat-pink-roses/kitkat-flower-bouquet-pink-roses.webp", "/products/kitkat-pink-roses/kitkat-bouquet-close-up.webp", "/products/kitkat-pink-roses/kitkat-pink-roses-product-details.webp"],
    badge: "Sweet Treat",
    short: "Pink soap roses and KitKat chocolates in modern pink wrapping.",
    description: "Flowers and chocolate in one bouquet. Pink soap roses sit beneath a crown of KitKat bars, with purple baby's breath, caspia and bunny tails, all wrapped in modern pink paper with a ribbon. Fun for birthdays, a sweet way to say sorry, or a surprise on any day.",
    design: "Pink soap roses with KitKat chocolates, purple baby's breath, caspia and bunny-tail grass in pink premium wrapping.",
    durability: "The soap roses last for months. Chocolates are best enjoyed within a few weeks.",
    occasions: "Birthdays, anniversaries, celebrations, apologies and everyday surprises.",
    care: ["Keep away from direct sunlight and heat so the chocolate does not melt.", "Keep the flowers dry.", "Store in a cool place."],
    includes: ["Pink soap roses", "KitKat chocolates", "Purple baby's breath & caspia", "Premium pink wrapping", "Satin ribbon"],
    instant: true,
    preorder: true,
    tags: ["chocolate", "kitkat", "pink", "soap rose", "birthday", "sorry"],
  },
  {
    slug: "graduates-sunshine",
    sku: "BF-016",
    name: "Graduate's Sunshine",
    price: 93,
    compareAt: 105,
    categories: ["below-100", "graduation-bouquets"],
    images: ["/products/graduates-sunshine/graduation-teddy-bear-bouquet.webp", "/products/graduates-sunshine/graduates-sunshine-top-view.webp", "/products/graduates-sunshine/graduates-sunshine-detail-collage.webp"],
    badge: "Graduation",
    short: "3 sunflower soap flowers, blue hydrangea and a teddy in a graduation cap.",
    description: "Celebrate their big day. Three bright sunflower soap flowers, blue hydrangea and preserved caspia, with a little teddy bear in a graduation cap, wrapped in blue paper with a champagne ribbon. A cheerful keepsake they can keep long after the ceremony.",
    design: "3 sunflower soap flowers, preserved caspia and blue hydrangeas with a graduation teddy bear in blue wrapping.",
    durability: "Long-lasting keepsake that stays fresh indefinitely.",
    occasions: "Graduations and academic milestones.",
    care: ["Do not add water.", "Avoid direct sunlight."],
    includes: ["3 sunflower soap flowers", "Graduation teddy bear", "Blue hydrangeas", "Preserved caspia", "Blue wrapping & ribbon"],
    instant: true,
    preorder: true,
    tags: ["graduation", "sunflower", "teddy bear", "blue", "convocation"],
  },
  {
    slug: "hearts-desire",
    sku: "BF-017",
    name: "Heart's Desire",
    nameZh: "顺心如意",
    price: 93,
    compareAt: 105,
    categories: ["best-seller", "below-100", "anniversary-valentine-bouquets", "flowers-for-her"],
    images: ["/products/hearts-desire/hearts-desire-6-red-roses-bouquet.webp", "/products/hearts-desire/6-red-roses-pink-babys-breath-top.webp", "/products/hearts-desire/hearts-desire-detail-collage.webp", "/products/hearts-desire/hearts-desire-red-rose-close-ups.webp"],
    short: "6 red soap roses with pink baby's breath in cream wrapping and a burgundy bow.",
    description: "Inspired by the blessing Shùn Xīn Rú Yì: harmony, peace of mind and lasting devotion. Six red soap roses with pink baby's breath, wrapped in soft white and matte cream paper with a burgundy satin bow.",
    design: "6 red soap roses with pink baby's breath in white and cream wrapping, finished with a burgundy satin bow.",
    durability: "Everlasting roses that keep their colour and shape without wilting.",
    occasions: "Anniversaries, Valentine's Day, proposals, birthday blessings and saying sorry.",
    care: ["Keep in a cool, dry place.", "Keep away from water and direct sunlight."],
    includes: ["6 red soap roses", "Pink baby's breath", "White & cream wrapping", "Burgundy satin bow"],
    instant: true,
    preorder: true,
    tags: ["red", "romantic", "sorry", "soap rose", "blessing"],
  },
  {
    slug: "midnight-romance",
    sku: "BF-018",
    name: "Midnight Romance",
    price: 93,
    compareAt: 105,
    categories: ["below-100", "anniversary-valentine-bouquets", "flowers-for-him"],
    images: ["/products/midnight-romance/midnight-romance-18-white-roses.webp", "/products/midnight-romance/white-rose-bouquet-black-wrap-cafe.webp"],
    short: "18 white soap roses in black wrapping with \"Everyday I Love You\" lettering.",
    description: "Say it every day. Eighteen white soap roses sit in sleek black wrapping printed with \"Everyday I Love You\". The black and white look is clean and elegant, and the roses stay perfect long after the date night is over.",
    design: "18 white soap roses in black packaging with romantic lettering and a ribbon.",
    durability: "Long-lasting keepsake that stays fresh indefinitely.",
    occasions: "Anniversaries, birthdays and Valentine's Day.",
    care: ["Do not add water.", "Avoid direct sunlight."],
    includes: ["18 white soap roses", "Black lettered wrapping", "Ribbon"],
    instant: true,
    preorder: true,
    tags: ["white", "black", "romantic", "anniversary", "soap rose", "i love you"],
  },
  {
    slug: "everlasting-stem",
    sku: "BF-019",
    name: "Everlasting Stem",
    price: 93,
    compareAt: 105,
    categories: ["crochet-bouquets", "below-100", "flowers-for-her"],
    images: ["/products/everlasting-stem/red-carnation-pink-rose-bouquet.webp", "/products/everlasting-stem/everlasting-stem-bouquet-table.webp", "/products/everlasting-stem/everlasting-stem-carnations-close-up.webp"],
    short: "Red carnations and pink roses with magenta baby's breath in blush-pink wrapping.",
    description: "A warm mix of red carnations and pink roses with bright magenta baby's breath, bunny tails and greenery, wrapped in blush-pink paper with a satin ribbon. A lovely all-round gift, and a favourite for Mother's Day.",
    design: "Red carnation and pink rose flowers, preserved baby's breath and decorative greenery in blush-pink wrapping with a satin ribbon.",
    durability: "Long-lasting decorative flowers that keep their beauty with proper care.",
    occasions: "Birthdays, anniversaries, Valentine's Day, graduations, Mother's Day and surprises.",
    care: ["Keep away from water, direct sunlight and humidity.", "Store in a cool, dry place."],
    includes: ["Red carnations", "Pink roses", "Preserved baby's breath", "Decorative greenery", "Blush-pink wrapping & satin ribbon"],
    instant: true,
    preorder: true,
    tags: ["carnation", "mother's day", "pink", "red"],
  },
  {
    slug: "pink-pearl-whisper",
    sku: "BF-020",
    name: "Pink Pearl Whisper (Soap)",
    nameZh: "佳意真情",
    price: 84,
    compareAt: 95,
    categories: ["below-100", "graduation-bouquets", "flowers-for-her"],
    images: ["/products/pink-pearl-whisper/pink-pearl-whisper-thank-you-bouquet.webp", "/products/pink-pearl-whisper/pink-pearl-whisper-table.webp", "/products/pink-pearl-whisper/8-pink-white-roses-top-view.webp", "/products/pink-pearl-whisper/pink-pearl-whisper-detail-collage.webp"],
    short: "8 pink and white soap roses with fuchsia baby's breath in sky-blue wrapping.",
    description: "A gift of sincere thanks and encouragement, with lucky number 8 for prosperity. Eight pink and white soap roses with fuchsia baby's breath, wrapped in sky-blue paper and a shimmering organza bow. Warm, never too romantic.",
    design: "8 premium pink and white soap roses with fuchsia baby's breath, sky-blue wrapping and an organza bow.",
    durability: "High-quality soap flowers and preserved fillers that never wilt.",
    occasions: "Thank-you gifts, work milestones, graduations and friendships.",
    care: ["Keep dry and out of direct sunlight.", "Do not water."],
    includes: ["8 pink & white soap roses", "Fuchsia baby's breath", "Sky-blue wrapping", "Organza bow"],
    instant: true,
    preorder: true,
    tags: ["thank you", "friendship", "pink", "blue", "soap rose", "colleague"],
  },
  {
    slug: "heavenly-blue",
    sku: "BF-021",
    name: "Heavenly Blue (Soap)",
    price: 71,
    compareAt: 80,
    categories: ["below-100", "birthday-flowers", "graduation-bouquets", "flowers-for-him"],
    images: ["/products/heavenly-blue/heavenly-blue-rose-daisy-bouquet.webp", "/products/heavenly-blue/heavenly-blue-bouquet-table.webp", "/products/heavenly-blue/blue-white-roses-daisies-close-up.webp", "/products/heavenly-blue/heavenly-blue-size-30x45cm.webp"],
    short: "4 blue and 3 white soap roses with daisies in royal-blue wrapping.",
    description: "Calm and fresh like the sky. Four blue and three white soap roses with daisies and caspia, wrapped in royal-blue paper with a speckled sheet and a white satin ribbon.",
    design: "3 white soap roses, 4 blue soap roses and 3 daisies with caspia filler, blue premium wrapping and a white satin ribbon.",
    durability: "Long-lasting soap flowers that keep their beauty with proper care.",
    occasions: "Birthdays, anniversaries, graduations and celebrations.",
    care: ["Keep away from direct sunlight and moisture.", "Do not spray with water or perfume.", "Avoid crushing the petals.", "Display in a cool, dry place."],
    includes: ["3 white soap roses", "4 blue soap roses", "3 daisies", "Caspia filler", "Blue premium wrapping & white ribbon"],
    size: "30 cm wide × 45 cm long",
    instant: true,
    preorder: true,
    tags: ["blue", "white", "daisy", "soap rose", "for him", "graduation"],
  },
  {
    slug: "pink-charm",
    sku: "BF-022",
    name: "Pink Charm",
    price: 65,
    compareAt: 75,
    categories: ["below-100", "birthday-flowers"],
    images: ["/products/pink-charm/pink-charm-small-rose-bouquet.webp", "/products/pink-charm/woman-holding-pink-charm-bouquet.webp", "/products/pink-charm/pink-charm-front-view.webp", "/products/pink-charm/pink-charm-product-details.webp"],
    short: "3 white and 3 pink soap roses with daisies and caspia in white wrapping.",
    description: "Small and sweet. Three white and three pink soap roses with daisies and pink caspia, wrapped in clean white paper and tied with a pink satin ribbon. An easy, pretty gift for any occasion.",
    design: "3 white soap roses, 3 pink soap roses, daisies and caspia filler in white wrapping with a pink satin ribbon.",
    durability: "Long-lasting soap flowers that keep their beauty with proper care.",
    occasions: "Birthdays, anniversaries, graduations and surprises.",
    care: ["Keep away from direct sunlight and moisture.", "Do not spray with water or perfume.", "Avoid crushing the petals.", "Store in a cool, dry place."],
    includes: ["3 white soap roses", "3 pink soap roses", "Daisies", "Caspia filler", "White wrapping & pink ribbon"],
    instant: true,
    preorder: true,
    tags: ["pink", "white", "daisy", "soap rose", "small", "budget"],
  },
  {
    slug: "forever-yours",
    sku: "BF-023",
    name: "Forever Yours (Soap)",
    price: 65,
    compareAt: 75,
    categories: ["below-100", "anniversary-valentine-bouquets", "christmas-new-year-flowers"],
    images: ["/products/forever-yours/forever-yours-red-white-rose-bouquet.webp", "/products/forever-yours/woman-holding-forever-yours-bouquet.webp", "/products/forever-yours/forever-yours-black-lace-wrapping.webp", "/products/forever-yours/forever-yours-detail-collage.webp"],
    short: "Red and white soap roses with baby's breath in elegant black wrapping.",
    description: "Classic red and white soap roses with bright baby's breath, wrapped in elegant black lace paper with a white ribbon. Romantic, bold and great value.",
    design: "Red and white soap roses with baby's breath in black wrapping.",
    durability: "Long-lasting beauty, perfect as a keepsake.",
    occasions: "Birthdays, anniversaries and romantic gifts.",
    care: ["Keep dry and away from direct sunlight."],
    includes: ["Red & white soap roses", "Baby's breath", "Black lace wrapping", "White ribbon"],
    instant: true,
    preorder: true,
    tags: ["red", "white", "black", "romantic", "soap rose", "budget"],
  },
  {
    slug: "red-rose-gift-box",
    sku: "BF-024",
    name: "Red Rose Gift Box with Light",
    price: 65,
    compareAt: 75,
    categories: ["flower-gift-box", "below-100", "birthday-flowers", "anniversary-valentine-bouquets", "christmas-new-year-flowers"],
    images: ["/products/red-rose-gift-box/red-rose-led-gift-box.webp", "/products/red-rose-gift-box/red-rose-gift-box-lights-on.webp", "/products/red-rose-gift-box/red-rose-gift-box-close-up.webp", "/products/red-rose-gift-box/red-rose-gift-box-size-15x30cm.webp"],
    badge: "Glows",
    short: "3 red soap roses and 5 daisies in a clear box with built-in LED lights.",
    description: "A gift that glows. Three red soap roses and five soap daisies with caspia, set in a clear carry box with warm LED lights (3 light modes and an on/off button). Pretty on a desk or bedside table, day or night.",
    design: "3 red soap roses, 5 soap daisies and preserved caspia, wrapped with a red ribbon inside a clear protective box with LED lights.",
    durability: "Long-lasting soap flowers. The lights use a replaceable battery.",
    occasions: "Birthdays, anniversaries, Valentine's Day and Mother's Day.",
    care: ["Keep away from water and direct sunlight.", "Switch the lights off when not in use to save the battery."],
    includes: ["3 red soap roses", "5 soap daisies", "Preserved caspia", "Clear gift box with handle", "LED lights (3 modes, replaceable battery)"],
    size: "15 cm wide × 30 cm tall",
    instant: true,
    preorder: true,
    tags: ["gift box", "light", "led", "red", "soap rose", "small"],
  },
  {
    slug: "pink-gift-box",
    sku: "BF-025",
    name: "Pink Gift Box",
    price: 65,
    compareAt: 75,
    categories: ["flower-gift-box", "below-100", "flowers-for-her", "christmas-new-year-flowers"],
    images: ["/products/pink-gift-box/pink-rose-gift-box.webp", "/products/pink-gift-box/woman-holding-pink-rose-gift-box.webp", "/products/pink-gift-box/pink-gift-box-size-15x30cm.webp"],
    short: "3 pink soap roses and 2 daisies in a clear carry box.",
    description: "Three pink soap roses with two soap daisies, baby's breath and bunny tails, wrapped in blue and pink and set in a clear carry box with a handle. Ready to give, easy to display.",
    design: "3 pink soap roses, 2 soap daisies and preserved baby's breath with a pink ribbon inside a clear protective box.",
    durability: "A long-lasting gift made to be treasured.",
    occasions: "Birthdays, anniversaries, Valentine's Day and Mother's Day.",
    care: ["Keep away from water and direct sunlight."],
    includes: ["3 pink soap roses", "2 soap daisies", "Preserved baby's breath", "Clear gift box with handle", "Pink ribbon"],
    size: "15 cm wide × 30 cm tall",
    instant: true,
    preorder: true,
    tags: ["gift box", "pink", "soap rose", "small"],
  },
  {
    slug: "crochet-pink-paradise",
    sku: "BF-026",
    name: "Crochet Pink Paradise",
    nameZh: "手工钩织",
    price: 136,
    compareAt: 155,
    categories: ["crochet-bouquets", "birthday-flowers", "flowers-for-her"],
    images: ["/products/crochet-pink-paradise/crochet-pink-paradise-bouquet-kl.webp", "/products/crochet-pink-paradise/crochet-pink-paradise-top-view.webp", "/products/crochet-pink-paradise/crochet-flower-bouquet-held-pink-wrapping.webp", "/products/crochet-pink-paradise/crochet-pink-paradise-bouquet-gift.webp"],
    badge: "Handmade",
    short: "Hand-crocheted roses and daisies with a cute bunny doll in pink wrapping.",
    description: "Every flower is crocheted by hand. A large crochet rose and bright crochet daisies sit around a cute bunny doll, with dried bunny tails, premium pink wrapping and an organza ribbon. It never wilts and makes a sweet keepsake.",
    design: "Handmade crochet rose and daisies with a bunny plush, dried bunny tails, premium pink wrapping and an elegant ribbon.",
    durability: "Long-lasting flowers that stay beautiful without watering.",
    occasions: "Birthdays, anniversaries, Valentine's Day, friendship and surprises.",
    care: ["Keep away from water, direct sunlight and dust.", "Handle gently."],
    includes: ["Handmade crochet rose & daisies", "Bunny doll", "Dried bunny tails", "Premium pink wrapping", "Organza ribbon"],
    size: "40 cm wide × 55 cm long",
    instant: true,
    preorder: true,
    tags: ["crochet", "handmade", "bunny", "pink", "doll", "knitted"],
  },
  {
    slug: "chenille-stem-flowers",
    sku: "BF-027",
    name: "Chenille Stem Flowers",
    price: 93,
    compareAt: 105,
    categories: ["crochet-bouquets", "below-100", "birthday-flowers", "graduation-bouquets"],
    images: ["/products/chenille-stem-flowers/chenille-stem-flower-bouquet.webp", "/products/chenille-stem-flowers/orange-pipe-cleaner-bouquet-table.webp", "/products/chenille-stem-flowers/chenille-flowers-top-view.webp"],
    badge: "Handmade",
    short: "Handmade orange and white pipe-cleaner flowers in baby-blue wrapping.",
    description: "Handmade from soft chenille stems. Bright orange and white flowers with green foliage, wrapped in baby-blue paper and finished with a champagne-gold bow. Cheerful, unique and lasting.",
    design: "Orange and white handmade chenille flowers with green foliage in baby-blue wrapping and a champagne-gold satin bow.",
    durability: "Long-lasting decorative flowers that keep their beauty with proper care.",
    occasions: "Birthdays, anniversaries, graduations, thank-you gifts and surprises.",
    care: ["Keep away from water, direct sunlight and humidity.", "Gently remove dust when needed."],
    includes: ["Handmade chenille flowers", "Green foliage", "Baby-blue wrapping", "Champagne-gold bow"],
    instant: true,
    preorder: true,
    tags: ["handmade", "chenille", "pipe cleaner", "orange", "blue"],
  },
  {
    slug: "52-roses-heart",
    sku: "BF-028",
    name: "52 Roses Heart (Pre-order)",
    price: 375,
    compareAt: 430,
    categories: ["pre-order", "anniversary-valentine-bouquets"],
    images: ["/products/52-roses-heart/52-roses-heart-pink-orchids.webp", "/products/52-roses-heart/52-roses-heart-doll-toppers.webp"],
    badge: "Pre-order",
    short: "A grand heart of 52 soap roses. Choose your colours and design. 24–48 hours.",
    description: "A showstopper for the biggest moments. Fifty-two soap roses are set into a large standing heart, and you choose the colours and the details (orchids, a ribbon, a topper or small dolls). Made to order in 24–48 hours. After ordering, message us on WhatsApp to plan your design.",
    design: "Large heart arrangement of 52 soap roses. Colours, accents and topper can be chosen by you.",
    durability: "Soap roses last for months and never wilt.",
    occasions: "Proposals, anniversaries, weddings, Valentine's Day and big celebrations.",
    care: ["Keep in a cool, dry place.", "Keep away from water and direct sunlight."],
    includes: ["52 soap roses in a heart shape", "Your choice of colours and accents", "Ribbon finish"],
    instant: false,
    preorder: true,
    tags: ["heart", "52 roses", "proposal", "anniversary", "grand", "custom"],
  },
  {
    slug: "99-roses-heart",
    sku: "BF-029",
    name: "99 Roses Heart (Pre-order)",
    price: 544,
    compareAt: 625,
    categories: ["pre-order", "anniversary-valentine-bouquets"],
    images: ["/products/99-roses-heart/99-roses-heart-soap-roses.webp"],
    badge: "Pre-order",
    short: "Our grandest heart: 99 soap roses, made to your design. 24–48 hours.",
    description: "Ninety-nine roses mean forever. Our grandest piece is a full heart of 99 soap roses, made to your chosen colours and design. Made to order in at least 24–48 hours. After ordering, message us on WhatsApp so we can plan it together.",
    design: "Grand heart of 99 soap roses with accents and ribbon. Colours and details can be chosen by you.",
    durability: "Soap roses last for months and never wilt.",
    occasions: "Proposals, anniversaries, weddings and once-in-a-lifetime moments.",
    care: ["Keep in a cool, dry place.", "Keep away from water and direct sunlight."],
    includes: ["99 soap roses in a heart shape", "Your choice of colours and accents", "Ribbon finish"],
    instant: false,
    preorder: true,
    tags: ["heart", "99 roses", "proposal", "anniversary", "grand", "custom"],
  },
  // New on 19 Nov 2026 (from the GrabMart store). Photos live in the site photo storage.
  {"slug": "blue-serenity", "sku": "BF-031", "name": "Blue Serenity (Soap)", "nameZh": "願你屬於我", "price": 102, "compareAt": 115, "categories": ["best-seller", "birthday-flowers", "graduation-bouquets", "flowers-for-him"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-serenity/blue-serenity-soap-rose-bouquet-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-serenity/baby-blue-soap-roses-navy-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-serenity/blue-serenity-bouquet-details.webp"], "badge": "New Arrival", "short": "Baby-blue and dusty-blue soap roses with soft greenery, premium wrapping and a navy satin ribbon.", "description": "A calm, peaceful bouquet that says \"I'm here for you.\" Baby-blue and dusty-blue soap roses sit with delicate greenery, wrapped in premium paper and tied with a navy satin ribbon. Blue stands for loyalty and sincerity, so it suits a partner, a best friend or a proud graduate.", "design": "Baby-blue and dusty-blue soap roses with delicate greenery, premium wrapping and a navy satin ribbon.", "durability": "Soap flowers keep their colour and shape for months without water.", "occasions": "Birthdays, anniversaries, friendship, graduation and special surprises.", "care": ["Keep dry and away from direct sunlight.", "Do not add water."], "includes": ["Baby-blue soap roses", "Dusty-blue soap roses", "Delicate greenery", "Premium wrapping", "Navy satin ribbon"], "instant": true, "preorder": true, "tags": ["blue", "soap rose", "friendship", "graduation", "for him", "new"]},
  {"slug": "red-black-imperial", "sku": "BF-032", "name": "The Red & Black Imperial (Soap)", "price": 140, "compareAt": 165, "categories": ["best-seller", "premium-bouquets", "anniversary-valentine-bouquets", "birthday-flowers", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-black-imperial/red-and-black-rose-bouquet-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-black-imperial/red-black-imperial-gold-heart-wrapping.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-black-imperial/red-black-soap-roses-close-up.webp"], "badge": "New Arrival", "short": "Red and black soap roses in black paper with gold heart accents and an elegant ribbon. Bold and romantic.", "description": "A bold way to say \"I'm thinking of you.\" Premium red and black soap roses are hand-arranged in sophisticated black paper with delicate gold heart accents and an elegant ribbon. It suits a partner with a classy, dramatic style.", "design": "Premium red and black soap roses in black heart-patterned wrapping with gold heart accents and an elegant ribbon finish.", "durability": "Soap roses keep their deep colours for months without water.", "occasions": "Anniversaries, birthdays, Valentine's Day, romantic dates and special celebrations.", "care": ["Keep away from water, direct sunlight and humid places."], "includes": ["Red soap roses", "Black soap roses", "Black wrapping with gold heart accents", "Elegant ribbon", "Hand-arranged, ready to gift"], "instant": true, "preorder": true, "tags": ["red", "black", "romantic", "anniversary", "valentine", "luxury", "new"]},
  {"slug": "royal-pearl", "sku": "BF-033", "name": "The Royal Pearl (Soap)", "price": 102, "compareAt": 115, "categories": ["best-seller", "anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/royal-pearl/white-soap-rose-bouquet-royal-pearl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/royal-pearl/royal-pearl-love-is-eternal-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/royal-pearl/10-white-soap-roses-light-blue-wrap.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/royal-pearl/royal-pearl-bouquet-details.webp"], "badge": "New Arrival", "short": "10 pure white soap roses with green fillers in light blue wrapping, tied with a gold-printed \"Love is Eternal\" ribbon.", "description": "Pure and timeless, like a string of pearls. Ten pure white soap roses with green accent fillers sit in an elegant light blue wrap, tied with a gold-printed \"Love is Eternal\" ribbon. A graceful pick for a birthday, an anniversary or even a proposal.", "design": "10 pure white soap roses with green accent fillers in light blue wrapping, tied with a gold-printed \"Love is Eternal\" ribbon.", "durability": "An everlasting soap flower keepsake that stays beautiful without wilting.", "occasions": "Birthdays, anniversaries, proposals and romantic surprises.", "care": ["Do not add water.", "Store in a cool, dry place away from direct sunlight."], "includes": ["10 pure white soap roses", "Green accent fillers", "Light blue wrapping", "Gold-printed \"Love is Eternal\" ribbon"], "instant": true, "preorder": true, "tags": ["white", "soap rose", "proposal", "anniversary", "elegant", "new"]},
  {"slug": "golden-dreams-graduation-bouquet", "sku": "BF-034", "name": "Golden Dreams Graduation Bouquet (Soap)", "price": 71, "compareAt": 80, "categories": ["graduation-bouquets", "below-100"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/golden-dreams-graduation-bouquet/sunflower-graduation-bouquet-teddy-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/golden-dreams-graduation-bouquet/golden-dreams-sunflowers-soap-roses.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/golden-dreams-graduation-bouquet/graduation-teddy-bear-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/golden-dreams-graduation-bouquet/golden-dreams-size-35x45cm.webp"], "badge": "New Arrival", "short": "3 soap sunflowers, 3 soap roses, caspia and a little graduation teddy in multi-layer wrapping. Big smiles under RM100.", "description": "Celebrate a new chapter with Golden Dreams. Three soap sunflowers and three soap roses sit with caspia fillers and an adorable graduation teddy bear, wrapped in premium multi-layer paper with a satin ribbon. Sunflowers mean happiness and positivity, the perfect send-off for a graduate.", "design": "3 premium soap sunflowers, 3 premium soap roses, decorative caspia fillers and 1 graduation teddy bear in premium multi-layer wrapping with a satin ribbon.", "durability": "Premium soap flowers keep their look for a long time, a lasting keepsake of a special milestone.", "occasions": "Graduation ceremonies, university and college graduates, congratulations and best wishes.", "care": ["Keep dry and away from direct sunlight."], "includes": ["3 premium soap sunflowers", "3 premium soap roses", "Decorative caspia fillers", "1 graduation teddy bear", "Premium multi-layer wrapping", "Elegant satin ribbon"], "size": "35 cm wide × 45 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "sunflower", "teddy", "budget", "new"]},
  {"slug": "blue-dreams-graduation-bouquet", "sku": "BF-035", "name": "Blue Dreams Graduation Bouquet (Soap)", "price": 93, "compareAt": 105, "categories": ["graduation-bouquets", "below-100", "flowers-for-him"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-dreams-graduation-bouquet/blue-rose-sunflower-graduation-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-dreams-graduation-bouquet/blue-dreams-graduation-teddy.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-dreams-graduation-bouquet/blue-dreams-sunflowers-daisies.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-dreams-graduation-bouquet/blue-dreams-size-30x50cm.webp"], "badge": "New Arrival", "short": "3 yellow soap sunflowers, 5 blue roses, 3 white daisies and a graduation teddy in blue and white wrapping.", "description": "Celebrate hard work and new beginnings with Blue Dreams. Three yellow soap sunflowers, five blue roses and three white daisies sit with caspia and a cute graduation teddy in a cap. Blue and white wrapping and a navy satin ribbon give it a smart, proud look.", "design": "3 yellow soap sunflowers, 5 blue soap roses, 3 white daisy soap flowers, caspia fillers and 1 graduation teddy bear in 2-colour blue and white wrapping with a navy satin ribbon.", "durability": "Long-lasting decorative soap flowers that keep their colour well beyond convo day.", "occasions": "Graduation, convocation, exam success and congratulations.", "care": ["Keep dry and away from direct sunlight."], "includes": ["3 yellow soap sunflowers", "5 blue soap roses", "3 white daisy soap flowers", "Caspia fillers", "1 graduation teddy bear with cap", "Blue and white wrapping", "Navy satin ribbon"], "size": "30 cm wide × 50 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "blue", "sunflower", "teddy", "for him", "new"]},
  {"slug": "a-new-beginning-graduation-bouquet", "sku": "BF-036", "name": "A New Beginning Graduation Bouquet (Soap)", "price": 117, "compareAt": 135, "categories": ["graduation-bouquets", "premium-bouquets", "flowers-for-him"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/a-new-beginning-graduation-bouquet/black-rose-sunflower-graduation-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/a-new-beginning-graduation-bouquet/a-new-beginning-graduation-teddy.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/a-new-beginning-graduation-bouquet/black-roses-sunflowers-daisies.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/a-new-beginning-graduation-bouquet/a-new-beginning-size-40x50cm.webp"], "badge": "New Arrival", "short": "3 soap sunflowers, 6 black roses, white daisies, pink caspia and a graduation teddy in black wrapping with a champagne ribbon.", "description": "Hard work deserves a bouquet with presence. A New Beginning pairs three soap sunflowers with six elegant black roses, three white daisies and pink caspia, plus an adorable graduation teddy. Premium black wrapping and a champagne satin ribbon make it our most stylish convo design.", "design": "3 premium soap sunflowers, 6 premium black soap roses, 3 white daisy soap flowers, pink caspia fillers and 1 graduation teddy bear in premium black wrapping with a champagne satin ribbon.", "durability": "Long-lasting decorative soap flowers made to keep their look as a graduation keepsake.", "occasions": "Graduation, convocation, new jobs and big achievements.", "care": ["Keep dry and away from direct sunlight."], "includes": ["3 premium soap sunflowers", "6 premium black soap roses", "3 white daisy soap flowers", "Pink caspia fillers", "1 graduation teddy bear with cap", "Premium black wrapping", "Champagne satin ribbon"], "size": "40 cm wide × 50 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "black rose", "sunflower", "teddy", "premium", "new"]},
  {"slug": "blue-white-25-roses-premium", "sku": "BF-037", "name": "Blue & White 25 Roses Premium (Soap)", "price": 159, "compareAt": 185, "categories": ["premium-bouquets", "birthday-flowers", "graduation-bouquets", "flowers-for-him"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-white-25-roses-premium/25-blue-and-white-soap-roses-bouquet-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-white-25-roses-premium/blue-white-roses-blue-babys-breath.webp?v=2", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blue-white-25-roses-premium/25-roses-bouquet-layered-wrapping.webp"], "badge": "New Arrival", "short": "25 premium blue and white soap roses with blue preserved baby's breath in layered wrapping and a satin ribbon.", "description": "A big, generous bouquet for people who mean a lot to you. Twenty-five premium soap roses in blue and white sit with blue preserved baby's breath, wrapped in luxurious layered paper and tied with an elegant satin ribbon. It speaks of friendship, thanks and good wishes.", "design": "25 premium blue and white soap roses with blue preserved baby's breath, premium layered wrapping and an elegant satin ribbon.", "durability": "Premium soap roses keep their colour and shape for a long time, a keepsake of your wishes.", "occasions": "Friendship and appreciation, birthdays, graduation, thank-you gifts and good wishes.", "care": ["Keep in a cool, dry place away from direct sunlight and water.", "Handle gently to protect the flowers and wrapping."], "includes": ["25 premium soap roses in blue and white", "Blue preserved baby's breath", "Premium layered wrapping", "Elegant satin ribbon"], "instant": true, "preorder": true, "tags": ["blue", "white", "25 roses", "premium", "friendship", "thank you", "new"]},
  {"slug": "graduation-dream-premium", "sku": "BF-038", "name": "Graduation Dream Premium (Soap)", "price": 127, "compareAt": 145, "categories": ["graduation-bouquets", "premium-bouquets", "flowers-for-him"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-dream-premium/premium-graduation-bouquet-teddy-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-dream-premium/blue-roses-sunflowers-graduation-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-dream-premium/graduation-dream-teddy-royal-blue-wrap.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-dream-premium/graduation-dream-size-35x50cm.webp"], "badge": "New Arrival", "short": "Blue soap roses, yellow sunflowers, white daisies and a graduation teddy in royal-blue wrapping with a white satin ribbon.", "description": "Celebrate a big achievement with Graduation Dream. Elegant blue soap roses meet bright yellow sunflowers and white daisies, with an adorable graduation teddy bear in the middle. Premium royal-blue multi-layer wrapping and a white satin ribbon make it a proud convo-day gift.", "design": "Premium blue soap roses, bright yellow soap sunflowers, white daisies and a graduation teddy bear in royal-blue multi-layer wrapping with a white satin ribbon.", "durability": "Premium soap flowers keep their decorative look for a long time, a keepsake of the big day.", "occasions": "Graduation ceremonies, university graduation, congratulations, birthdays and special celebrations.", "care": ["Keep away from direct sunlight, water and humid places.", "Do not squeeze or press the flowers.", "Display in a cool, dry place."], "includes": ["Premium blue soap roses", "Bright yellow soap sunflowers", "White daisy soap flowers", "Graduation teddy bear", "Royal-blue multi-layer wrapping", "White satin ribbon"], "size": "35 cm wide × 50 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "premium", "sunflower", "blue rose", "teddy", "new"]},
  // New on 28 Nov 2026 (from the GrabMart store).
  {"slug": "sweet-affection", "sku": "BF-039", "name": "Sweet Affection 13 Roses Bouquet (Soap)", "nameZh": "甜蜜心意", "price": 146, "compareAt": 169, "categories": ["premium-bouquets", "anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sweet-affection/sweet-affection-13-soap-roses-bouquet-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sweet-affection/13-roses-cream-fabric-wrap-pink-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sweet-affection/7-layer-soap-roses-close-up.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sweet-affection/sweet-affection-size-28x38cm.webp"], "badge": "New Arrival", "short": "13 premium 7-layer soap roses in cream textured fabric wrap with a soft pink satin ribbon, on a covered stand.", "description": "A soft, graceful way to say \"you mean a lot to me.\" Thirteen premium soap roses, each with seven layers of petals, sit in luxurious cream textured fabric tied with a soft pink satin ribbon. A covered stand keeps it upright, so it displays beautifully on a table or shelf.", "design": "13 premium 7-layer soap roses in cream textured fabric wrapping, a soft pink satin ribbon and a fabric-covered stand.", "durability": "Premium soap roses keep their shape and colour for months without water.", "occasions": "Birthdays, anniversaries, Valentine's Day, graduations, romantic gifts and special occasions.", "care": ["Keep away from water, direct sunlight and humid places.", "Handle gently to protect the petals and fabric."], "includes": ["13 premium 7-layer soap roses", "Cream textured fabric wrapping", "Soft pink satin ribbon", "Fabric-covered stand"], "size": "28 cm wide × 38 cm long", "instant": true, "preorder": true, "tags": ["13 roses", "premium", "romantic", "anniversary", "stand", "new"]},
  {"slug": "pink-awakening-12-roses", "sku": "BF-040", "name": "Pink Awakening 12 Pink Roses Bouquet (Soap)", "price": 127, "compareAt": 145, "categories": ["anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "premium-bouquets"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/pink-awakening-12-roses/12-pink-roses-bouquet-pink-awakening.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/pink-awakening-12-roses/7-layer-pink-soap-roses-dual-wrap.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/pink-awakening-12-roses/pink-awakening-size-28x50cm.webp"], "badge": "New Arrival", "short": "12 premium 7-layer pink soap roses in dual-colour wrapping with delicate satin ribbon details.", "description": "A charming dozen for someone who makes you smile. Twelve premium soap roses with seven layers of petals sit in elegant dual-colour wrapping, finished with delicate satin ribbon details. It says love, thanks and warm wishes all at once.", "design": "12 premium 7-layer pink soap roses in dual-colour wrapping with satin ribbon details.", "durability": "A soap flower keepsake that keeps its beauty for a long time.", "occasions": "Anniversaries, weddings, birthdays, graduations, friendship and special celebrations.", "care": ["Keep away from direct sunlight and moisture.", "Avoid contact with water.", "Handle gently to protect the petals and wrapping."], "includes": ["12 premium 7-layer pink soap roses", "Dual-colour wrapping", "Satin ribbon details"], "size": "28 cm wide × 50 cm long", "instant": true, "preorder": true, "tags": ["12 roses", "pink", "romantic", "birthday", "new"]},
  {"slug": "12-pink-roses-heart-balloon", "sku": "BF-041", "name": "12 Pink Rose Bouquet with Balloon (Soap)", "price": 117, "compareAt": 135, "categories": ["anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/12-pink-roses-heart-balloon/12-pink-roses-bouquet-heart-balloon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/12-pink-roses-heart-balloon/pink-soap-roses-with-balloon-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/12-pink-roses-heart-balloon/heart-balloon-rose-bouquet-details.webp"], "badge": "New Arrival", "short": "12 premium pink soap roses with a heart-shaped balloon in large, luxurious premium wrapping.", "description": "Let love float a little higher. Twelve premium pink soap roses sit in large, luxurious wrapping with a romantic heart-shaped balloon rising above them. It makes a big, happy entrance for birthdays, anniversaries and Valentine's Day.", "design": "12 premium pink soap roses with a heart-shaped balloon in large premium wrapping.", "durability": "The soap roses keep their look for months as a keepsake. The balloon is a decoration for the big day.", "occasions": "Anniversaries, birthdays, Valentine's Day, congratulations and special occasions.", "care": ["Keep the roses dry and away from direct sunlight.", "Keep the balloon away from sharp edges and heat."], "includes": ["12 premium pink soap roses", "Heart-shaped balloon", "Large premium wrapping"], "instant": true, "preorder": true, "tags": ["balloon", "12 roses", "pink", "birthday", "anniversary", "new"]},
  {"slug": "sunshine-lily-graduation-bouquet", "sku": "BF-042", "name": "Sunshine Lily Graduation Bouquet (Soap)", "price": 80, "compareAt": 90, "categories": ["graduation-bouquets", "below-100"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunshine-lily-graduation-bouquet/lily-sunflower-graduation-bouquet-teddy.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunshine-lily-graduation-bouquet/soap-lilies-roses-daisies-graduation.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunshine-lily-graduation-bouquet/sunshine-lily-bouquet-details.webp"], "badge": "New Arrival", "short": "A soap sunflower, 3 roses, 2 lilies, 2 daisies, baby's breath and a graduation teddy in multi-layer wrapping.", "description": "Celebrate a new chapter with a little bit of everything a graduate loves. One soap sunflower, three soap roses, two soap lilies and two daisies sit with preserved baby's breath and an adorable graduation teddy bear, wrapped in premium multi-layer paper with a satin ribbon.", "design": "1 premium soap sunflower, 3 premium soap roses, 2 premium soap lilies, 2 soap daisies, preserved baby's breath fillers and 1 graduation teddy bear in premium multi-layer wrapping with a satin ribbon.", "durability": "Premium soap flowers keep their look for a long time, a lasting keepsake of a special milestone.", "occasions": "Graduation ceremonies, university and college graduates, congratulations and best wishes.", "care": ["Keep away from direct sunlight and excessive moisture.", "Avoid contact with water.", "Do not rub or press the soap flowers.", "Display in a cool, dry place."], "includes": ["1 premium soap sunflower", "3 premium soap roses", "2 premium soap lilies", "2 soap daisies", "Preserved baby's breath", "1 graduation teddy bear", "Premium multi-layer wrapping", "Elegant satin ribbon"], "size": "35 cm wide × 45 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "lily", "sunflower", "teddy", "new"]},
  {"slug": "sunflower-rose-graduation-bouquet", "sku": "BF-043", "name": "Sunflower and Rose Graduation Bouquet (Soap)", "price": 71, "compareAt": 80, "categories": ["graduation-bouquets", "below-100"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunflower-rose-graduation-bouquet/sunflower-rose-graduation-bouquet-teddy-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunflower-rose-graduation-bouquet/soap-sunflowers-roses-graduation-teddy-cap.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/sunflower-rose-graduation-bouquet/sunflower-rose-bouquet-35x45cm.webp"], "badge": "New Arrival", "short": "Soap sunflowers and roses with a cute graduation teddy in a cap, premium wrapping and an elegant ribbon.", "description": "A cheerful thank-you for years of hard work. Soap sunflowers and roses sit with a cute graduation teddy bear wearing a cap, finished with premium wrapping and an elegant ribbon. It is a simple, happy keepsake for convo day.", "design": "Premium soap sunflowers and roses with a graduation teddy bear in a cap, premium wrapping and an elegant ribbon.", "durability": "Long-lasting soap flowers, a keepsake to remember the big day.", "occasions": "Graduation, convocation and special celebrations.", "care": ["Keep away from direct sunlight and water.", "Display in a cool, dry place."], "includes": ["Premium soap sunflowers", "Premium soap roses", "Graduation teddy bear with cap", "Premium wrapping", "Elegant ribbon"], "size": "35 cm wide × 45 cm long", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "sunflower", "rose", "teddy", "new"]},
  {"slug": "red-rose-convocation-bouquet", "sku": "BF-044", "name": "Red Rose Convocation Bouquet (Soap)", "price": 71, "compareAt": 80, "categories": ["graduation-bouquets", "below-100", "pre-order"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-rose-convocation-bouquet/red-rose-sunflower-convocation-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-rose-convocation-bouquet/convocation-bouquet-teddy-babys-breath.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/red-rose-convocation-bouquet/red-rose-convocation-bouquet-details.webp"], "badge": "New Arrival", "short": "3 red soap roses, 3 soap sunflowers, baby's breath, caspia and a graduation teddy bear. Made to order.", "description": "Celebrate success in bold colours. Three premium red soap roses and three vibrant soap sunflowers sit with baby's breath, caspia and an adorable graduation teddy bear. Red and yellow look striking against a dark convocation gown.", "design": "3 premium red soap roses, 3 soap sunflowers, baby's breath, caspia and a graduation teddy bear.", "durability": "Premium soap flowers that keep their look long after the ceremony.", "occasions": "Graduation, convocation and student achievements.", "care": ["Keep away from direct sunlight and water.", "Display in a cool, dry place."], "includes": ["3 premium red soap roses", "3 soap sunflowers", "Baby's breath", "Caspia", "Graduation teddy bear"], "size": "35 cm wide × 45 cm long", "instant": false, "preorder": true, "tags": ["graduation", "convocation", "red rose", "sunflower", "teddy", "pre-order", "new"]},
  // New on 4 Dec 2026 (from the GrabMart store).
  {"slug": "cappuccino-elegance-19-roses", "sku": "BF-045", "name": "Cappuccino Elegance 19 Roses Bouquet (Bunga Sabun)", "nameZh": "卡布奇诺玫瑰", "price": 155, "compareAt": 179, "categories": ["premium-bouquets", "anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/cappuccino-elegance-19-roses/cappuccino-rose-bouquet-19-soap-roses-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/cappuccino-elegance-19-roses/cappuccino-soap-roses-black-wrap-pink-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/cappuccino-elegance-19-roses/cappuccino-elegance-bouquet-on-stand.webp"], "badge": "New Arrival", "short": "19 hand-shaped cappuccino soap roses (bunga sabun) in elegant black wrapping with a pink satin ribbon, on a covered stand.", "description": "A warm, grown-up bouquet in soft coffee tones. Nineteen premium cappuccino soap roses (香皂花, bunga sabun) sit in elegant black wrapping with a pink satin ribbon, on a covered stand so it displays beautifully on a table or shelf. A refined pick for someone who loves neutral, modern colours.", "design": "19 premium cappuccino soap roses in elegant black wrapping, a pink satin ribbon and a covered stand.", "durability": "Premium soap roses keep their colour and shape for months, with no water and no wilting.", "occasions": "Birthdays, anniversaries, Valentine's Day, graduations, friendship gifts and romantic surprises.", "care": ["Keep away from direct sunlight, water and high humidity.", "Handle gently to keep the petals looking their best."], "includes": ["19 premium cappuccino soap roses", "Elegant black wrapping", "Pink satin ribbon", "Covered stand"], "instant": true, "preorder": true, "tags": ["cappuccino", "19 roses", "premium", "neutral", "bunga sabun", "stand", "new"]},
  {"slug": "graduation-teddy-bear-bouquet", "sku": "BF-046", "name": "A Teddy's Congratulations Graduation Bouquet (Soap & Crochet)", "nameZh": "梦想绽放", "price": 118, "compareAt": 135, "categories": ["graduation-bouquets", "crochet-bouquets"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-teddy-bear-bouquet/graduation-teddy-bear-bouquet-sunflowers-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-teddy-bear-bouquet/woman-holding-graduation-teddy-bear-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-teddy-bear-bouquet/graduation-teddy-bouquet-crochet-rose-details.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/graduation-teddy-bear-bouquet/graduation-teddy-bouquet-size-55x35cm.webp"], "badge": "New Arrival", "short": "A graduation teddy bear in a cap, 2 soap sunflowers, a red crochet rose and heart, baby's breath and black wrapping with a champagne-gold ribbon.", "description": "A big, happy hug for convo day. A soft graduation teddy bear in a mortarboard cap sits in the middle, holding a red crochet heart. Around it are two premium soap sunflowers, a hand-crocheted red rose, soap daisies and preserved baby's breath, all wrapped in black paper with a decorative net and a champagne-gold ribbon. A \"Celebrating\" message card stands at the back.", "design": "Medium graduation teddy bear with cap, 2 premium soap sunflowers, a red crochet rose, a red crochet heart, soap daisies, preserved baby's breath, black wrapping with decorative net and a champagne-gold ribbon.", "durability": "Soap flowers, crochet flowers and preserved baby's breath keep their look for months, with no water.", "occasions": "Graduation, convocation (konvo), exam results, new jobs and other achievements.", "care": ["Keep away from water, direct sunlight and humid places.", "The teddy can be taken out and kept as a soft toy."], "includes": ["Medium graduation teddy bear with cap", "2 premium soap sunflowers", "1 red crochet rose", "1 red crochet heart", "Soap daisies", "Preserved baby's breath", "Black wrapping with decorative net", "Champagne-gold ribbon", "Celebrating message card"], "size": "55 cm (H) x 35 cm (W), large bouquet", "instant": true, "preorder": true, "tags": ["graduation", "convocation", "konvo", "teddy bear", "sunflower", "crochet", "new"]},
  {"slug": "diamond-red-rose-heart-box", "sku": "BF-047", "name": "Diamond Heart Box 20 Red Roses (Bunga Sabun)", "nameZh": "钻石爱心礼盒", "price": 207, "compareAt": 239, "categories": ["flower-gift-box", "premium-bouquets", "anniversary-valentine-bouquets", "birthday-flowers", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/diamond-red-rose-heart-box/red-rose-heart-box-20-soap-roses-kl.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/diamond-red-rose-heart-box/woman-holding-red-rose-heart-box.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/diamond-red-rose-heart-box/red-rose-heart-box-clear-lid-burgundy-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/diamond-red-rose-heart-box/red-rose-heart-box-size-30x30cm.webp"], "badge": "New Arrival", "short": "20 premium red soap roses, each with a sparkling diamond centre, in a black heart-shaped box with a clear lid and a burgundy ribbon.", "description": "A love letter in a box. Twenty premium red soap roses fill a black heart-shaped gift box, and every rose has a sparkling diamond-like stone at its centre. A clear heart lid with gold lettering lets the roses show, and a burgundy satin ribbon finishes it.", "design": "20 premium red soap roses with diamond-like centres in a black heart-shaped gift box with a clear display lid, gold lettering and a burgundy satin ribbon.", "durability": "Soap roses keep their colour and shape for months. The box keeps dust away.", "occasions": "Anniversaries, Valentine's Day, birthdays, proposals and romantic surprises.", "care": ["Keep the lid on to keep the roses dust-free.", "Keep away from water, direct sunlight and humid places."], "includes": ["20 premium red soap roses", "Diamond-like stone in each rose", "Black heart-shaped gift box", "Clear heart display lid", "Burgundy satin ribbon"], "size": "30 cm (L) x 30 cm (W) x 13 cm (H)", "instant": true, "preorder": true, "tags": ["red roses", "heart box", "gift box", "diamond", "20 roses", "anniversary", "new"]},
  {"slug": "nude-blossom-rose-heart-box", "sku": "BF-048", "name": "Nude Blossom 18 Pink Rose Heart Box (Soap)", "nameZh": "裸粉钻石爱心", "price": 207, "compareAt": 239, "categories": ["flower-gift-box", "premium-bouquets", "anniversary-valentine-bouquets", "flowers-for-her", "birthday-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/nude-blossom-rose-heart-box/nude-pink-rose-heart-box-18-soap-roses.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/nude-blossom-rose-heart-box/woman-holding-pink-rose-heart-box.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/nude-blossom-rose-heart-box/pink-rose-heart-box-clear-lid-ribbon.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/nude-blossom-rose-heart-box/pink-rose-heart-box-size-25x27cm.webp"], "badge": "New Arrival", "short": "18 premium nude-pink soap roses with sparkling diamond centres in a black heart-shaped box with a clear lid and a dusty-pink ribbon.", "description": "Soft, calm and quietly luxurious. Eighteen premium soap roses in a nude-pink shade fill a black heart-shaped gift box, and each rose has a sparkling diamond-like centre. The clear heart lid has gold lettering and is tied with a dusty-pink satin ribbon.", "design": "18 premium nude-pink soap roses with diamond-like centres in a black heart-shaped gift box with a clear display lid, gold lettering and a dusty-pink satin ribbon.", "durability": "Soap roses keep their soft colour and shape for months. The lid keeps dust away.", "occasions": "Anniversaries, birthdays, Valentine's Day, weddings, engagements and thank-you gifts.", "care": ["Keep the lid on to keep the roses dust-free.", "Keep away from water, direct sunlight and humid places."], "includes": ["18 premium nude-pink soap roses", "Diamond-like stone in each rose", "Black heart-shaped gift box", "Clear heart display lid", "Dusty-pink satin ribbon"], "size": "25 cm (L) x 27 cm (W) x 11 cm (H)", "instant": true, "preorder": true, "tags": ["pink roses", "nude pink", "heart box", "gift box", "diamond", "18 roses", "new"]},
  {"slug": "dairy-milk-chocolate-bouquet", "sku": "BF-049", "name": "Dairy Milk Delight Chocolate Bouquet (Pink Soap Roses)", "nameZh": "巧克力花束", "price": 80, "compareAt": 92, "categories": ["chocolate-flower-bouquets", "below-100", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/dairy-milk-chocolate-bouquet/dairy-milk-chocolate-bouquet-pink-roses.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/dairy-milk-chocolate-bouquet/dairy-milk-bouquet-pink-soap-roses-close-up.webp"], "badge": "New Arrival", "short": "Cadbury Dairy Milk chocolates and pink soap roses with hot-pink baby's breath, in nude wrapping with a satin ribbon.", "description": "Sweet in two ways. A row of Cadbury Dairy Milk chocolate bars stands above soft pink soap roses and bright pink baby's breath, wrapped in nude paper with a satin ribbon. A cheerful, budget-friendly gift for anyone with a sweet tooth.", "design": "Cadbury Dairy Milk chocolates with pink soap roses and hot-pink baby's breath in nude wrapping with a satin ribbon.", "durability": "The soap roses keep their look for months. Enjoy the chocolates within their printed expiry date.", "occasions": "Birthdays, anniversaries, Valentine's Day, thank-you gifts, friendship and surprise gifts.", "care": ["Keep away from water and direct sunlight.", "Keep the chocolates away from heat so they do not melt."], "includes": ["Cadbury Dairy Milk chocolates", "Pink soap roses", "Hot-pink baby's breath", "Nude wrapping", "Satin ribbon"], "instant": true, "preorder": true, "tags": ["chocolate", "dairy milk", "cadbury", "pink roses", "below 100", "new"]},
  {"slug": "rosebella-15-red-roses-bouquet", "sku": "BF-050", "name": "Rosebella 15 Red Roses Bouquet (Soap)", "nameZh": "红玫瑰花束", "price": 108, "compareAt": 125, "categories": ["anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/rosebella-15-red-roses-bouquet/15-red-soap-roses-bouquet-black-wrap-kl.webp"], "badge": "New Arrival", "short": "15 red soap roses and 3 white soap daisies in black and white wrapping, tied with a burgundy organza ribbon.", "description": "Classic love, made to last. Fifteen red soap roses sit snugly in a round dome with three white soap daisies tucked on top. The bouquet is wrapped in white tissue and a tall black outer layer, then finished with a burgundy organza ribbon.", "design": "15 red soap roses and 3 white soap daisies in white tissue and black wrapping with a burgundy organza ribbon.", "durability": "Soap roses keep their colour and shape for months, with no water.", "occasions": "Birthdays, anniversaries, Valentine's Day, apologies and romantic surprises.", "care": ["Keep away from water, direct sunlight and humid places.", "Display upright in a cool, dry spot."], "includes": ["15 red soap roses", "3 white soap daisies", "White tissue and black wrapping", "Burgundy organza ribbon"], "instant": true, "preorder": true, "tags": ["red roses", "15 roses", "daisies", "valentine", "anniversary", "new"]},
  {"slug": "velvet-romance-6-roses-bouquet", "sku": "BF-051", "name": "Velvet Romance 6 Roses Bouquet (Soap)", "nameZh": "丝绒浪漫", "price": 47, "compareAt": 55, "categories": ["below-50", "below-100", "birthday-flowers", "flowers-for-her", "anniversary-valentine-bouquets"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/velvet-romance-6-roses-bouquet/pink-maroon-soap-rose-bouquet-under-rm50.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/velvet-romance-6-roses-bouquet/woman-holding-velvet-romance-bouquet.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/velvet-romance-6-roses-bouquet/pink-maroon-roses-purple-caspia-top-view.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/velvet-romance-6-roses-bouquet/velvet-romance-bouquet-size-45x40cm.webp"], "badge": "New Arrival", "short": "3 pink and 3 maroon soap roses with purple caspia, in white tissue and beige wrapping with a pink satin ribbon.", "description": "Soft pink meets deep maroon. Three blush-pink and three maroon soap roses sit among purple preserved caspia, framed by white tissue and a champagne-beige wrap. A pink satin ribbon finishes this small but grown-up bouquet.", "design": "3 pink and 3 maroon soap roses with purple preserved caspia, white tissue, champagne-beige wrapping and a pink satin ribbon.", "durability": "Soap roses and preserved caspia keep their look for months, with no water.", "occasions": "Birthdays, anniversaries, thank-you gifts and small romantic surprises.", "care": ["Keep away from water, direct sunlight and humid places.", "Handle the caspia gently, it is delicate."], "includes": ["3 pink soap roses", "3 maroon soap roses", "Purple preserved caspia", "White tissue and beige wrapping", "Pink satin ribbon"], "size": "45 cm (L) x 40 cm (W)", "instant": true, "preorder": true, "tags": ["pink roses", "maroon roses", "below 50", "budget", "new"]},
  {"slug": "blush-blue-6-roses-bouquet", "sku": "BF-052", "name": "Blush & Blue 6 Roses Bouquet (Soap)", "nameZh": "粉蓝梦幻", "price": 47, "compareAt": 55, "categories": ["below-50", "below-100", "birthday-flowers", "flowers-for-her", "graduation-bouquets"], "images": ["https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blush-blue-6-roses-bouquet/pink-blue-soap-rose-bouquet-under-rm50.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blush-blue-6-roses-bouquet/blush-blue-roses-pink-caspia-close-up.webp", "https://nmbyvevxdrlgxjepxtuh.supabase.co/storage/v1/object/public/site-media/products/blush-blue-6-roses-bouquet/woman-holding-blush-blue-bouquet.webp"], "badge": "New Arrival", "short": "3 pink and 3 baby-blue soap roses with pink caspia, in white tissue and champagne-beige wrapping with a pink ribbon.", "description": "Sweet and dreamy. Three pastel-pink and three baby-blue soap roses are arranged with bright pink preserved caspia, framed by white tissue and a champagne-beige wrap, then tied with a pink satin ribbon.", "design": "3 pastel-pink and 3 baby-blue soap roses with pink preserved caspia, white tissue, champagne-beige wrapping and a pink satin ribbon.", "durability": "Soap roses and preserved caspia keep their look for months, with no water.", "occasions": "Birthdays, friendship gifts, graduations, thank-you gifts and baby showers.", "care": ["Keep away from water, direct sunlight and humid places.", "Display in a cool, dry place."], "includes": ["3 pastel-pink soap roses", "3 baby-blue soap roses", "Pink preserved caspia", "White tissue and beige wrapping", "Pink satin ribbon"], "instant": true, "preorder": true, "tags": ["pink roses", "blue roses", "pastel", "below 50", "budget", "new"]},
  {"slug": "52-pink-soap-roses-bouquet", "sku": "BF-053", "name": "52 Pink Soap Roses Bouquet (Pre-order)", "nameZh": "52朵粉玫瑰花束", "price": 500, "categories": ["pre-order", "anniversary-valentine-bouquets", "premium-bouquets"], "images": ["/products/52-pink-soap-roses-bouquet/52-pink-soap-roses-bouquet-orchids-pearls.webp", "/products/52-pink-soap-roses-bouquet/52-pink-soap-rose-bouquet-pearl-ribbon.webp"], "badge": "Pre-order", "short": "A grand round bouquet of 52 pink soap roses with white orchids, pearls and pink organza bows. Made to order in 24 to 48 hours.", "description": "Fifty-two roses mean a love for every week of the year. This grand bouquet packs 52 pink soap roses into a full dome, finished with two white orchids, scattered pearls and a pink satin band. Layers of pearl-white paper and lace mesh open around it like a star, with pink organza bows and a twisted ribbon around the edge. Made to order, so pre-order your date on WhatsApp.", "design": "52 pink soap roses in a round dome with 2 white soap orchids, pearl beads, a pink satin band with pearls, pearl-white layered wrapping, lace mesh, pink organza bows and a twisted pink ribbon.", "durability": "Soap roses keep their colour and shape for months without water.", "occasions": "Proposals, big anniversaries, Valentine's Day, birthdays and once-in-a-year surprises.", "care": ["Keep in a cool, dry place.", "Keep away from water and direct sunlight."], "includes": ["52 pink soap roses", "2 white soap orchids", "Pearl beads and a pearl satin band", "Pearl-white layered wrapping with lace mesh", "Pink organza bows and ribbon"], "instant": false, "preorder": true, "tags": ["52 roses", "pink", "pre-order", "proposal", "anniversary", "grand", "new"]},
  {"slug": "green-carnation-heart-bouquet", "sku": "BF-054", "name": "Green Carnation Heart Bouquet (Fresh)", "nameZh": "绿色康乃馨爱心花束", "price": 349, "categories": ["fresh-flowers", "pre-order", "anniversary-valentine-bouquets"], "images": ["/products/green-carnation-heart-bouquet/green-carnation-heart-angel-wings-basket.webp", "/products/green-carnation-heart-bouquet/green-carnation-heart-bouquet-kl.webp"], "badge": "Fresh Flowers", "short": "A heart of fresh lime-green carnations in white wrapping. Pick 33, 52 or 99 stems and add angel wings, static or moving. Pre-order only.", "description": "A heart made of fresh lime-green carnations, set in soft layers of white wrapping. Carnations stand for love, admiration and sincere affection, and the bright green feels fresh and unexpected. Choose 33, 52 or 99 stems, then add white angel wings, either static or with a small motor that makes them move. Made fresh for your date, so please pre-order on WhatsApp.", "design": "Fresh lime-green carnations packed into a heart shape with layered white wrapping. Optional white angel wings, static or motorised.", "durability": "Fresh carnations are one of the longest-lasting cut flowers and usually stay fresh for about a week with care.", "occasions": "Anniversaries, proposals, birthdays and special surprises.", "care": ["Keep in a cool room, away from direct sunlight and aircon vents.", "If the base has floral foam, add a little water to it every 2 days."], "includes": ["Fresh green carnations in a heart (33, 52 or 99 stems)", "White layered wrapping", "Optional angel wings (static or moving)"], "instant": false, "preorder": true, "protectionBag": false, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "33", "label": "33 Stems", "note": "Elegant and meaningful", "add": 0}, {"id": "52", "label": "52 Stems", "note": "Grand and impressive", "add": 100}, {"id": "99", "label": "99 Stems", "note": "Luxury statement", "add": 250}]}, {"id": "wings", "title": "Add wings", "hint": "(optional)", "options": [{"id": "none", "label": "No Wings", "note": "Standard", "add": 0, "icon": "none"}, {"id": "static", "label": "Wings Only", "note": "Static", "add": 80, "icon": "wings"}, {"id": "motor", "label": "Wings + Motor", "note": "Moving wings", "add": 180, "icon": "motor"}]}], "choiceNotes": ["Wrapping may vary, we use the best available on the day.", "Any other request can be discussed with our team on WhatsApp."], "tags": ["fresh flowers", "carnation", "green", "heart", "pre-order", "angel wings", "33 stems", "52 stems", "99 stems", "new"]},
  {"slug": "premium-sunflower-bouquet", "sku": "BF-055", "name": "Premium Sunflower Bouquet (Fresh)", "nameZh": "向日葵花束", "price": 280, "categories": ["fresh-flowers", "pre-order", "graduation-bouquets", "birthday-flowers"], "images": ["/products/premium-sunflower-bouquet/premium-sunflower-bouquet-kl.webp", "/products/premium-sunflower-bouquet/sunflower-bouquet-olive-wrapping-gold-ribbon.webp", "/products/premium-sunflower-bouquet/sunflower-bouquet-side-view-daisies-eucalyptus.webp", "/products/premium-sunflower-bouquet/sunflower-daisy-eucalyptus-close-up.webp"], "badge": "Fresh Flowers", "short": "Fresh sunflowers in olive-green wrapping with a gold satin ribbon. Choose 10, 20, 25 or 33 stalks and your favourite filler. Pre-order only.", "description": "A bright, happy bouquet of fresh sunflowers, wrapped in layered olive-green paper and tied with a gold satin ribbon. Sunflowers stand for joy, warmth and loyalty, so this bouquet fits almost any good-news moment. Choose 10, 20, 25 or 33 stalks, then pick baby's breath, daisies or eucalyptus as the filler. We order the sunflowers fresh for your date, so please pre-order on WhatsApp.", "design": "Fresh sunflowers with your choice of filler (baby's breath, daisy or eucalyptus), premium olive-green layered wrapping and a gold satin ribbon.", "durability": "Fresh sunflowers usually stay bright for about 5 to 7 days in water.", "occasions": "Graduation, birthdays, anniversaries, Valentine's Day, friendship and special occasions.", "care": ["Unwrap, trim the stems at an angle and place them in clean water.", "Change the water every 2 days and keep the bouquet out of direct sun."], "includes": ["Fresh sunflowers (10, 20, 25 or 33 stalks)", "Your choice of filler", "Premium olive-green wrapping", "Signature gold satin ribbon"], "instant": false, "preorder": true, "protectionBag": true, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "10", "label": "10 Stalks", "note": "Simple and sweet", "add": 0}, {"id": "20", "label": "20 Stalks", "note": "Classic and elegant", "add": 119}, {"id": "25", "label": "25 Stalks", "note": "Full and romantic", "add": 219}, {"id": "33", "label": "33 Stalks", "note": "Grand and impressive", "add": 319}]}, {"id": "filler", "title": "Best available filler", "options": [{"id": "babys-breath", "label": "Baby's Breath", "note": "Classic and elegant", "add": 0}, {"id": "daisy", "label": "Daisy", "note": "Fresh and charming", "add": 0}, {"id": "eucalyptus", "label": "Eucalyptus", "note": "Natural and premium", "add": 0}]}], "choiceNotes": ["Wrapping and filler may vary, we use the best available on the day."], "tags": ["fresh flowers", "sunflower", "graduation", "convocation", "birthday", "pre-order", "new"]},
  {"slug": "classic-red-rose-bouquet", "sku": "BF-056", "name": "Classic Red Rose Bouquet (Fresh)", "nameZh": "经典红玫瑰花束", "price": 180, "categories": ["fresh-flowers", "best-seller", "pre-order", "anniversary-valentine-bouquets", "birthday-flowers"], "images": ["/products/classic-red-rose-bouquet/classic-red-rose-bouquet-white-wrapping-kl.webp"], "badge": "Fresh Flowers", "short": "Fresh red roses in crisp white wrapping with a burgundy satin ribbon. Choose 10, 12, 15 or 20 stalks and your filler. Pre-order only.", "description": "The timeless way to say \"I love you\". Fresh red roses sit in clean white wrapping, finished with a burgundy satin bow. Choose 10, 12, 15 or 20 stalks, then add baby's breath, daisies or eucalyptus between the roses. We order the roses fresh for your date, so please pre-order on WhatsApp.", "design": "Fresh red roses with your choice of filler (baby's breath, daisy or eucalyptus), white premium wrapping, a soft tissue collar and a burgundy satin ribbon.", "durability": "Fresh roses usually stay lovely for about 5 to 7 days in water.", "occasions": "Anniversaries, Valentine's Day, birthdays, proposals, graduation and special occasions.", "care": ["Unwrap, trim the stems at an angle and place them in clean water.", "Change the water every 2 days and keep the roses away from direct sun and aircon vents."], "includes": ["Fresh red roses (10, 12, 15 or 20 stalks)", "Your choice of filler", "White premium wrapping", "Burgundy satin ribbon"], "instant": false, "preorder": true, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "10", "label": "10 Stalks", "note": "Simple and sweet", "add": 0}, {"id": "12", "label": "12 Stalks", "note": "Elegant and charming", "add": 40}, {"id": "15", "label": "15 Stalks", "note": "Classic and elegant", "add": 69}, {"id": "20", "label": "20 Stalks", "note": "Full and luxurious", "add": 100}]}, {"id": "filler", "title": "Best available filler", "options": [{"id": "babys-breath", "label": "Baby's Breath", "note": "Classic and elegant", "add": 0}, {"id": "daisy", "label": "Daisy", "note": "Fresh and charming", "add": 0}, {"id": "eucalyptus", "label": "Eucalyptus", "note": "Natural look", "add": 0}]}], "choiceNotes": ["Wrapping may vary, we use the best available on the day."], "tags": ["fresh flowers", "red rose", "romantic", "anniversary", "valentine", "pre-order", "new"]},
  {"slug": "premium-pink-rose-bouquet", "sku": "BF-057", "name": "Premium Pink Rose Bouquet (Fresh)", "nameZh": "粉色玫瑰花束", "price": 180, "categories": ["fresh-flowers", "best-seller", "pre-order", "flowers-for-her", "birthday-flowers"], "images": ["/products/premium-pink-rose-bouquet/pink-rose-bouquet-babys-breath-kl.webp"], "badge": "Fresh Flowers", "short": "Fresh pink roses in rose-toned wrapping with a soft pink satin ribbon. Choose 10 to 33 stalks and baby's breath or daisy. Pre-order only.", "description": "Soft, sweet and full of charm. Fresh pink roses are wrapped in rich rose-toned paper and tied with a soft pink satin ribbon, with eucalyptus tips peeking out. Choose 10, 12, 15, 20 or 33 stalks, then add baby's breath or daisies between the roses. We order the roses fresh for your date, so please pre-order on WhatsApp.", "design": "Fresh pink roses with your choice of filler (baby's breath or daisy), eucalyptus accents, rose-toned premium wrapping and a pink satin ribbon.", "durability": "Fresh roses usually stay lovely for about 5 to 7 days in water.", "occasions": "Birthdays, anniversaries, Valentine's Day, graduation, friendship and Mother's Day.", "care": ["Unwrap, trim the stems at an angle and place them in clean water.", "Change the water every 2 days and keep the roses away from direct sun and aircon vents."], "includes": ["Fresh pink roses (10, 12, 15, 20 or 33 stalks)", "Your choice of filler", "Eucalyptus accents", "Rose-toned premium wrapping", "Pink satin ribbon"], "instant": false, "preorder": true, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "10", "label": "10 Stalks", "note": "Simple and sweet", "add": 0}, {"id": "12", "label": "12 Stalks", "note": "Elegant and charming", "add": 20}, {"id": "15", "label": "15 Stalks", "note": "Classic and elegant", "add": 70}, {"id": "20", "label": "20 Stalks", "note": "Full and luxurious", "add": 120}, {"id": "33", "label": "33 Stalks", "note": "Grand and impressive", "add": 300}]}, {"id": "filler", "title": "Best available filler", "options": [{"id": "babys-breath", "label": "Baby's Breath", "note": "Classic and elegant", "add": 0}, {"id": "daisy", "label": "Daisy", "note": "Fresh and charming", "add": 0}]}], "choiceNotes": ["Wrapping colour may vary, we use the best available on the day."], "tags": ["fresh flowers", "pink rose", "for her", "birthday", "anniversary", "pre-order", "new"]},
  {"slug": "royal-red-rose-bouquet", "sku": "BF-058", "name": "Royal Red Rose Bouquet (Fresh)", "nameZh": "皇家红玫瑰花束", "price": 180, "categories": ["fresh-flowers", "pre-order", "anniversary-valentine-bouquets", "premium-bouquets"], "images": ["/products/royal-red-rose-bouquet/royal-red-rose-bouquet-babys-breath-kl.webp", "/products/royal-red-rose-bouquet/red-roses-babys-breath-nude-wrapping-ribbon.webp"], "badge": "Fresh Flowers", "short": "Premium fresh red roses in a full dome, circled by your choice of filler in nude wrapping. Choose 10 to 99 stalks. Pre-order only.", "description": "Royal Red is our grandest fresh rose bouquet. Premium red roses are packed into a full, round dome and circled with a thick ring of fresh white baby's breath, then wrapped in soft nude paper with a white mesh collar and a red organza ribbon. Choose from 10 up to 99 stalks. We order the roses fresh for your date, so please pre-order on WhatsApp.", "design": "Premium fresh red roses in a dome, a ring of fresh white baby's breath (gypsophila), nude premium wrapping with a white mesh collar and a red organza ribbon.", "durability": "Fresh roses usually stay lovely for about 5 to 7 days in water.", "occasions": "Valentine's Day, anniversaries, birthdays, proposals, weddings and engagements, graduation, Mother's Day and just-because surprises.", "care": ["Unwrap, trim the stems at an angle and place them in clean water.", "Change the water every 2 days and keep the roses away from direct sun and aircon vents."], "includes": ["Premium fresh red roses (10 to 99 stalks)", "Your choice of filler: baby's breath, caspia or daisy", "Premium floral wrapping", "Decorative ribbon"], "instant": false, "preorder": true, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "10", "label": "10 Stalks", "note": "Simple and sweet", "add": 0}, {"id": "15", "label": "15 Stalks", "note": "Charming and thoughtful", "add": 70}, {"id": "20", "label": "20 Stalks", "note": "Classic and elegant", "add": 120}, {"id": "25", "label": "25 Stalks", "note": "Full and romantic", "add": 180}, {"id": "33", "label": "33 Stalks", "note": "Grand and impressive", "add": 300}, {"id": "52", "label": "52 Stalks", "note": "Luxurious and eye-catching", "add": 470}, {"id": "99", "label": "99 Stalks", "note": "Statement and unforgettable", "add": 670}]}, {"id": "filler", "title": "Best available filler", "hint": "(same price)", "options": [{"id": "babys-breath", "label": "Baby's Breath", "note": "Classic", "add": 0}, {"id": "caspia", "label": "Caspia", "note": "Elegant", "add": 0}, {"id": "daisy", "label": "Daisy", "note": "Fresh look", "add": 0}]}], "choiceNotes": ["Look, wrapping and baby's breath may vary slightly by season. Custom requests may change the price."], "tags": ["fresh flowers", "red rose", "baby's breath", "romantic", "proposal", "99 roses", "52 roses", "pre-order", "new"]},
  {"slug": "pastel-paradise-mixed-flower-bouquet", "sku": "BF-059", "name": "Pastel Paradise Mixed Flower Bouquet (Fresh)", "nameZh": "粉彩天堂混搭花束", "price": 499, "categories": ["fresh-flowers", "pre-order", "premium-bouquets", "birthday-flowers"], "images": ["/products/pastel-paradise-mixed-flower-bouquet/pastel-paradise-mixed-roses-tulips-bouquet-kl.webp", "/products/pastel-paradise-mixed-flower-bouquet/pastel-paradise-bouquet-pink-ribbon-top-view.webp"], "badge": "Fresh Flowers", "video": "/products/pastel-paradise-mixed-flower-bouquet/pastel-paradise-fresh-flower-bouquet.mp4", "videoDate": "2026-12-19", "short": "A grand mix of fresh roses in pastel and pink shades with tulips, carnations and blue oxypetalum, in white wrapping with a pink bow. Pre-order only.", "description": "Pastel Paradise is a world of colour in one bouquet. Fresh roses in lilac, peach, blush and hot pink sit with pink-and-white tulips, carnations and tiny sky-blue oxypetalum flowers, all wrapped in layers of white paper with a big pink satin bow. Choose 33, 52 or 99 stems. We order the flowers fresh for your date, so please pre-order on WhatsApp.", "design": "Mixed fresh roses (lilac, peach, blush and hot pink, including spray roses), bicolour tulips, carnations and blue oxypetalum, in layered white premium wrapping with a pink satin bow and small pink ribbon ties.", "durability": "Fresh roses and tulips usually stay lovely for about 5 to 7 days in water.", "occasions": "Birthdays, anniversaries, Valentine's Day, graduation, Mother's Day, congratulations and just-because gifts.", "care": ["Unwrap, trim the stems at an angle and place them in clean water.", "Change the water every 2 days and keep the bouquet away from direct sun and aircon vents."], "includes": ["Mixed fresh roses in pastel and pink shades", "Tulips, carnations and blue oxypetalum", "White premium wrapping", "Pink satin bow"], "instant": false, "preorder": true, "choices": [{"id": "size", "title": "Choose your size", "options": [{"id": "33", "label": "33 Stems", "note": "Sweet and colourful", "add": 0}, {"id": "52", "label": "52 Stems", "note": "Grand and impressive", "add": 200}, {"id": "99", "label": "99 Stems", "note": "The ultimate statement", "add": 500}]}], "choiceNotes": ["Flower types, colours and fillers may vary slightly with market availability, while keeping the same design and colour theme."], "tags": ["fresh flowers", "mixed flowers", "pastel", "tulip", "rose", "carnation", "birthday", "pre-order", "new"]},
  {"slug": "champagne-pearl-soap-rose-bouquet", "sku": "BF-060", "name": "Champagne Pearl Soap Rose Bouquet", "nameZh": "香槟珍珠香皂玫瑰花束", "price": 149, "compareAt": 159, "categories": ["premium-bouquets", "birthday-flowers", "anniversary-valentine-bouquets", "flowers-for-her"], "images": ["/products/champagne-pearl-soap-rose-bouquet/champagne-pearl-soap-rose-bouquet-kl.webp", "/products/champagne-pearl-soap-rose-bouquet/champagne-pearl-white-peach-roses-top-view.webp", "/products/champagne-pearl-soap-rose-bouquet/champagne-pearl-bouquet-details-large-size.webp"], "badge": "New Arrival", "short": "12 white and peach soap roses with little daisies, wrapped in textured champagne-gold paper and tied with a white satin ribbon.", "description": "Soft, calm and quietly luxurious. Champagne Pearl brings together 12 premium soap roses in pearl white and warm peach, with small daisies tucked between them. Layers of honeycomb-textured champagne-gold paper and beige wrapping frame the roses, and a long white satin ribbon finishes the base. It's a large bouquet that never wilts, so it stays pretty on a shelf for months.", "design": "12 soap roses in white and peach, daisy fillers, soft white filler, honeycomb-textured champagne-gold and beige wrapping, white satin ribbon. Large size.", "durability": "Soap roses keep their colour and shape for months, with no water needed.", "occasions": "Birthdays, anniversaries, Valentine's Day, Mother's Day, Father's Day, graduation, office gifts and everyday surprises.", "care": ["Keep in a cool, dry place away from direct sunlight and heat.", "Keep away from water and do not spray perfume on the petals."], "includes": ["12 soap roses (white and peach)", "Daisy fillers", "Soft white filler", "Textured champagne-gold and beige wrapping", "White satin ribbon"], "instant": true, "preorder": true, "tags": ["white roses", "peach roses", "champagne", "large", "soap flowers", "new"]},
  {"slug": "my-sweet-valentine-red-rose-bouquet", "sku": "BF-061", "name": "My Sweet Valentine Red Rose Bouquet (Soap)", "nameZh": "红粉香皂玫瑰情人节花束", "price": 130, "compareAt": 138, "categories": ["anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her", "christmas-new-year-flowers"], "images": ["/products/my-sweet-valentine-red-rose-bouquet/my-sweet-valentine-red-rose-bouquet-kl.webp", "/products/my-sweet-valentine-red-rose-bouquet/woman-holding-red-rose-valentine-bouquet.webp", "/products/my-sweet-valentine-red-rose-bouquet/red-pink-white-soap-roses-top-view.webp", "/products/my-sweet-valentine-red-rose-bouquet/my-sweet-valentine-soap-flower-bouquet-details.webp"], "badge": "New Arrival", "short": "Red and blush soap roses with white blooms and daisies, wrapped in red heart-print paper and black tissue.", "description": "Bold, romantic and full of heart. My Sweet Valentine mixes deep red and soft blush soap roses with creamy white blooms and tiny daisies. A red heart-print paper and black tissue frame the flowers, and a wine-red satin ribbon ties it all together. It's a soap flower bouquet, so the roses keep their colour for months.", "design": "Red and blush pink soap roses, white soap blooms, daisies, red heart-print wrapping, black tissue and a wine-red satin ribbon.", "durability": "Soap roses keep their colour and shape for months, with no water needed.", "occasions": "Valentine's Day, anniversaries, birthdays, New Year and romantic surprises.", "care": ["Keep in a cool, dry place away from direct sunlight.", "Keep away from water and do not spray perfume on the petals."], "includes": ["Red and blush soap roses", "White soap blooms", "Daisy fillers", "Red heart-print and black wrapping", "Wine-red satin ribbon"], "instant": true, "preorder": true, "tags": ["red roses", "valentine", "heart", "romantic", "soap flowers", "new"]},
  {"slug": "a-kiss-of-romance-pink-peach-rose-bouquet", "sku": "BF-062", "name": "A Kiss of Romance Pink & Peach Rose Bouquet (Soap)", "nameZh": "浪漫之吻香皂玫瑰花束", "price": 130, "compareAt": 139, "categories": ["anniversary-valentine-bouquets", "birthday-flowers", "flowers-for-her"], "images": ["/products/a-kiss-of-romance-pink-peach-rose-bouquet/a-kiss-of-romance-pink-peach-rose-bouquet-kl.webp", "/products/a-kiss-of-romance-pink-peach-rose-bouquet/blush-peach-soap-roses-daisies-top-view.webp"], "badge": "New Arrival", "short": "Blush pink and peach soap roses with white daisies and an orchid accent, in beige wrapping with a white mesh veil.", "description": "Soft, dreamy and a little bit shy. A Kiss of Romance gathers blush pink and peach soap roses with small white daisies and a pale orchid accent. Beige paper and a sheer white mesh wrap around the roses like a veil, and a pink satin ribbon ties the base. The colours feel gentle rather than loud, which makes it a lovely first-date or anniversary gift.", "design": "Blush pink and peach soap roses, white daisies, an orchid accent, beige layered wrapping with white mesh, pink satin ribbon.", "durability": "Soap roses keep their colour and shape for months, with no water needed.", "occasions": "Valentine's Day, anniversaries, birthdays, first dates and romantic surprises.", "care": ["Keep in a cool, dry place away from direct sunlight.", "Keep away from water and do not spray perfume on the petals."], "includes": ["Blush pink and peach soap roses", "White daisies", "Orchid accent", "Beige wrapping with white mesh", "Pink satin ribbon"], "instant": true, "preorder": true, "tags": ["pink roses", "peach roses", "romantic", "soft colours", "soap flowers", "new"]},
  {"slug": "the-pink-affair-15-pink-roses-bouquet", "sku": "BF-063", "name": "The Pink Affair 15 Pink Roses Bouquet (Soap)", "nameZh": "15朵粉色香皂玫瑰花束", "price": 108, "compareAt": 115, "categories": ["birthday-flowers", "anniversary-valentine-bouquets", "flowers-for-her"], "images": ["/products/the-pink-affair-15-pink-roses-bouquet/the-pink-affair-15-pink-roses-bouquet-kl.webp", "/products/the-pink-affair-15-pink-roses-bouquet/woman-holding-15-pink-roses-bouquet.webp", "/products/the-pink-affair-15-pink-roses-bouquet/15-pink-soap-roses-white-orchid-top-view.webp", "/products/the-pink-affair-15-pink-roses-bouquet/the-pink-affair-bouquet-side-view.webp"], "badge": "New Arrival", "short": "15 pink soap roses with a white orchid accent, white tissue, kraft and pink wrapping and a pink satin ribbon.", "description": "Fifteen pink roses, packed close together like a cloud. The Pink Affair pairs 15 pink soap roses with a white orchid accent in the middle. White tissue frames the roses, while kraft paper and a pink sheet wrap the outside, finished with a long pink satin ribbon. It's simple, pretty and very easy to love.", "design": "15 pink soap roses, a white orchid accent, white tissue, kraft and pink wrapping and a pink satin ribbon.", "durability": "Soap roses keep their colour and shape for months, with no water needed.", "occasions": "Birthdays, anniversaries, Valentine's Day, Mother's Day and graduations.", "care": ["Keep in a cool, dry place away from direct sunlight.", "Keep away from water and do not spray perfume on the petals."], "includes": ["15 pink soap roses", "White orchid accent", "White tissue", "Kraft and pink wrapping", "Pink satin ribbon"], "instant": true, "preorder": true, "tags": ["pink roses", "15 roses", "orchid", "birthday", "soap flowers", "new"]},
  {"slug": "beyond-friendship-black-white-rose-bouquet", "sku": "BF-064", "name": "Beyond Friendship Black & White Rose Bouquet (Soap)", "nameZh": "真挚情谊", "price": 80, "compareAt": 85, "categories": ["below-100", "birthday-flowers", "flowers-for-him"], "images": ["/products/beyond-friendship-black-white-rose-bouquet/beyond-friendship-black-white-rose-bouquet-kl.webp", "/products/beyond-friendship-black-white-rose-bouquet/woman-holding-black-white-soap-rose-bouquet.webp", "/products/beyond-friendship-black-white-rose-bouquet/black-white-roses-daisies-close-up.webp"], "badge": "New Arrival", "short": "Black and white soap roses with daisies and baby's breath, in lilac-grey wrapping with white and navy ribbons.", "description": "Black and white, side by side. Beyond Friendship mixes deep black and pure white soap roses with little daisies and golden baby's breath. Lilac-grey paper wraps the roses, white ribbons trail from the top, and a navy satin bow ties the base. It's a bold, modern bouquet for a friend, a partner or anyone who isn't into pink.", "design": "Black and white soap roses, daisies, golden baby's breath, lilac-grey wrapping, white ribbons and a navy satin bow.", "durability": "Soap roses keep their colour and shape for months, with no water needed.", "occasions": "Friendship, birthdays, farewells, appreciation and gifts for him.", "care": ["Keep away from direct sunlight, heat, water and moisture.", "Remove dust gently with a soft brush and store in a cool, dry place."], "includes": ["Black and white soap roses", "Daisies", "Golden baby's breath", "Lilac-grey wrapping", "White ribbons and a navy satin bow"], "instant": true, "preorder": true, "tags": ["black roses", "white roses", "friendship", "for him", "modern", "soap flowers", "new"]},
  {
    slug: "bouquet-protection-bag",
    sku: "BF-030",
    name: "Bouquet Protection Bag",
    price: 6,
    categories: ["add-ons"],
    images: ["/products/bouquet-protection-bag/bouquet-protection-bag-clear.webp"],
    short: "A thick clear carry bag with handles that keeps your bouquet safe.",
    description: "A thick, clear protective bag sized for your bouquet, with a flat bottom so it stands up and sturdy handles for carrying. Keeps your flowers safe and neat during delivery and on the way.",
    design: "Thick transparent bag with a flat base and handles.",
    durability: "Reusable.",
    occasions: "Add to any bouquet.",
    care: ["Wipe clean with a dry cloth."],
    includes: ["1 clear protection bag (sized to your bouquet)"],
    instant: true,
    preorder: true,
    tags: ["bag", "add on", "protection"],
  },
];

// Apply full product edits from the admin panel: edit, add or delete products.
const editable = ["name", "nameZh", "sku", "badge", "short", "description", "design", "durability", "occasions", "care", "includes", "size", "instant", "preorder", "categories", "images", "tags", "giftCard", "protectionBag"] as const;
for (const [slug, doc] of Object.entries(content.product)) {
  const i = products.findIndex((p) => p.slug === slug);
  if (doc.deleted) { if (i >= 0) products.splice(i, 1); continue; }
  const d = doc as Partial<Product>;
  if (i >= 0) {
    for (const k of editable) if (d[k] !== undefined && d[k] !== null) (products[i] as Record<string, unknown>)[k] = d[k];
  } else if (d.name && d.price !== undefined && Array.isArray(d.images) && d.images.length) {
    products.push({
      slug, sku: d.sku ?? "", name: d.name, price: Number(d.price), compareAt: d.compareAt, categories: d.categories ?? [], images: d.images,
      short: d.short ?? "", description: d.description ?? "", design: d.design ?? "", durability: d.durability ?? "", occasions: d.occasions ?? "",
      care: d.care ?? [], includes: d.includes ?? [], size: d.size, instant: d.instant ?? true, preorder: d.preorder ?? true, badge: d.badge,
      nameZh: d.nameZh, tags: d.tags, giftCard: d.giftCard, protectionBag: d.protectionBag,
    });
  }
}

// Apply edits saved in the admin panel (price, sale price, best seller on/off).
for (const p of products) {
  const o = overrides.products[p.slug];
  if (!o) continue;
  if (o.price !== undefined) p.price = o.price;
  if (o.compareAt !== undefined) p.compareAt = o.compareAt > p.price ? o.compareAt : undefined;
  if (o.bestSeller !== undefined) {
    const has = p.categories.includes("best-seller");
    if (o.bestSeller && !has) p.categories = ["best-seller", ...p.categories];
    if (!o.bestSeller && has) p.categories = p.categories.filter((c) => c !== "best-seller");
  }
}

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (slug: string) => products.filter((p) => p.categories.includes(slug));
/** Best sellers first, then the rest. */
export const featuredProducts = () => [...products].sort((a, b) => Number(b.categories.includes("best-seller")) - Number(a.categories.includes("best-seller")));
export const isAddOn = (p: Pick<Product, "categories">) => p.categories.includes("add-ons");

/** Only what a product card needs (sent to the browser on the Shop page instead of the full product). */
export type CardItem = Pick<Product, "slug" | "name" | "sku" | "price" | "compareAt" | "images" | "badge" | "instant" | "categories"> & {
  variants?: Pick<Variant, "id" | "label" | "swatch">[]; paperColours?: unknown[]; choices?: unknown[];
};
export const toCard = (p: Product): CardItem => ({
  slug: p.slug, name: p.name, sku: p.sku, price: p.price, compareAt: p.compareAt, images: p.images.slice(0, 2), badge: p.badge, instant: p.instant, categories: p.categories,
  ...(p.variants ? { variants: p.variants.map((v) => ({ id: v.id, label: v.label, swatch: v.swatch })) } : {}),
  ...(p.paperColours?.length ? { paperColours: [1] } : {}),
  ...(p.choices?.length ? { choices: [1] } : {}),
});
export const addOns = () => products.filter(isAddOn);
export const relatedProducts = (p: Product, n = 4) =>
  products
    .filter((x) => x.slug !== p.slug && !isAddOn(x))
    .map((x) => ({ x, score: x.categories.filter((c) => p.categories.includes(c)).length + (x.tags?.filter((t) => p.tags?.includes(t)).length ?? 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((r) => r.x);
/** Categories that currently have at least one product. */
export const hasProducts = (categorySlug: string) => products.some((p) => p.categories.includes(categorySlug));
