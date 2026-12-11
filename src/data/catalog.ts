export type CategorySlug =
  | "all"
  | "men"
  | "women"
  | "shirts"
  | "outerwear"
  | "bottoms"
  | "accessories";

export interface ProductColorVariant {
  name: string;
  slug: string;
  hex: string;
  family: "earth" | "green" | "blue" | "jewel" | "pastel" | "neutral";
  image: string; // Full studio garment view
  swatchImage: string; // Rectangular swatch preview
  wornImage?: string; // Product-focused on-model portrait in this colorway
  detailShots: [string, string, string]; // 3 distinct tailoring & fabric macro views
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  code: string;
  price: number;
  category: Exclude<CategorySlug, "all" | "men" | "women">;
  gender: ("men" | "women")[];
  image: string; // Default studio garment preview (zero Landing Page models)
  detailImage: string; // Macro tailoring cross-fade preview on card hover
  wornImage?: string; // Default product-focused on-model portrait
  color: string;
  variants: ProductColorVariant[];
  fabric: string;
  weightGsm: string;
  fit: string;
  sizes: string[];
  description: string;
  atelierNote: string;
  specs: string[];
  featuredInDailyRotation?: boolean;
}

const SIZE_PRICE_DELTA: Record<string, number> = {
  XS: -6,
  S: 0,
  M: 4,
  L: 10,
  XL: 16,
  "ONE SIZE": 0,
};

export function getPriceForSize(basePrice: number, size: string): number {
  return basePrice + (SIZE_PRICE_DELTA[size] ?? 0);
}

type Family = ProductColorVariant["family"];

function buildVariant(
  prefix: string,
  name: string,
  slug: string,
  hex: string,
  family: Family,
  wornImage?: string
): ProductColorVariant {
  const stem = `${prefix}-${slug}`;
  return {
    name,
    slug,
    hex,
    family,
    image: `/images/products/variants/${stem}.png`,
    swatchImage: `/images/products/details/${stem}-d1.png`,
    ...(wornImage ? { wornImage } : {}),
    detailShots: [
      `/images/products/details/${stem}-d1.png`,
      `/images/products/details/${stem}-d2.png`,
      `/images/products/details/${stem}-d3.png`,
    ],
  };
}

function rotateVariants(
  variants: ProductColorVariant[],
  startIndex: number
): ProductColorVariant[] {
  return [
    ...variants.slice(startIndex),
    ...variants.slice(0, startIndex),
  ];
}

// Reusable Studio Silhouette Palettes (60 color-dyed studio garments + 180 macro details)
const KNIT_POLO_VARIANTS = [
  buildVariant("men-knit-polo", "SAGE OLIVE", "sage-olive", "#626C56", "green"),
  buildVariant("men-knit-polo", "MIDNIGHT NAVY", "midnight-navy", "#1F2A3A", "blue"),
  buildVariant("men-knit-polo", "BURNT OCHRE", "burnt-ochre", "#A66A38", "earth"),
  buildVariant("men-knit-polo", "OATMEAL ECRU", "oatmeal-ecru", "#E5DFD2", "neutral"),
];

const BOX_OVERSHIRT_VARIANTS = [
  buildVariant("box-overshirt", "POWDER CHAMBRAY", "powder-chambray", "#8EA5B8", "pastel"),
  buildVariant("box-overshirt", "WARM CAMEL", "warm-camel", "#A5835F", "earth", "/images/products/worn/camel-coat-men.png"),
  buildVariant("box-overshirt", "OXBLOOD", "oxblood", "#592A2E", "jewel"),
  buildVariant("box-overshirt", "CHARCOAL", "charcoal", "#32302D", "neutral"),
];

const LAYER_KNIT_VARIANTS = [
  buildVariant("layer-knit", "BURNT TERRACOTTA", "burnt-terracotta", "#8D482E", "earth", "/images/products/worn/men-merino-crew-terracotta.png"),
  buildVariant("layer-knit", "SAGE MIST", "sage-mist", "#879A8B", "green"),
  buildVariant("layer-knit", "OXBLOOD PLUM", "oxblood-plum", "#4E2A33", "jewel"),
  buildVariant("layer-knit", "WARM IVORY", "warm-ivory", "#E8E2D5", "neutral"),
];

const PARKA_VARIANTS = [
  buildVariant("storm-parka", "DEEP PINE", "deep-pine", "#233B31", "green", "/images/products/gallery/storm-parka-deep-pine-m2.png"),
  buildVariant("storm-parka", "SLATE STEEL", "slate-steel", "#485D6E", "blue", "/images/products/gallery/storm-parka-slate-steel-m2.png"),
  buildVariant("storm-parka", "WARM SAND", "warm-sand", "#BCA98D", "earth", "/images/products/gallery/storm-parka-warm-sand-m2.png"),
  buildVariant("storm-parka", "CARBON UMBER", "carbon-umber", "#302D2A", "neutral", "/images/products/gallery/storm-parka-carbon-umber-m2.png"),
];

const TRENCH_VARIANTS = [
  buildVariant("trench-01", "MOSS OLIVE", "moss-olive", "#4A583E", "green", "/images/products/worn/trench-moss-olive.png"),
  buildVariant("trench-01", "WARM CAMEL", "warm-camel", "#A88864", "earth", "/images/products/worn/camel-coat-men.png"),
  buildVariant("trench-01", "MIDNIGHT INDIGO", "midnight-indigo", "#222E40", "blue"),
  buildVariant("trench-01", "ESPRESSO CHARCOAL", "espresso-charcoal", "#2B2825", "neutral"),
];

const BLAZER_VARIANTS = [
  buildVariant("men-utility-blazer", "SLATE NAVY", "slate-navy", "#2C394B", "blue"),
  buildVariant("men-utility-blazer", "MOSS OLIVE", "moss-olive", "#4C5840", "green"),
  buildVariant("men-utility-blazer", "ESPRESSO UMBER", "espresso-umber", "#3E322B", "earth"),
  buildVariant("men-utility-blazer", "TAUPE STONE", "taupe-stone", "#9E9487", "neutral"),
];

const TROUSER_VARIANTS = [
  buildVariant("wide-trouser", "MIDNIGHT NAVY", "midnight-navy", "#1F2A3A", "blue", "/images/products/gallery/wide-trouser-midnight-navy-m1.png"),
  buildVariant("wide-trouser", "OATMEAL ECRU", "oatmeal-ecru", "#E4DEC9", "pastel", "/images/products/gallery/wide-trouser-oatmeal-ecru-m1.png"),
  buildVariant("wide-trouser", "TAUPE STONE", "taupe-stone", "#8F8578", "earth", "/images/products/gallery/wide-trouser-taupe-stone-m1.png"),
  buildVariant("wide-trouser", "WARM CHARCOAL", "warm-charcoal", "#2E2C29", "neutral", "/images/products/gallery/wide-trouser-warm-charcoal-m1.png"),
];

const CARGO_VARIANTS = [
  buildVariant("cargo-pant", "CLAY STONE", "clay-stone", "#B2A594", "earth"),
  buildVariant("cargo-pant", "DEEP OLIVE", "deep-olive", "#3E4B37", "green"),
  buildVariant("cargo-pant", "MIDNIGHT NAVY", "midnight-navy", "#1F2A3A", "blue"),
  buildVariant("cargo-pant", "PEAT BLACK", "peat-black", "#262422", "neutral"),
];

const FIELD_BAG_VARIANTS = [
  buildVariant("field-bag", "ESPRESSO BARK", "espresso-bark", "#4A3A2F", "earth"),
  buildVariant("field-bag", "MOSS OLIVE", "moss-olive", "#4B5940", "green"),
  buildVariant("field-bag", "SLATE BLUE", "slate-blue", "#465868", "blue"),
  buildVariant("field-bag", "OBSIDIAN", "obsidian", "#22201E", "neutral"),
];

const SILK_BLOUSE_VARIANTS = [
  buildVariant("women-silk-blouse", "POWDER SKY", "powder-sky", "#AFC2D2", "pastel"),
  buildVariant("women-silk-blouse", "CHAMPAGNE ECRU", "champagne-ecru", "#EAE1CF", "neutral", "/images/products/worn/women-champagne-blouse.png"),
  buildVariant("women-silk-blouse", "MUTED BLUSH", "muted-blush", "#D6B7B3", "pastel"),
  buildVariant("women-silk-blouse", "MIDNIGHT INDIGO", "midnight-indigo", "#232F42", "blue"),
];

const CARDIGAN_VARIANTS = [
  buildVariant("women-cardigan", "DUSTY LAVENDER", "dusty-lavender", "#9B91A8", "pastel"),
  buildVariant("women-cardigan", "BURNT TERRACOTTA", "burnt-terracotta", "#8D482E", "earth"),
  buildVariant("women-cardigan", "SAGE MIST", "sage-mist", "#879A8B", "green"),
  buildVariant("women-cardigan", "WARM IVORY", "warm-ivory", "#E8E2D5", "neutral"),
];

const DRAPED_COAT_VARIANTS = [
  buildVariant("women-draped-coat", "WARM CAMEL", "warm-camel", "#AE8961", "earth", "/images/products/worn/women-camel-coat.png"),
  buildVariant("women-draped-coat", "DUSTY ROSEWOOD", "dusty-rosewood", "#93666A", "jewel"),
  buildVariant("women-draped-coat", "ESPRESSO BARK", "espresso-bark", "#3D3028", "earth"),
  buildVariant("women-draped-coat", "DEEP PINE", "deep-pine", "#253D32", "green"),
];

const PLEATED_SKIRT_VARIANTS = [
  buildVariant("women-pleated-skirt", "OXBLOOD", "oxblood", "#592A2E", "jewel", "/images/products/gallery/knife-pleat-skirt-oxblood-m1.png"),
  buildVariant("women-pleated-skirt", "MIDNIGHT NAVY", "midnight-navy", "#1F2A3A", "blue", "/images/products/gallery/knife-pleat-skirt-midnight-navy-m1.png"),
  buildVariant("women-pleated-skirt", "MOSS OLIVE", "moss-olive", "#4A583E", "green", "/images/products/gallery/knife-pleat-skirt-moss-olive-m1.png"),
  buildVariant("women-pleated-skirt", "OATMEAL STONE", "oatmeal-stone", "#D8D0C2", "neutral", "/images/products/gallery/knife-pleat-skirt-oatmeal-stone-m1.png"),
];

const SCULPTED_TOTE_VARIANTS = [
  buildVariant("women-sculpted-tote", "SADDLE COGNAC", "saddle-cognac", "#9C5B34", "earth"),
  buildVariant("women-sculpted-tote", "MOSS OLIVE", "moss-olive", "#4B5940", "green"),
  buildVariant("women-sculpted-tote", "ESPRESSO NOIR", "espresso-noir", "#2B2521", "neutral"),
  buildVariant("women-sculpted-tote", "TAUPE STONE", "taupe-stone", "#9E9487", "neutral"),
];

const ATELIER_CAP_VARIANTS = [
  buildVariant("atelier-cap", "DUSTY ROSEWOOD", "dusty-rosewood", "#93666A", "jewel", "/images/products/worn/atelier-cap-dusty-rosewood.png"),
  buildVariant("atelier-cap", "DEEP PINE", "deep-pine", "#253D32", "green", "/images/products/worn/atelier-cap-deep-pine.png"),
  buildVariant("atelier-cap", "MIDNIGHT NAVY", "midnight-navy", "#1F2A3A", "blue", "/images/products/worn/atelier-cap-midnight-navy.png"),
  buildVariant("atelier-cap", "WARM ECRU", "warm-ecru", "#E4DDD0", "neutral", "/images/products/worn/atelier-cap-warm-ecru.png"),
];

function fromVariantSet(
  config: Omit<Product, "image" | "detailImage" | "wornImage" | "color" | "variants"> & {
    variants: ProductColorVariant[];
  }
): Product {
  const lead = config.variants[0];
  const anyWorn = lead.wornImage ?? config.variants.find((v) => v.wornImage)?.wornImage;
  return {
    ...config,
    image: lead.image,
    detailImage: lead.detailShots[0],
    ...(anyWorn ? { wornImage: anyWorn } : {}),
    color: lead.name,
  };
}

export const PRODUCTS: Product[] = [
  // =========================================================================
  // MENSWEAR COLLECTION — 15 DISTINCT PIECES (5 SHIRTS, 5 OUTERWEAR, 4 BOTTOMS, 1 CARRY)
  // Zero Landing Page models reused anywhere below
  // =========================================================================

  // --- MEN'S SHIRTS & TOPS (5) ---
  fromVariantSet({
    id: "vgr-m-sh-01",
    slug: "men-knit-polo",
    name: "MERINO KNIT POLO",
    code: "VGR-M-SHT-01",
    price: 135,
    category: "shirts",
    gender: ["men"],
    variants: KNIT_POLO_VARIANTS,
    fabric: "14-Gauge Extra-Fine Combed Merino",
    weightGsm: "260 GSM",
    fit: "RELAXED TAILORED",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Seamless open-placket polo knitted in combed Italian merino yarn with tubular rib cuffs and breathable city drape.",
    atelierNote:
      "Fully fashioned saddle shoulders sit smoothly beneath structured utility blazers and trenches.",
    specs: [
      "100% RWS Combed Extra-Fine Merino",
      "Clean Buttonless Atelier Placket",
      "Tuber-Linked Collars & Cuffs",
      "Naturally Crease-Resistant Yarn",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-sh-02",
    slug: "men-open-collar-polo",
    name: "ATELIER OPEN-COLLAR POLO",
    code: "VGR-M-SHT-02",
    price: 130,
    category: "shirts",
    gender: ["men"],
    variants: rotateVariants(KNIT_POLO_VARIANTS, 1),
    fabric: "High-Twist Sea-Island Cotton & Merino",
    weightGsm: "245 GSM",
    fit: "BOX DRAPE",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Crisp navy fine-gauge knit polo finished with dry-hand twisted yarns for structured collar hold all day.",
    atelierNote:
      "High-twist yarns prevent pilling while keeping a cool matte surface against skin.",
    specs: [
      "High-Twist Italian Knit Jersey",
      "Wide Johnny-Collar Geometry",
      "Side Hem Splits for Airflow",
      "Garment Washed for Zero Shrinkage",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-sh-03",
    slug: "men-box-overshirt",
    name: "BOXY CHAMBRAY OVERSHIRT",
    code: "VGR-M-SHT-03",
    price: 155,
    category: "shirts",
    gender: ["men"],
    variants: BOX_OVERSHIRT_VARIANTS,
    fabric: "Brushed Heavyweight Selvedge Twill",
    weightGsm: "310 GSM",
    fit: "SQUARE BOXY CUT",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Cropped architectural overshirt cut from garment-dyed chambray twill with oversized horn buttons and chest pocket.",
    atelierNote:
      "Functions effortlessly buttoned as a standalone shirt or open as a mid-layer shell.",
    specs: [
      "310 GSM Brushed Cotton Twill",
      "Matte Natural Corozo Buttons",
      "Single Chest Utility Pocket",
      "Dropped Shoulder Gusset",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-sh-04",
    slug: "men-melton-shirt",
    name: "CAMEL MELTON WORK SHIRT",
    code: "VGR-M-SHT-04",
    price: 165,
    category: "shirts",
    gender: ["men"],
    variants: rotateVariants(BOX_OVERSHIRT_VARIANTS, 1),
    fabric: "Double-Milled Wool & Brushed Cotton",
    weightGsm: "340 GSM",
    fit: "RELAXED BOXY",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Warm camel tonal work shirt with double-needle chain stitching, straight hem, and tactile brushed face.",
    atelierNote:
      "Piece-dyed in small vats to preserve depth along felled shoulder seams.",
    specs: [
      "340 GSM Brushed Melton Twill",
      "Reinforced Bar-Tack Pocket",
      "Two-Button Adjustable Cuffs",
      "Straight Vent Hem",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-sh-05",
    slug: "men-merino-crew",
    name: "BOILED MERINO CREW KNIT",
    code: "VGR-M-SHT-05",
    price: 120,
    category: "shirts",
    gender: ["men"],
    variants: LAYER_KNIT_VARIANTS,
    fabric: "7-Gauge Boiled Extra-Fine Merino",
    weightGsm: "460 GSM",
    fit: "BOXY ARCHITECTURAL",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Dense 7-gauge half-cardigan sweater knitted from rich terracotta boiled merino with clean saddle seams.",
    atelierNote:
      "Warm water milling locks fibers to trap air without bulk under coats.",
    specs: [
      "100% Biella Boiled Merino Wool",
      "High-Density Rib Collar & Hem",
      "Pre-Shrunk Milled Finish",
      "Zero Synthetic Fibers",
    ],
  }),

  // --- MEN'S OUTERWEAR (5) ---
  fromVariantSet({
    id: "vgr-m-otw-01",
    slug: "men-storm-parka",
    name: "STORM PARKA 02",
    code: "VGR-M-OTW-01",
    price: 265,
    category: "outerwear",
    gender: ["men"],
    featuredInDailyRotation: true,
    variants: PARKA_VARIANTS,
    fabric: "3-Layer Seam-Sealed Ripstop Shell",
    weightGsm: "210 GSM",
    fit: "TECHNICAL RELAXED",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Engineered for horizontal coastal wind and rain with articulated sleeves, storm peak hood, and sealed seams.",
    atelierNote:
      "Tested to 15,000mm waterproof rating while maintaining matte silent cloth movement.",
    specs: [
      "3-Layer Micro-Ripstop Membrane",
      "100% Internal Seam Taping",
      "Two-Way Watertight Front Zip",
      "Underarm Breathability Gussets",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-otw-02",
    slug: "men-slate-shell",
    name: "SLATE TECHNICAL SHELL",
    code: "VGR-M-OTW-02",
    price: 255,
    category: "outerwear",
    gender: ["men"],
    variants: rotateVariants(PARKA_VARIANTS, 1),
    fabric: "PFC-Free Bonded Weather Nylon",
    weightGsm: "205 GSM",
    fit: "MODULAR OVERSIZED",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Mineral slate-steel technical rain shell with concealed storm placket, cinch cord lock hood, and slant pockets.",
    atelierNote:
      "Cut generously to layer cleanly over boiled merino knits and overshirts.",
    specs: [
      "205 GSM Bonded Ripstop Shell",
      "Concealed Magnetic Storm Flap",
      "Articulated Elbow Tucks",
      "Internal Passport Zip Pocket",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-otw-03",
    slug: "men-storm-trench",
    name: "ARCHITECTURAL STORM TRENCH",
    code: "VGR-M-OTW-03",
    price: 245,
    category: "outerwear",
    gender: ["men"],
    variants: TRENCH_VARIANTS,
    fabric: "3-Layer Storm-Treated Organic Cotton",
    weightGsm: "320 GSM",
    fit: "RELAXED OVERCOAT",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Double-breasted storm trench cut from high-density Moss Olive cotton gabardine with removable tie belt.",
    atelierNote:
      "Deep back storm shield and raglans give unrestricted transit stride.",
    specs: [
      "320 GSM Japanese Gabardine",
      "DWR Rain-Shedding Finish",
      "Detachable Tie Belt + Horn Buttons",
      "Half-Lined Breathable Back Yoke",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-otw-04",
    slug: "men-camel-mac",
    name: "CAMEL BELTED MAC COAT",
    code: "VGR-M-OTW-04",
    price: 260,
    category: "outerwear",
    gender: ["men"],
    variants: rotateVariants(TRENCH_VARIANTS, 1),
    fabric: "Combed Weatherproof Cotton Twill",
    weightGsm: "325 GSM",
    fit: "TAILORED DRAPE",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Warm camel longline city coat with structured lapels, buttoned storm tabs, and welt hand-warmer pockets.",
    atelierNote:
      "Warm alabaster-compatible dye tone engineered to pair effortlessly with navy and stone tailoring.",
    specs: [
      "High-Density Peached Twill",
      "Buttoned Sleeve Storm Straps",
      "Two Internal Wallet Pockets",
      "Single Rear Vent with Button Tab",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-otw-05",
    slug: "men-utility-blazer",
    name: "FLANNEL UTILITY BLAZER",
    code: "VGR-M-OTW-05",
    price: 220,
    category: "outerwear",
    gender: ["men"],
    variants: BLAZER_VARIANTS,
    fabric: "Brushed Portuguese Wool-Cotton Flannel",
    weightGsm: "310 GSM",
    fit: "UNSTRUCTURED TAILORED",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Unlined soft-shoulder city jacket combining three patch utility pockets with clean notched lapels.",
    atelierNote:
      "Deconstructed canvas construction drapes like an overshirt while holding blazer poise.",
    specs: [
      "310 GSM Brushed Wool Flannel",
      "Zero Shoulder Padding Construction",
      "Horn Button Fastening",
      "Bound Internal French Seams",
    ],
  }),

  // --- MEN'S BOTTOMS (4) ---
  fromVariantSet({
    id: "vgr-m-btm-01",
    slug: "men-wide-trouser",
    name: "WIDE PLEAT WOOL TROUSER",
    code: "VGR-M-BTM-01",
    price: 135,
    category: "bottoms",
    gender: ["men"],
    featuredInDailyRotation: true,
    variants: TROUSER_VARIANTS,
    fabric: "Compact Virgin Wool Blend",
    weightGsm: "285 GSM",
    fit: "WIDE STRAIGHT LEG",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Double front-pleated tailored trouser in deep midnight navy with clean straight silhouette and horn waist tab.",
    atelierNote:
      "Crease-recovery wool blend falls vertically without bagging at the knees.",
    specs: [
      "285 GSM Virgin Wool-Tech Blend",
      "Double Front Atelier Pleats",
      "Corozo Button Extended Waist Tab",
      "Half-Lined to Knee for Smooth Drape",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-btm-02",
    slug: "men-ecru-trouser",
    name: "ECRU RELAXED TAILORED PANT",
    code: "VGR-M-BTM-02",
    price: 130,
    category: "bottoms",
    gender: ["men"],
    variants: rotateVariants(TROUSER_VARIANTS, 1),
    fabric: "Unbleached Cotton-Wool Gabardine",
    weightGsm: "295 GSM",
    fit: "RELAXED STRAIGHT",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Warm oatmeal ecru wide trouser cut with crisp central press line and deep side-entry slash pockets.",
    atelierNote:
      "Opaque woven lining from waist to mid-thigh ensures clean travertine tone.",
    specs: [
      "295 GSM Italian Gabardine",
      "Pressed Permanent Center Crease",
      "Internal Drawcord Waist Option",
      "Deep French Fly Closure",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-btm-03",
    slug: "men-field-cargo",
    name: "RIPSTOP FIELD CARGO",
    code: "VGR-M-BTM-03",
    price: 150,
    category: "bottoms",
    gender: ["men"],
    variants: CARGO_VARIANTS,
    fabric: "Organic Cotton Micro-Ripstop",
    weightGsm: "240 GSM",
    fit: "RELAXED TAPER",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Clay stone articulated cargo trousers featuring flat expandable bellows pockets and drawstring ankle toggles.",
    atelierNote:
      "Knee dart construction gives clean profile seated or striding up flights.",
    specs: [
      "240 GSM Organic Micro-Ripstop",
      "Concealed Flap Bellows Pockets",
      "Articulated Knee Shaping Darts",
      "Convertible Hem Drawcords",
    ],
  }),
  fromVariantSet({
    id: "vgr-m-btm-04",
    slug: "men-olive-cargo",
    name: "OLIVE ARTICULATED CARGO",
    code: "VGR-M-BTM-04",
    price: 155,
    category: "bottoms",
    gender: ["men"],
    variants: rotateVariants(CARGO_VARIANTS, 1),
    fabric: "Garment-Dyed Military Ripstop",
    weightGsm: "250 GSM",
    fit: "UTILITY STRAIGHT",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Deep olive utility pant washed for broken-in hand feel with reinforced seat panel and matte snap flaps.",
    atelierNote:
      "High-wear bar-tacks anchor pocket corners cleanly with zero external logos.",
    specs: [
      "250 GSM Heavy Military Ripstop",
      "Double-Layered Seat Reinforcement",
      "Matte Oxidized Brass Snaps",
      "Structured Belt Loops",
    ],
  }),

  // --- MEN'S ACCESSORIES (1) ---
  fromVariantSet({
    id: "vgr-m-acc-01",
    slug: "men-field-bag",
    name: "CORDURA MESSENGER BAG",
    code: "VGR-M-ACC-01",
    price: 95,
    category: "accessories",
    gender: ["men"],
    variants: FIELD_BAG_VARIANTS,
    fabric: "1000D Matte Ballistic Cordura",
    weightGsm: "340 GSM",
    fit: "16L CROSSBODY CARRY",
    sizes: ["ONE SIZE"],
    description:
      "Low-profile espresso messenger featuring fidlock aluminum magnetic buckles and padded 16-inch sleeve.",
    atelierNote:
      "Waterproof seam-bound interior keeps notebooks and camera bodies dry.",
    specs: [
      "1000D Water-Resistant Ballistic Weave",
      "Fidlock Magnetic Aluminum Buckles",
      "Quick-Release Seatbelt Strap",
      "Padded 16-Inch Laptop Compartment",
    ],
  }),

  // =========================================================================
  // WOMENSWEAR COLLECTION — 16 DISTINCT PIECES (5 SHIRTS, 5 OUTERWEAR, 4 BOTTOMS, 2 CARRY/HEAD)
  // =========================================================================

  // --- WOMEN'S SHIRTS & TOPS (5) ---
  fromVariantSet({
    id: "vgr-w-sh-01",
    slug: "women-silk-blouse",
    name: "MULBERRY SILK BLOUSE",
    code: "VGR-W-SHT-01",
    price: 145,
    category: "shirts",
    gender: ["women"],
    variants: SILK_BLOUSE_VARIANTS,
    fabric: "19-Momme Matte Sandwashed Silk Crepe",
    weightGsm: "155 GSM",
    fit: "FLUID DRAPE",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Fluid powder-sky button blouse with concealed mother-of-pearl placket, French seams, and relaxed cuffs.",
    atelierNote:
      "Enzyme sandwashed finish yields a powdery velvety lustre without high shine.",
    specs: [
      "100% 19-Momme Grade-6A Mulberry Silk",
      "Concealed Horn & Pearl Placket",
      "French-Seamed Internal Tailoring",
      "Dropped Back Yoke Box Pleat",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-sh-02",
    slug: "women-champagne-shirt",
    name: "CHAMPAGNE DRAPED SHIRT",
    code: "VGR-W-SHT-02",
    price: 150,
    category: "shirts",
    gender: ["women"],
    variants: rotateVariants(SILK_BLOUSE_VARIANTS, 1),
    fabric: "Fluid Silk Crepe de Chine",
    weightGsm: "160 GSM",
    fit: "TAILORED FLUID",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Warm champagne ecru tailored silk shirt cut with softly pointed atelier collar and lengthened barrel cuffs.",
    atelierNote:
      "Layers seamlessly under double-faced camel overcoats or tucked into pleats.",
    specs: [
      "Grade-6A Sandwashed Silk Crepe",
      "Extended Atelier Cuff Proportions",
      "Curved Shirt-Tail Side Splits",
      "Single-Needle 18-SPI Topstitching",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-sh-03",
    slug: "women-cashmere-cardigan",
    name: "BRUSHED CASHMERE CARDIGAN",
    code: "VGR-W-SHT-03",
    price: 160,
    category: "shirts",
    gender: ["women"],
    featuredInDailyRotation: true,
    variants: CARDIGAN_VARIANTS,
    fabric: "Brushed Extra-Fine Merino & Cashmere",
    weightGsm: "390 GSM",
    fit: "SOFT CROPPED",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Soft dusty-lavender button cardigan knitted from lofted cashmere blend with marbled tonal corozo buttons.",
    atelierNote:
      "Combed gently on teasel cylinders for cloud-soft halo while preserving rib recovery.",
    specs: [
      "80% RWS Merino / 20% Mongolian Cashmere",
      "Wide Ribbed Placket & Waisted Hem",
      "Natural Horn-Toned Buttons",
      "Pre-Steamed Minimal-Pill Knit",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-sh-04",
    slug: "women-terracotta-cardigan",
    name: "TERRACOTTA RIB CARDIGAN",
    code: "VGR-W-SHT-04",
    price: 155,
    category: "shirts",
    gender: ["women"],
    variants: rotateVariants(CARDIGAN_VARIANTS, 1),
    fabric: "Lofty Boiled Merino Cashmere",
    weightGsm: "400 GSM",
    fit: "RELAXED BOXY",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Earthy burnt-terracotta button knit cardigan shaped with raglan sleeves and clean V-neck layering proportion.",
    atelierNote:
      "Dyed in spiced mineral earth pigment for rich autumn warmth.",
    specs: [
      "Italian Spun Merino-Cashmere Yarn",
      "Seamless Raglan Sleeve Shaping",
      "Structured Double-Knit Placket",
      "Soft-Wash Anti-Pilling Treatment",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-sh-05",
    slug: "women-sage-knit",
    name: "SAGE LOFTY MERINO KNIT",
    code: "VGR-W-SHT-05",
    price: 125,
    category: "shirts",
    gender: ["women"],
    variants: rotateVariants(LAYER_KNIT_VARIANTS, 1),
    fabric: "7-Gauge Boiled Merino",
    weightGsm: "440 GSM",
    fit: "SCULPTED RELAXED",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Pastel sage-mist crewneck jumper in half-cardigan stitch with subtle high crew collar and plush texture.",
    atelierNote:
      "Softer rib tension at cuffs and hem gives effortless blouson drape.",
    specs: [
      "100% Extra-Fine Italian Merino",
      "Half-Cardigan Architectural Stitch",
      "Tubular Elasticated Collar",
      "Hand-Finished Linked Seams",
    ],
  }),

  // --- WOMEN'S OUTERWEAR (5) ---
  fromVariantSet({
    id: "vgr-w-otw-01",
    slug: "women-camel-coat",
    name: "DOUBLE-FACED CAMEL COAT",
    code: "VGR-W-OTW-01",
    price: 285,
    category: "outerwear",
    gender: ["women"],
    featuredInDailyRotation: true,
    variants: DRAPED_COAT_VARIANTS,
    fabric: "Hand-Split Virgin Wool & Cashmere",
    weightGsm: "520 GSM",
    fit: "SCULPTED WRAP BELTED",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Tailored camel overcoat crafted from double-faced Biella wool and cashmere with hand-split invisible seams.",
    atelierNote:
      "Zero synthetic interlining ensures whisper-quiet movement and effortless drape.",
    specs: [
      "90% Virgin Wool / 10% Cashmere Double-Face",
      "Hand-Split Artisanal Seaming",
      "Sculpted Notch Lapels & Tie Belt",
      "Deep Slanted Welt Pockets",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-otw-02",
    slug: "women-rosewood-coat",
    name: "ROSEWOOD BELTED OVERCOAT",
    code: "VGR-W-OTW-02",
    price: 290,
    category: "outerwear",
    gender: ["women"],
    variants: rotateVariants(DRAPED_COAT_VARIANTS, 1),
    fabric: "Double-Faced Wool & Cashmere",
    weightGsm: "520 GSM",
    fit: "LONGLINE DRAPED",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Dusty rosewood wrap coat featuring generous storm lapels, wide tie sash, and supple brushed wool finish.",
    atelierNote:
      "Subtle muted mineral jewel dye lifts winter wardrobes without harsh brightness.",
    specs: [
      "520 GSM Double-Faced Wool-Cashmere",
      "Single-Row Interior Stay Button",
      "Hand-Turned Pocket Facings",
      "Relaxed Raglan Armhole",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-otw-03",
    slug: "women-olive-trench",
    name: "BELTED OLIVE TRENCH",
    code: "VGR-W-OTW-03",
    price: 250,
    category: "outerwear",
    gender: ["women"],
    variants: TRENCH_VARIANTS,
    fabric: "3-Layer Water-Repellent Gabardine",
    weightGsm: "310 GSM",
    fit: "TAILORED WRAP TRENCH",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Moss olive rain trench refined for womenswear proportions with cinch sleeve tabs and sweeping A-line hem.",
    atelierNote:
      "Seam-sealed inner membrane shields against unexpected squalls without rustling.",
    specs: [
      "310 GSM Waterproof Organic Cotton",
      "Horn Buckled Cuffs & Waist Belt",
      "Back Pleated Vent with Stay Button",
      "Interior Chest Security Pocket",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-otw-04",
    slug: "women-pine-parka",
    name: "PINE SEAM-SEALED PARKA",
    code: "VGR-W-OTW-04",
    price: 265,
    category: "outerwear",
    gender: ["women"],
    variants: PARKA_VARIANTS,
    fabric: "3-Layer Japanese Micro-Ripstop",
    weightGsm: "210 GSM",
    fit: "SCULPTED A-LINE",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Technical weatherproof shell in deep botanical pine with storm visor hood, waterproof zips, and adjustable cuffs.",
    atelierNote:
      "Breathable 3-layer weave moves heat smoothly across brisk commutes.",
    specs: [
      "15,000mm Waterproof Membrane",
      "Full Ultrasonic Seam Sealing",
      "Internal Waist Drawcord Cinch",
      "Matte Rubberized Snap Placket",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-otw-05",
    slug: "women-tailored-blazer",
    name: "RELAXED TAILORED BLAZER",
    code: "VGR-W-OTW-05",
    price: 225,
    category: "outerwear",
    gender: ["women"],
    variants: rotateVariants(BLAZER_VARIANTS, 1),
    fabric: "Soft-Milled Wool & Cotton Flannel",
    weightGsm: "305 GSM",
    fit: "RELAXED SINGLE-BREASTED",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Moss olive unstructured flannel blazer cut with soft drape through the waist and utilitarian hip patch pockets.",
    atelierNote:
      "Pairs equally well belted over pleated skirts or loose over mulberry silk blouses.",
    specs: [
      "305 GSM Milled Flannel Twill",
      "Butterfly Back Cotton Lining",
      "Real Corozo Two-Button Front",
      "Clean Convertible Pocket Flaps",
    ],
  }),

  // --- WOMEN'S BOTTOMS (4) ---
  fromVariantSet({
    id: "vgr-w-btm-01",
    slug: "women-pleated-skirt",
    name: "SUNRAY KNIFE-PLEAT SKIRT",
    code: "VGR-W-BTM-01",
    price: 145,
    category: "bottoms",
    gender: ["women"],
    variants: PLEATED_SKIRT_VARIANTS,
    fabric: "High-Twist Japanese Wool-Gabardine",
    weightGsm: "270 GSM",
    fit: "HIGH-WAISTED A-LINE",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Precision sunray knife pleats in rich oxblood release cleanly from a flat structured waistband with fluid stride.",
    atelierNote:
      "Permanent heat-set pleats hold crisp vertical lines after travel.",
    specs: [
      "270 GSM Japanese Wool-Gabardine",
      "Permanent Sunray Knife Pleats",
      "Concealed Invisible Side Zip",
      "Full Anti-Static Cupro Lining",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-btm-02",
    slug: "women-navy-skirt",
    name: "NAVY ARCHITECTURAL SKIRT",
    code: "VGR-W-BTM-02",
    price: 145,
    category: "bottoms",
    gender: ["women"],
    variants: rotateVariants(PLEATED_SKIRT_VARIANTS, 1),
    fabric: "Crisp Virgin Wool-Gabardine Twill",
    weightGsm: "275 GSM",
    fit: "MID-CALF A-LINE",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Midnight navy pleated midi skirt engineered for sharp movement with weighted blind hem and contoured waist.",
    atelierNote:
      "Balances weightless fluidity with structured tailoring crease retention.",
    specs: [
      "100% High-Twist Wool Twill",
      "Contoured Grosgrain Waist Interior",
      "Precision Rolled Pleat Edges",
      "Breathable Bemberg Cupro Lining",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-btm-03",
    slug: "women-stone-trouser",
    name: "STONE WIDE WOOL TROUSER",
    code: "VGR-W-BTM-03",
    price: 135,
    category: "bottoms",
    gender: ["women"],
    variants: rotateVariants(TROUSER_VARIANTS, 2),
    fabric: "Compact Virgin Wool Blend",
    weightGsm: "285 GSM",
    fit: "HIGH-RISE WIDE LEG",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Taupe stone high-waisted double-pleat trouser with elongating front creases and relaxed full-length drape.",
    atelierNote:
      "Balanced stone tint bridges warm camel coats and pastel silk blouses.",
    specs: [
      "285 GSM Italian Virgin Wool",
      "High-Waist Extended Tab Closure",
      "Deep Welted Back Pockets",
      "Silky Half-Lined Knee Panel",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-btm-04",
    slug: "women-studio-cargo",
    name: "UTILITY STUDIO CARGO",
    code: "VGR-W-BTM-04",
    price: 150,
    category: "bottoms",
    gender: ["women"],
    variants: rotateVariants(CARGO_VARIANTS, 2),
    fabric: "Peached Cotton Micro-Ripstop",
    weightGsm: "235 GSM",
    fit: "HIGH-RISE RELAXED",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Streamlined midnight navy ripstop cargo tailored with slim flat thigh pockets and toggle ankle adjusters.",
    atelierNote:
      "Brushed peached weave softens military utility into an architectural silhouette.",
    specs: [
      "235 GSM Organic Cotton Ripstop",
      "Flush Streamlined Thigh Pockets",
      "Button-Adjust Waist Side Tabs",
      "Toggle Hem Versatility",
    ],
  }),

  // --- WOMEN'S ACCESSORIES (2) ---
  fromVariantSet({
    id: "vgr-w-acc-01",
    slug: "women-sculpted-tote",
    name: "SCULPTED SADDLE TOTE",
    code: "VGR-W-ACC-01",
    price: 185,
    category: "accessories",
    gender: ["women"],
    variants: SCULPTED_TOTE_VARIANTS,
    fabric: "Full-Grain Vegetable-Tanned Calfskin",
    weightGsm: "3.2 MM",
    fit: "ARCHITECTURAL TOTE",
    sizes: ["ONE SIZE"],
    description:
      "Architectural saddle cognac carryall cut from Tuscan vegetable-tanned leather with raw painted edges and brass clasp.",
    atelierNote:
      "Reinforced bridle-leather base develops a rich warm patina over daily rotation.",
    specs: [
      "Tuscan Vegetable-Tanned Leather",
      "Suede-Bonded Interior Divider",
      "Solid Brushed Brass Stud Hardware",
      "Fits 14-Inch Laptop + Folio",
    ],
  }),
  fromVariantSet({
    id: "vgr-w-acc-02",
    slug: "women-atelier-cap",
    name: "ATELIER GABARDINE CAP",
    code: "VGR-W-ACC-02",
    price: 58,
    category: "accessories",
    gender: ["women"],
    variants: ATELIER_CAP_VARIANTS,
    fabric: "Water-Repellent Cotton Gabardine",
    weightGsm: "290 GSM",
    fit: "UNSTRUCTURED 6-PANEL",
    sizes: ["ONE SIZE"],
    description:
      "Dusty rosewood low-profile 6-panel cap crafted in the same Japanese weather-treated gabardine as our trenches.",
    atelierNote:
      "Soft unbuckled crown packs flat into tote pockets without creasing.",
    specs: [
      "290 GSM Storm Cotton Gabardine",
      "Embroidered Tonal Vent Eyelets",
      "Brushed Metal Micro-Slider Strap",
      "Soft Organic Cotton Sweatband",
    ],
  }),
];

export const COLOR_FAMILY_FILTERS = [
  { id: "all", label: "ALL TONES" },
  { id: "earth", label: "EARTH & CAMEL" },
  { id: "green", label: "OLIVE & PINE" },
  { id: "blue", label: "NAVY & SLATE" },
  { id: "jewel", label: "OXBLOOD & PLUM" },
  { id: "pastel", label: "SOFT PASTELS" },
  { id: "neutral", label: "STONE & CHARCOAL" },
] as const;

export const CATEGORIES_TRIO = [
  {
    title: "OUTERWEAR",
    href: "/shop/outerwear",
    image: "/images/editorial/cat-outerwear.png",
    note: "01 // 10 COATS & SHELLS",
  },
  {
    title: "SHIRTS & KNITS",
    href: "/shop/shirts",
    image: "/images/editorial/cat-layers.png",
    note: "02 // 10 SHIRTS & KNITS",
  },
  {
    title: "BOTTOMS",
    href: "/shop/bottoms",
    image: "/images/editorial/cat-bottoms.png",
    note: "03 // 8 TROUSERS & SKIRTS",
  },
];

export const LOOKBOOK_CHAPTERS = [
  {
    id: "01",
    title: "TRANSIT & FORM // MENSWEAR",
    subtitle:
      "Warm camel wool coats, deep pine storm shells, and midnight navy tailoring cut for brisk city movement.",
    location: "ATELIER DISTRICT · MENSWEAR",
    image: "/images/editorial/lookbook-transit.png",
    featuredSlugs: ["men-storm-parka", "men-box-overshirt", "men-wide-trouser"],
    annotation:
      "Menswear pairs technical ripstop weather shells with structured camel overcoats and wide virgin-wool pleats.",
  },
  {
    id: "02",
    title: "FLUID ARCHITECTURE // WOMENSWEAR",
    subtitle:
      "Sculpted camel wrap coats, brushed cashmere cardigans, mulberry silk, and sunray knife-pleated skirts.",
    location: "ATELIER STUDIO · WOMENSWEAR",
    image: "/images/editorial/lookbook-women.png",
    featuredSlugs: [
      "women-camel-coat",
      "women-cashmere-cardigan",
      "women-pleated-skirt",
    ],
    annotation:
      "Womenswear balances soft double-faced camel wool and cashmere knitwear with structured oxblood pleats.",
  },
  {
    id: "03",
    title: "THE IN-BETWEEN",
    subtitle:
      "Transitional layers and deep pine shells for forecasts that refuse to sit still.",
    location: "TRAVERTINE ARCADE · DROP 01",
    image: "/images/editorial/cat-outerwear.png",
    featuredSlugs: ["men-storm-trench", "women-sage-knit", "men-olive-cargo"],
    annotation:
      "Deep pine, moss olive, sage mist, and clay stone harmonize against quiet travertine stone.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  const c = category.toLowerCase();
  if (c === "all") return PRODUCTS;
  if (c === "men" || c === "women") {
    return PRODUCTS.filter((p) => p.gender.includes(c));
  }
  // Support /shop/layers alias transparently
  if (c === "layers") {
    return PRODUCTS.filter((p) => p.category === "shirts");
  }
  return PRODUCTS.filter((p) => p.category === c);
}
