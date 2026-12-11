"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  PRODUCTS,
  COLOR_FAMILY_FILTERS,
  getProductsByCategory,
} from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import {
  KineticHeadline,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";
import { DoodlePatternSpec } from "./DoodleAccents";

const CATEGORY_TABS = [
  { label: "ALL", slug: "all", href: "/shop" },
  { label: "MEN", slug: "men", href: "/shop/men" },
  { label: "WOMEN", slug: "women", href: "/shop/women" },
  { label: "SHIRTS & KNITS", slug: "shirts", href: "/shop/shirts" },
  { label: "OUTERWEAR", slug: "outerwear", href: "/shop/outerwear" },
  { label: "BOTTOMS", slug: "bottoms", href: "/shop/bottoms" },
  { label: "ACCESSORIES", slug: "accessories", href: "/shop/accessories" },
];

const CATEGORY_COPY: Record<string, { title: string; subtitle: string }> = {
  all: {
    title: "DROP 01 ARCHIVE",
    subtitle:
      "31 modular pieces across Menswear and Womenswear — muted earth tones, deep jewel shades, soft pastels, and architectural neutrals.",
  },
  men: {
    title: "MENSWEAR // COLLECTION",
    subtitle:
      "5 shirts & knits, 5 weather shells & tailored outerwear, 4 wide pleated bottoms, and 1 ballistic carry piece.",
  },
  women: {
    title: "WOMENSWEAR // COLLECTION",
    subtitle:
      "5 silk blouses & cashmere knits, 5 camel & storm outerwear silhouettes, 4 pleated bottoms, and 2 leather/gabardine accessories.",
  },
  outerwear: {
    title: "OUTERWEAR",
    subtitle:
      "10 weather-treated 3-layer storm shells, double-faced camel overcoats, and brushed flannel utility blazers.",
  },
  shirts: {
    title: "SHIRTS & KNITS",
    subtitle:
      "10 combed merino polos, chambray overshirts, mulberry silk blouses, brushed cashmere cardigans, and boiled knits.",
  },
  layers: {
    title: "SHIRTS & KNITS",
    subtitle:
      "10 combed merino polos, chambray overshirts, mulberry silk blouses, brushed cashmere cardigans, and boiled knits.",
  },
  bottoms: {
    title: "BOTTOMS",
    subtitle:
      "8 compact virgin wool trousers, articulated micro-ripstop cargos, and sunray heat-set knife-pleat skirts.",
  },
  accessories: {
    title: "ACCESSORIES",
    subtitle:
      "Tuscan vegetable-tanned totes, 1000D ballistic Cordura field carry, and unstructured gabardine caps.",
  },
};

export function ShopCatalogClient({
  activeCategory = "all",
}: {
  activeCategory?: string;
}) {
  const [sortBy, setSortBy] = useState<"featured" | "asc" | "desc">("featured");
  const [sizeFilter, setSizeFilter] = useState<string>("ALL");
  const [colorFamily, setColorFamily] = useState<string>("all");

  const meta = CATEGORY_COPY[activeCategory] ?? CATEGORY_COPY.all;

  const items = useMemo(() => {
    let list =
      activeCategory === "all"
        ? [...PRODUCTS]
        : getProductsByCategory(activeCategory);

    if (sizeFilter !== "ALL") {
      list = list.filter((p) => p.sizes.includes(sizeFilter));
    }

    if (colorFamily !== "all") {
      list = list.filter((p) =>
        p.variants.some((v) => v.family === colorFamily)
      );
    }

    if (sortBy === "asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [activeCategory, sortBy, sizeFilter, colorFamily]);

  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#666057]">
                VOYAGER // COLLECTION 01
              </span>
              <KineticHeadline
                as="h1"
                immediate
                lines={[meta.title]}
                className="mt-2 font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.015em] uppercase text-[#1F1D1A]"
              />
              <p className="mt-3 text-xs sm:text-sm text-[#5C564E] max-w-xl">
                {meta.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-3 text-[#666057]">
              <DoodlePatternSpec className="text-[#8A7256]" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
                {items.length} {items.length === 1 ? "PIECE" : "PIECES"}
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 pt-6 border-t border-[#D7D0C4] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {CATEGORY_TABS.map((tab) => {
                const isActive = tab.slug === activeCategory;
                return (
                  <Link
                    key={tab.slug}
                    href={tab.href}
                    className={`rounded-lg px-3.5 py-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 ${
                      isActive
                        ? "bg-[#1A1815] text-[#FAF8F4] shadow-sm"
                        : "bg-transparent text-[#5C564E] hover:bg-[#E9E4DA]"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            {/* Color Family, Size & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by color tone"
                value={colorFamily}
                onChange={(e) => setColorFamily(e.target.value)}
                className="rounded-lg bg-[#FAF8F4]/70 border border-[#D7D0C4] hover:border-[#8A7256] px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#1F1D1A] outline-none transition-colors cursor-pointer"
              >
                {COLOR_FAMILY_FILTERS.map((cf) => (
                  <option key={cf.id} value={cf.id}>
                    TONE: {cf.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by size"
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="rounded-lg bg-[#FAF8F4]/70 border border-[#D7D0C4] hover:border-[#8A7256] px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#1F1D1A] outline-none transition-colors cursor-pointer"
              >
                <option value="ALL">SIZE: ALL</option>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="ONE SIZE">ONE SIZE</option>
              </select>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "featured" | "asc" | "desc")
                }
                className="rounded-lg bg-[#FAF8F4]/70 border border-[#D7D0C4] hover:border-[#8A7256] px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#1F1D1A] outline-none transition-colors cursor-pointer"
              >
                <option value="featured">SORT: FEATURED</option>
                <option value="asc">PRICE: LOW TO HIGH</option>
                <option value="desc">PRICE: HIGH TO LOW</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        {items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#666057]">
              NO GARMENTS MATCH THE CURRENT FILTER.
            </p>
            <button
              type="button"
              onClick={() => {
                setSizeFilter("ALL");
                setColorFamily("all");
                setSortBy("featured");
              }}
              className="mt-4 rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] tracking-[0.18em] uppercase px-5 py-2.5 cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <StaggerContainer
            key={activeCategory}
            immediate
            stagger={0.06}
            className={`grid gap-x-4 sm:gap-x-6 gap-y-10 ${
              items.length <= 3
                ? "grid-cols-1 sm:grid-cols-3"
                : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            }`}
          >
            {items.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>
    </div>
  );
}
