"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/data/catalog";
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

  return (
    <article className="group flex flex-col">
      {/* Rounded Studio Product Tile with smooth soft elevation */}
      <div className="relative aspect-[4/4.3] w-full rounded-2xl bg-[#E1E0DE] overflow-hidden border border-black/[0.04] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-black/10 group-hover:shadow-[0_20px_42px_-18px_rgba(10,10,10,0.18)]">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full p-5 sm:p-6"
        >
          <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-contain"
            />
          </div>
        </Link>

        {/* Top-right Wishlist Heart with soft circular hover */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            liked
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[#0A0A0A] hover:bg-white/65 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.5}
            fill={liked ? "#0A0A0A" : "none"}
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
                  product.sizes.includes("M") ? "M" : product.sizes[0]
                )
              }
              className="w-full rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md hover:bg-[#0A0A0A] text-white text-[10px] font-medium tracking-[0.2em] uppercase py-2.5 px-3 flex items-center justify-center gap-1.5 shadow-lg transition-all duration-300 cursor-pointer"
            >
              <Plus className="w-3 h-3" strokeWidth={1.75} />
              QUICK ADD ({product.sizes.includes("M") ? "M" : product.sizes[0]})
            </button>
          </div>
        )}
      </div>

      {/* Product Title & Price */}
      <div className="pt-3.5 px-0.5 flex items-start justify-between gap-2">
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="block text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-[#0A0A0A] transition-opacity duration-300 hover:opacity-65"
          >
            {product.name}
          </Link>
          <p className="text-[12px] text-[#555553] mt-0.5 font-normal">
            ${product.price}
          </p>
        </div>
        <span className="font-mono-tech text-[9px] tracking-[0.14em] text-neutral-500 pt-0.5 hidden sm:inline">
          {product.weightGsm}
        </span>
      </div>
    </article>
  );
}
