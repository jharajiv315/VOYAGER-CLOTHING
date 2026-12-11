"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { Product, getPriceForSize } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductCard({
  product,
  showQuickAdd = true,
}: {
  product: Product;
  showQuickAdd?: boolean;
}) {
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const liked = isWishlisted(product.id);
  const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];
  const displayPrice = getPriceForSize(product.price, defaultSize);

  return (
    <article className="group flex flex-col">
      {/* Full-bleed Studio Garment Card (no color dots on preview) */}
      <div className="relative aspect-[4/4.8] w-full rounded-2xl bg-[#E9E4DA] overflow-hidden border border-[#1F1D1A]/[0.05] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-[#1F1D1A]/15 group-hover:shadow-[0_20px_42px_-18px_rgba(31,29,26,0.16)]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* Primary Full Garment View */}
          <Image
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:opacity-0"
          />
          {/* Secondary Macro Tailoring Cross-Fade on Hover */}
          <Image
            src={product.detailImage}
            alt={`${product.name} tailoring detail`}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            liked
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[#1F1D1A] bg-[#FAF8F4]/60 backdrop-blur-xs hover:bg-[#FAF8F4]/90 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.5}
            fill={liked ? "#1F1D1A" : "none"}
          />
        </button>

        {/* Smooth Frosted Quick Add Bar */}
        {showQuickAdd && (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <button
              type="button"
              onClick={() =>
                addToCart(
                  product,
                  defaultSize,
                  1,
                  product.color,
                  product.image,
                  displayPrice
                )
              }
              className="w-full rounded-xl bg-[#1A1815]/92 backdrop-blur-md hover:bg-[#1A1815] text-[#FAF8F4] text-[10px] font-medium tracking-[0.2em] uppercase py-2.5 px-3 flex items-center justify-center gap-1.5 shadow-lg transition-all duration-300 cursor-pointer"
            >
              <Plus className="w-3 h-3" strokeWidth={1.75} />
              QUICK ADD ({defaultSize})
            </button>
          </div>
        )}
      </div>

      {/* Clean Title, Price & Department Metadata */}
      <div className="pt-3.5 px-0.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="block text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-[#1F1D1A] transition-opacity duration-300 hover:opacity-65 truncate"
          >
            {product.name}
          </Link>
          <p className="text-[12px] text-[#5C564E] mt-0.5 font-normal">
            ${product.price}
          </p>
        </div>

        <span className="text-[10px] tracking-[0.14em] uppercase text-[#7A7267] pt-0.5 shrink-0 hidden sm:inline">
          {product.gender.length > 1
            ? "UNISEX"
            : product.gender[0] === "women"
            ? "WOMEN"
            : "MEN"}
        </span>
      </div>
    </article>
  );
}
