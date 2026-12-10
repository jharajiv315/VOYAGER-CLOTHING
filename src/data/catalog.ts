export type CategorySlug =
  | "all"
  | "men"
  | "women"
  | "outerwear"
  | "layers"
  | "bottoms"
  | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  code: string;
  price: number;
  category: Exclude<CategorySlug, "all" | "men" | "women">;
  gender: ("men" | "women")[];
  image: string;
  editorialImage?: string;
  color: string;
  fabric: string;
  weightGsm: string;
  fit: string;
  sizes: string[];
  description: string;
  atelierNote: string;
  specs: string[];
  featuredInDailyRotation?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "vgr-01",
    slug: "trench-01",
    name: "TRENCH 01",
    code: "VGR-OTW-01",
    price: 240,
    category: "outerwear",
    gender: ["men", "women"],
    image: "/images/products/trench-01.png",
    editorialImage: "/images/editorial/hero-walker.png",
    color: "CHARCOAL SLATE",
    fabric: "3-Layer Water-Repellent Storm Cotton",
    weightGsm: "320 GSM",
    fit: "ARCHITECTURAL OVERSIZED",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Cut with a generous raglan sleeve and storm yoke that moves cleanly through transit. Double-welt pockets, concealed horn-finish placket, and detachable waist belt.",
    atelierNote: "Drafted with 14cm ease across the chest to layer effortlessly over heavy 7-gauge knits.",
    specs: [
      "100% High-Density Japanese Cotton Twill",
      "PFC-Free DWR Weather Coating",
      "Internal Passport & Transit Pocket",
      "Articulated Elbow Pleats",
    ],
    featuredInDailyRotation: true,
  },
  {
    id: "vgr-02",
    slug: "wide-trouser",
    name: "WIDE TROUSER",
    code: "VGR-BTM-02",
    price: 125,
    category: "bottoms",
    gender: ["men", "women"],
    image: "/images/products/wide-trouser.png",
    editorialImage: "/images/editorial/cat-bottoms.png",
    color: "OBSIDIAN BLACK",
    fabric: "Compact Virgin Wool & Technical Poly Blend",
    weightGsm: "285 GSM",
    fit: "WIDE STRAIGHT PLEATED",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Deep double front pleats create an unbroken vertical column from waist to shoe. Engineered for stride clearance and minimal creasing across long days.",
    atelierNote: "Hemmed with a 4cm blind stitch allowing clean tailoring adjustment without breaking drape.",
    specs: [
      "70% Virgin Wool / 30% Recycled Technical Poly",
      "Double Front Knife Pleats",
      "Concealed Hook-and-Bar Waist Closure",
      "Half-Lined Knee for Smooth Drape",
    ],
    featuredInDailyRotation: true,
  },
  {
    id: "vgr-03",
    slug: "layer-knit",
    name: "LAYER KNIT",
    code: "VGR-LYR-03",
    price: 110,
    category: "layers",
    gender: ["men", "women"],
    image: "/images/products/layer-knit.png",
    editorialImage: "/images/editorial/cat-layers.png",
    color: "ASH CHARCOAL",
    fabric: "7-Gauge Boiled Extra-Fine Merino",
    weightGsm: "460 GSM",
    fit: "BOXY DROPPED SHOULDER",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Lofty yet structured fisherman-rib crewneck spun from extra-fine boiled merino. Holds its silhouette on its own and slides cleanly beneath Trench 01.",
    atelierNote: "Linked at the collar with double-needle tubular rib to resist stretching over years of rotation.",
    specs: [
      "100% RWS Certified Extra-Fine Merino Wool",
      "7-Gauge Half-Cardigan Rib Knit",
      "Dropped Shoulder Architecture",
      "Pre-washed for Zero Shrinkage",
    ],
    featuredInDailyRotation: true,
  },
  {
    id: "vgr-04",
    slug: "field-bag",
    name: "FIELD BAG",
    code: "VGR-ACC-04",
    price: 85,
    category: "accessories",
    gender: ["men", "women"],
    image: "/images/products/field-bag.png",
    color: "MATTE BLACK",
    fabric: "1000D Ballistic Cordura Canvas",
    weightGsm: "340 GSM",
    fit: "ONE SIZE // 14L CAPACITY",
    sizes: ["ONE SIZE"],
    description:
      "A low-profile city courier bag built from abrasion-resistant ballistic canvas with anodized matte hardware and a padded 16-inch laptop sleeve.",
    atelierNote: "Stabilizer strap keeps load close to the ribcage during cycle or brisk foot commutes.",
    specs: [
      "1000D Weatherproof Cordura Nylon",
      "Anodized Aluminum Dual Buckles",
      "Padded 16\" Tech Compartment",
      "Quick-Release Seatbelt Webbing Strap",
    ],
    featuredInDailyRotation: true,
  },
  {
    id: "vgr-05",
    slug: "storm-parka",
    name: "STORM PARKA 02",
    code: "VGR-OTW-05",
    price: 265,
    category: "outerwear",
    gender: ["men", "women"],
    image: "/images/products/storm-parka.png",
    editorialImage: "/images/editorial/cat-outerwear.png",
    color: "CARBON BLACK",
    fabric: "3-Layer Seam-Sealed Ripstop Membrane",
    weightGsm: "210 GSM",
    fit: "RELAXED TECHNICAL",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Full storm protection stripped of loud outdoor branding. High architectural funnel collar, two-way waterproof zip, and articulated gusset sleeves.",
    atelierNote: "20,000mm hydrostatic head rating with micro-porous breathability for rapid subway-to-street shifts.",
    specs: [
      "3-Layer Japanese Ripstop Membrane",
      "100% Taped Interior Seams",
      "Two-Way AquaGuard Front Zip",
      "3-Point Sculpted Hood Drawcord",
    ],
  },
  {
    id: "vgr-06",
    slug: "box-overshirt",
    name: "BOX OVERSHIRT",
    code: "VGR-LYR-06",
    price: 155,
    category: "layers",
    gender: ["men", "women"],
    image: "/images/products/box-overshirt.png",
    editorialImage: "/images/editorial/feature-inbetween.png",
    color: "GRAPHITE GREY",
    fabric: "Double-Faced Melton Wool Blend",
    weightGsm: "390 GSM",
    fit: "CROPPED BOXY",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "The bridge between shirting and outerwear. Clean square hem, concealed snap buttons, and generous chest patch pockets cut from double-faced wool.",
    atelierNote: "Unlined hand-finished interior seams mean zero bulk when worn over a tee or under a coat.",
    specs: [
      "80% Melton Wool / 20% Recycled Polyamide",
      "Matte Rubberized Concealed Snaps",
      "Dual Chest Utility Pockets",
      "Straight Side-Vent Hem",
    ],
  },
  {
    id: "vgr-07",
    slug: "cargo-pant",
    name: "TRANSIT CARGO",
    code: "VGR-BTM-07",
    price: 145,
    category: "bottoms",
    gender: ["men", "women"],
    image: "/images/products/cargo-pant.png",
    editorialImage: "/images/editorial/lookbook-transit.png",
    color: "MATTE BLACK",
    fabric: "Brushed Heavyweight Cotton Ripstop",
    weightGsm: "310 GSM",
    fit: "WIDE ARTICULATED",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Flush-mounted bellows pockets lie flat until filled. Knee darts and hidden hem drawcords let you shift between wide drape and tapered cuff.",
    atelierNote: "Bar-tack reinforced stress points with tonal matte-black thread throughout.",
    specs: [
      "100% Organic Cotton Micro-Ripstop",
      "Flush Gusset Cargo Pockets",
      "Articulated Knee Tucks",
      "Convertible Hem Shock-Cord",
    ],
  },
  {
    id: "vgr-08",
    slug: "atelier-cap",
    name: "ATELIER CAP 01",
    code: "VGR-ACC-08",
    price: 55,
    category: "accessories",
    gender: ["men", "women"],
    image: "/images/products/atelier-cap.png",
    color: "INK BLACK",
    fabric: "Water-Repellent Brushed Wool Gabardine",
    weightGsm: "260 GSM",
    fit: "UNSTRUCTURED 6-PANEL",
    sizes: ["ONE SIZE"],
    description:
      "Low-crown unstructured six-panel cap crafted in water-repellent wool gabardine with tonal micro-embroidery and matte rear cinch buckle.",
    atelierNote: "Curved brim memory core packs flat inside the Field Bag without losing profile.",
    specs: [
      "100% Wool Gabardine Shell",
      "Cotton Twill Sweatband",
      "Matte Steel Rear Slider",
      "Tonal Embroidered Voyager Orbit Mark",
    ],
  },
];

export const CATEGORIES_TRIO = [
  {
    title: "OUTERWEAR",
    href: "/shop/outerwear",
    image: "/images/editorial/cat-outerwear.png",
    note: "01 // WEATHER SHELLS",
  },
  {
    title: "LAYERS",
    href: "/shop/layers",
    image: "/images/editorial/cat-layers.png",
    note: "02 // MERINO & WOOL",
  },
  {
    title: "BOTTOMS",
    href: "/shop/bottoms",
    image: "/images/editorial/cat-bottoms.png",
    note: "03 // WIDE TAILORING",
  },
];

export const LOOKBOOK_CHAPTERS = [
  {
    id: "01",
    title: "TRANSIT & FORM",
    subtitle: "Quiet armor for wind tunnels, station stairs, and early light.",
    location: "BRUTALIST QUARTER // 06:40 AM",
    image: "/images/editorial/lookbook-transit.png",
    featuredSlugs: ["trench-01", "wide-trouser", "field-bag"],
    annotation: "Layering 320GSM Storm Cotton over 7GG Boiled Merino creates thermal balance across 12°C shifts.",
  },
  {
    id: "02",
    title: "UNBOUND SILHOUETTE",
    subtitle: "Genderless proportions drafted around movement rather than rigid sizing.",
    location: "ATELIER STUDIO // DROP 01",
    image: "/images/editorial/cat-outerwear.png",
    featuredSlugs: ["storm-parka", "cargo-pant", "atelier-cap"],
    annotation: "Dropped shoulder seams and deep trouser pleats remove tension at the elbow and knee.",
  },
  {
    id: "03",
    title: "THE IN-BETWEEN",
    subtitle: "Weightless structure for seasons that refuse to sit still.",
    location: "CONCRETE ARCADE // 17:15 PM",
    image: "/images/editorial/feature-inbetween.png",
    featuredSlugs: ["box-overshirt", "layer-knit", "wide-trouser"],
    annotation: "Every seam, pocket, and closure is monochrome-matched so texture speaks before color.",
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
  return PRODUCTS.filter((p) => p.category === c);
}
