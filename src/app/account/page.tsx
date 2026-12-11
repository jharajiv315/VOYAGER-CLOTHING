"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { KineticHeadline } from "@/components/MotionPrimitives";
import { VoyagerMark } from "@/components/VoyagerMark";

export default function AccountPage() {
  const { wishlist, cartCount, setCartOpen } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <VoyagerMark size={34} />
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
                ATELIER MEMBER ARCHIVE
              </span>
              <KineticHeadline
                as="h1"
                immediate
                lines={["YOUR VOYAGER UNIFORM"]}
                className="mt-1 font-display font-extrabold text-2xl sm:text-4xl uppercase text-[#1F1D1A]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3.5 self-start sm:self-auto hover:bg-[#2C2823] hover:-translate-y-0.5 transition-all duration-400 cursor-pointer"
          >
            OPEN BAG ({cartCount})
          </button>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display font-bold text-sm sm:text-base tracking-[0.16em] uppercase text-[#1F1D1A]">
            SAVED WISHLIST ({savedProducts.length})
          </h2>
          <Link
            href="/shop"
            className="text-[11px] font-semibold tracking-[0.16em] uppercase border-b border-[#1F1D1A] pb-0.5"
          >
            EXPLORE ARCHIVE
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#F4F1EA] border border-[#D7D0C4] text-center">
            <p className="text-xs tracking-[0.18em] uppercase text-[#5C564E]">
              NO PIECES SAVED TO YOUR WISHLIST YET.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3 hover:bg-[#2C2823] transition-colors"
            >
              BROWSE DROP 01
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
