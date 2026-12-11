"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useMemo } from "react";
import { Heart, Check, Ruler, ShieldCheck } from "lucide-react";
import { Product, PRODUCTS, getPriceForSize } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import {
  KineticHeadline,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeVariant =
    product.variants[selectedVariantIdx] ?? product.variants[0];

  // Always 4 structured views per colorway:
  // If this exact colorway has an on-model focus portrait -> [Model Focus, Studio Garment, Detail 1, Detail 2]
  // If only another colorway has a silhouette worn fit -> [Studio Garment, Detail 1, Detail 2, On-Model Silhouette Focus]
  // Otherwise -> [Studio Garment, Collar, Drape, Trim Macro]
  const galleryShots = useMemo(() => {
    const exactWorn = activeVariant.wornImage;
    const fallbackWorn = product.wornImage;

    if (exactWorn) {
      return [
        {
          src: exactWorn,
          alt: `${product.name} worn in ${activeVariant.name} — fit focus`,
        },
        {
          src: activeVariant.image,
          alt: `${product.name} in ${activeVariant.name} — full studio silhouette`,
        },
        {
          src: activeVariant.detailShots[0],
          alt: `${product.name} in ${activeVariant.name} — collar and construction`,
        },
        {
          src: activeVariant.detailShots[1],
          alt: `${product.name} in ${activeVariant.name} — tailoring and drape`,
        },
      ];
    }

    if (fallbackWorn) {
      return [
        {
          src: activeVariant.image,
          alt: `${product.name} in ${activeVariant.name} — full studio silhouette`,
        },
        {
          src: activeVariant.detailShots[0],
          alt: `${product.name} in ${activeVariant.name} — collar and construction`,
        },
        {
          src: activeVariant.detailShots[1],
          alt: `${product.name} in ${activeVariant.name} — tailoring and drape`,
        },
        {
          src: fallbackWorn,
          alt: `${product.name} on-model silhouette fit focus`,
        },
      ];
    }

    return [
      {
        src: activeVariant.image,
        alt: `${product.name} in ${activeVariant.name} — full silhouette`,
      },
      {
        src: activeVariant.detailShots[0],
        alt: `${product.name} in ${activeVariant.name} — collar and construction`,
      },
      {
        src: activeVariant.detailShots[1],
        alt: `${product.name} in ${activeVariant.name} — tailoring and drape`,
      },
      {
        src: activeVariant.detailShots[2],
        alt: `${product.name} in ${activeVariant.name} — fabric and trim finish`,
      },
    ];
  }, [activeVariant, product.name, product.wornImage]);

  const currentShot = galleryShots[activeShotIdx] ?? galleryShots[0];
  const livePrice = getPriceForSize(product.price, selectedSize);
  const liked = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.gender[0] === product.gender[0]
  ).slice(0, 4);

  const handleAdd = () => {
    addToCart(
      product,
      selectedSize,
      1,
      activeVariant.name,
      activeVariant.image,
      livePrice
    );
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Clean Breadcrumb */}
      <div className="border-b border-[#D7D0C4] bg-[#F4F1EA]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-3.5 flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#666057]">
          <Link href="/" className="hover:text-[#1F1D1A] transition-colors">
            HOME
          </Link>
          <span>/</span>
          <Link
            href={
              product.gender.length === 1
                ? `/shop/${product.gender[0]}`
                : `/shop/${product.category}`
            }
            className="hover:text-[#1F1D1A] transition-colors"
          >
            {product.gender.length === 1 ? product.gender[0] : product.category}
          </Link>
          <span>/</span>
          <span className="text-[#1F1D1A] font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Main Well-Mannered Product Split */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left: 4-Preview Structured Gallery (2 Model Angles + 2 Garment Angles) */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          {/* Primary Stage */}
          <div className="relative aspect-[4/4.8] w-full rounded-2xl bg-[#E9E4DA] overflow-hidden group shadow-[0_18px_40px_-22px_rgba(31,29,26,0.14)]">
            <Image
              src={currentShot.src}
              alt={currentShot.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>

          {/* 4 Thumbnail Previews */}
          <div className="grid grid-cols-4 gap-3">
            {galleryShots.map((shot, idx) => {
              const isSelected = activeShotIdx === idx;
              return (
                <button
                  key={shot.alt + idx}
                  type="button"
                  onClick={() => setActiveShotIdx(idx)}
                  aria-label={shot.alt}
                  className={`aspect-[4/4.6] rounded-xl bg-[#E9E4DA] relative overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#1F1D1A] ring-1 ring-[#1F1D1A]/20"
                      : "border-transparent hover:border-[#8A7256]/60 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 1024px) 22vw, 13vw"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Structured Editorial Purchase Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col divide-y divide-[#D7D0C4]">
          {/* 1. Title, Department & Dynamic Size-Based Price */}
          <div className="pb-6">
            <div className="flex items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-[#666057]">
              <span>
                {product.gender.length > 1
                  ? "UNISEX"
                  : product.gender[0] === "women"
                  ? "WOMENSWEAR"
                  : "MENSWEAR"}
              </span>
              <span>{product.weightGsm}</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              lines={[product.name]}
              className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-[0.01em] uppercase text-[#1F1D1A]"
            />

            <div className="mt-2.5 flex items-baseline gap-3">
              <p className="text-2xl font-semibold text-[#1F1D1A] transition-all duration-200">
                ${livePrice}
              </p>
              {livePrice !== product.price && (
                <span className="text-[11px] tracking-[0.12em] uppercase text-[#7A7267]">
                  Adjusted for size {selectedSize}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4B463F]">
              {product.description}
            </p>
          </div>

          {/* 2. Rectangular Model-Wearing Colorway Preview Switcher */}
          <div className="py-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1F1D1A]">
                Selected Color:{" "}
                <span className="font-normal text-[#5C564E]">
                  {activeVariant.name}
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {product.variants.map((variant, idx) => {
                const isActive = idx === selectedVariantIdx;
                return (
                  <button
                    key={variant.slug}
                    type="button"
                    onClick={() => {
                      setSelectedVariantIdx(idx);
                      setActiveShotIdx(0);
                    }}
                    title={variant.name}
                    aria-label={`Select color ${variant.name}`}
                    className={`relative w-[60px] h-[76px] rounded-xl p-0.5 bg-[#FAF8F4] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-[1.5px] border-[#1F1D1A] shadow-sm"
                        : "border border-[#D7D0C4] hover:border-[#8A7256]"
                    }`}
                  >
                    <div className="relative w-full h-full rounded-[9px] overflow-hidden bg-[#E9E4DA]">
                      <Image
                        src={variant.image}
                        alt={`${product.name} in ${variant.name}`}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Size Selector & Actions */}
          <div className="py-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F1D1A]">
                Size: <span className="font-normal text-[#5C564E]">{selectedSize}</span>
              </span>
              <Link
                href="/size-guide"
                className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#666057] hover:text-[#1F1D1A] underline underline-offset-4 transition-colors"
              >
                <Ruler className="w-3.5 h-3.5" /> SIZE GUIDE
              </Link>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg text-[11px] font-semibold tracking-[0.16em] uppercase border transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-[#1A1815] text-[#FAF8F4] border-[#1A1815] shadow-sm"
                        : "bg-transparent text-[#1F1D1A] border-[#D7D0C4] hover:border-[#8A7256] hover:bg-[#F4F1EA]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-stretch gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[11px] font-semibold tracking-[0.22em] uppercase py-4 px-6 hover:bg-[#2C2823] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(26,24,21,0.42)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" /> ADDED TO BAG
                  </>
                ) : (
                  `ADD TO BAG — $${livePrice}`
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="w-14 rounded-lg border border-[#D7D0C4] hover:border-[#1F1D1A]/50 hover:bg-[#F4F1EA] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={liked ? "#1F1D1A" : "none"}
                />
              </button>
            </div>
          </div>

          {/* 4. Material, Fit & Atelier Note */}
          <div className="py-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase text-[#1F1D1A]">
                <span>FABRIC &amp; CONSTRUCTION</span>
                <span className="font-normal text-[#666057]">{product.fit}</span>
              </div>
              <p className="text-xs font-medium text-[#4B463F] mt-2">
                {product.fabric}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#5C564E]">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[#8A7256] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs leading-relaxed text-[#666057] pt-2">
              {product.atelierNote}
            </p>
          </div>

          {/* 5. Client Care Footer Line */}
          <div className="pt-5 flex items-center gap-2.5 text-[10px] tracking-[0.16em] uppercase text-[#5C564E]">
            <ShieldCheck className="w-4 h-4 text-[#1F1D1A] shrink-0" strokeWidth={1.4} />
            <span>COMPLIMENTARY 30-DAY RETURNS &amp; EXPRESS DISPATCH</span>
          </div>
        </div>
      </section>

      {/* Complete The Uniform */}
      <section className="border-t border-[#D7D0C4] bg-[#F4F1EA] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl tracking-[0.04em] uppercase text-[#1F1D1A]">
              COMPLETE THE UNIFORM
            </h2>
            <Link
              href="/shop"
              className="text-[11px] font-semibold tracking-[0.18em] uppercase border-b border-[#1F1D1A] pb-0.5 hover:opacity-65 transition-opacity"
            >
              VIEW ARCHIVE
            </Link>
          </div>
          <StaggerContainer
            stagger={0.09}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {related.map((item) => (
              <StaggerItem key={item.id}>
                <ProductCard product={item} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
