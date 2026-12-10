"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { PRODUCTS, getProductsByCategory } from "@/data/catalog";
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
  { label: "OUTERWEAR", slug: "outerwear", href: "/shop/outerwear" },
  { label: "LAYERS", slug: "layers", href: "/shop/layers" },
  { label: "BOTTOMS", slug: "bottoms", href: "/shop/bottoms" },
  { label: "ACCESSORIES", slug: "accessories", href: "/shop/accessories" },
];

const CATEGORY_COPY: Record<string, { title: string; subtitle: string }> = {
  all: {
    title: "DROP 01 ARCHIVE",
    subtitle: "Complete monochrome city uniform — outerwear, boiled knitwear, wide tailoring, and carry.",
  },
  men: {
    title: "MEN // UNIFORM",
    subtitle: "Architectural proportions engineered for daily movement across changing weather.",
  },
  women: {
    title: "WOMEN // UNIFORM",
    subtitle: "Unbound silhouettes with dropped shoulders, deep pleats, and fluid drape.",
  },
  outerwear: {
    title: "OUTERWEAR",
    subtitle: "Weather-treated 3-layer storm cotton and seam-sealed technical shells.",
  },
  layers: {
    title: "LAYERS & KNITS",
    subtitle: "7-gauge boiled extra-fine merino and double-faced melton overshirts.",
  },
  bottoms: {
    title: "BOTTOMS",
    subtitle: "Double-pleated virgin wool trousers and articulated micro-ripstop cargos.",
  },
  accessories: {
    title: "ACCESSORIES",
    subtitle: "1000D ballistic Cordura field carry and unstructured gabardine headwear.",
  },
};

export function ShopCatalogClient({
  activeCategory = "all",
}: {
  activeCategory?: string;
}) {
  const [sortBy, setSortBy] = useState<"featured" | "asc" | "desc">("featured");
  const [sizeFilter, setSizeFilter] = useState<string>("ALL");

  const meta = CATEGORY_COPY[activeCategory] ?? CATEGORY_COPY.all;

  const items = useMemo(() => {
    let list =
      activeCategory === "all"
        ? [...PRODUCTS]
        : getProductsByCategory(activeCategory);

    if (sizeFilter !== "ALL") {
      list = list.filter((p) => p.sizes.includes(sizeFilter));
    }

    if (sortBy === "asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [activeCategory, sortBy, sizeFilter]);

  return (
    <div className="min-h-screen bg-[#F5F5F3]">
      {/* Page Header */}
      <section className="bg-[#EBEAE8] border-b border-[#D4D3D0] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                VOYAGER // COLLECTION 01
              </span>
              <KineticHeadline
                as="h1"
                immediate
                lines={[meta.title]}
                className="mt-2 font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.015em] uppercase text-[#0A0A0A]"
              />
              <p className="mt-3 text-xs sm:text-sm text-neutral-600 max-w-lg">
                {meta.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-3 text-neutral-600">
              <DoodlePatternSpec />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
                {items.length} {items.length === 1 ? "PIECE" : "PIECES"}
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {CATEGORY_TABS.map((tab) => {
                const isActive = tab.slug === activeCategory;
                return (
                  <Link
                    key={tab.slug}
                    href={tab.href}
                    className={`rounded-lg px-3.5 py-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 ${
                      isActive
                        ? "bg-[#0A0A0A] text-white shadow-sm"
                        : "bg-transparent text-neutral-700 hover:bg-black/[0.06]"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            {/* Size & Sort Controls */}
            <div className="flex items-center gap-3">
              <select
                aria-label="Filter by size"
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="rounded-lg bg-transparent border border-black/15 hover:border-black/35 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase outline-none transition-colors cursor-pointer"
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
                className="rounded-lg bg-transparent border border-black/15 hover:border-black/35 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase outline-none transition-colors cursor-pointer"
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
            <p className="text-xs tracking-[0.2em] uppercase text-neutral-500">
              NO GARMENTS MATCH THE CURRENT FILTER.
            </p>
            <button
              type="button"
              onClick={() => {
                setSizeFilter("ALL");
                setSortBy("featured");
              }}
              className="mt-4 bg-[#0A0A0A] text-white text-[10px] tracking-[0.18em] uppercase px-5 py-2.5 cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <StaggerContainer
            key={`${activeCategory}-${sizeFilter}-${sortBy}`}
            immediate
            stagger={0.07}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10"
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
