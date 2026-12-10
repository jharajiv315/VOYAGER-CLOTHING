"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Heart, Check, Ruler, ShieldCheck } from "lucide-react";
import { Product, PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import {
  KineticHeadline,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";
import { DoodleCalloutArrow, DoodlePatternSpec } from "./DoodleAccents";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [activeView, setActiveView] = useState<"studio" | "editorial">("studio");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const liked = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, selectedSize, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="bg-[#F5F5F3] min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-black/10 bg-[#EBEAE8]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-3.5 flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-neutral-600">
          <Link href="/" className="hover:text-black">
            HOME
          </Link>
          <span>/</span>
          <Link href={`/shop/${product.category}`} className="hover:text-black">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-black font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Main Product Split */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-[4/4.3] w-full rounded-2xl bg-[#E1E0DE] overflow-hidden group shadow-[0_18px_40px_-22px_rgba(10,10,10,0.16)]">
            <Image
              src={
                activeView === "editorial" && product.editorialImage
                  ? product.editorialImage
                  : product.image
              }
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                activeView === "editorial"
                  ? "object-cover object-top"
                  : "object-contain p-8 sm:p-12"
              }`}
            />

            <div className="absolute top-4 left-4 rounded-lg font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-700 bg-[#F5F5F3]/90 backdrop-blur-sm px-3 py-1.5">
              {product.code} // {product.weightGsm}
            </div>
          </div>

          {/* Thumbnail Switcher if Editorial image exists */}
          {product.editorialImage && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setActiveView("studio")}
                className={`aspect-square rounded-xl bg-[#E1E0DE] relative overflow-hidden border transition-all duration-300 cursor-pointer ${
                  activeView === "studio"
                    ? "border-black/70 shadow-sm"
                    : "border-transparent hover:border-black/20"
                }`}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} studio flat lay`}
                  fill
                  className="object-contain p-3"
                />
                <span className="absolute bottom-1.5 left-2 rounded-md bg-[#F5F5F3]/85 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] uppercase">
                  01 STUDIO
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView("editorial")}
                className={`aspect-square rounded-xl bg-[#E1E0DE] relative overflow-hidden border transition-all duration-300 cursor-pointer ${
                  activeView === "editorial"
                    ? "border-black/70 shadow-sm"
                    : "border-transparent hover:border-black/20"
                }`}
              >
                <Image
                  src={product.editorialImage}
                  alt={`${product.name} on model`}
                  fill
                  className="object-cover object-top"
                />
                <span className="absolute bottom-1.5 left-2 rounded-md bg-[#F5F5F3]/85 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] uppercase">
                  02 ON FORM
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Right Specification & Purchase Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500">
                {product.color}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-neutral-500">
                FIT: {product.fit}
              </span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              lines={[product.name]}
              className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-[0.01em] uppercase text-[#0A0A0A]"
            />

            <p className="mt-2 text-xl font-semibold text-[#0A0A0A]">
              ${product.price}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-neutral-700">
              {product.description}
            </p>

            {/* Atelier Handwritten-Style Tailor's Note */}
            <div className="mt-6 p-4 rounded-xl bg-[#EBEAE8] border border-black/[0.08]">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-neutral-600">
                  ATELIER PATTERN NOTE
                </span>
                <DoodlePatternSpec />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                {product.atelierNote}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                  SELECT SIZE — {selectedSize}
                </span>
                <Link
                  href="/size-guide"
                  className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-neutral-600 hover:text-black underline underline-offset-4"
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
                          ? "bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm"
                          : "bg-transparent text-[#0A0A0A] border-black/15 hover:border-black/40 hover:bg-black/[0.03]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-stretch gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-lg bg-[#0A0A0A] text-white text-[11px] font-semibold tracking-[0.22em] uppercase py-4 px-6 hover:bg-neutral-800 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(10,10,10,0.45)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" /> ADDED TO BAG
                  </>
                ) : (
                  `ADD TO BAG — $${product.price}`
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="w-14 rounded-lg border border-black/15 hover:border-black/40 hover:bg-black/[0.03] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={liked ? "#0A0A0A" : "none"}
                />
              </button>
            </div>

            {/* Fabric & Construction Specs */}
            <div className="mt-8 pt-6 border-t border-black/10">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[11px] font-bold tracking-[0.18em] uppercase">
                  MATERIAL & CONSTRUCTION
                </h2>
                <DoodleCalloutArrow label={product.weightGsm} />
              </div>
              <p className="text-xs font-medium text-neutral-800 mb-3">
                {product.fabric}
              </p>
              <ul className="space-y-2 text-xs text-neutral-600">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 bg-black shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-black/10 flex items-center gap-2.5 text-[11px] tracking-[0.14em] uppercase text-neutral-600">
              <ShieldCheck className="w-4 h-4 text-black shrink-0" strokeWidth={1.4} />
              <span>COMPLIMENTARY 30-DAY RETURNS & EXPRESS DISPATCH</span>
            </div>
          </div>
        </div>
      </section>

      {/* Complete The Uniform */}
      <section className="border-t border-black/10 bg-[#EBEAE8] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl tracking-[0.04em] uppercase">
              COMPLETE THE UNIFORM
            </h2>
            <Link
              href="/shop"
              className="text-[11px] font-semibold tracking-[0.18em] uppercase border-b border-black pb-0.5"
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
