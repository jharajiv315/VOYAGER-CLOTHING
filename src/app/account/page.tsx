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
    <div className="bg-[#F5F5F3] min-h-screen">
      <section className="bg-[#EBEAE8] border-b border-black/10 py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <VoyagerMark size={34} />
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                ATELIER MEMBER ARCHIVE
              </span>
              <KineticHeadline
                as="h1"
                immediate
                lines={["YOUR VOYAGER UNIFORM"]}
                className="mt-1 font-display font-extrabold text-2xl sm:text-4xl uppercase"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="rounded-lg bg-[#0A0A0A] text-white text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3.5 self-start sm:self-auto hover:bg-neutral-800 hover:-translate-y-0.5 transition-all duration-400 cursor-pointer"
          >
            OPEN BAG ({cartCount})
          </button>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display font-bold text-sm sm:text-base tracking-[0.16em] uppercase">
            SAVED WISHLIST ({savedProducts.length})
          </h2>
          <Link
            href="/shop"
            className="text-[11px] font-semibold tracking-[0.16em] uppercase border-b border-black pb-0.5"
          >
            EXPLORE ARCHIVE
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#EBEAE8] border border-black/[0.08] text-center">
            <p className="text-xs tracking-[0.18em] uppercase text-neutral-600">
              NO PIECES SAVED TO YOUR WISHLIST YET.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-lg bg-[#0A0A0A] text-white text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3 hover:bg-neutral-800 transition-colors"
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
