"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { X, Minus, Plus, ArrowRight, Search, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";

export function StoreDrawers() {
  const {
    cart,
    wishlist,
    cartOpen,
    wishlistOpen,
    searchOpen,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    addToCart,
    cartSubtotal,
  } = useStore();

  const [query, setQuery] = useState("");
  const anyOpen = cartOpen || wishlistOpen || searchOpen;

  useEffect(() => {
    if (!anyOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setWishlistOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [anyOpen, setCartOpen, setWishlistOpen, setSearchOpen]);

  const wishProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.fabric.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <>
      {/* Shopping Bag Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
            onClick={() => setCartOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md h-full bg-[#F5F5F3] text-[#0A0A0A] flex flex-col justify-between border-l border-black/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] uppercase">
                  YOUR BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
                </span>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="p-1 hover:opacity-60 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-black/10">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <p className="text-xs tracking-[0.18em] uppercase text-neutral-500">
                      YOUR BAG IS CURRENTLY EMPTY
                    </p>
                    <Link
                      href="/shop"
                      onClick={() => setCartOpen(false)}
                      className="mt-5 rounded-lg inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-[11px] font-medium tracking-[0.18em] uppercase px-6 py-3 hover:bg-neutral-800 transition-colors"
                    >
                      EXPLORE DROP 01 <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="py-4 flex gap-4"
                    >
                      <div className="w-20 h-24 rounded-xl bg-[#E1E0DE] relative shrink-0 p-2 overflow-hidden">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-contain p-1.5"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="text-xs font-bold tracking-[0.08em] uppercase hover:underline"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-[11px] tracking-[0.12em] text-neutral-500 mt-0.5 uppercase">
                              SIZE: {item.size}
                            </p>
                          </div>
                          <span className="text-xs font-medium">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-lg overflow-hidden border border-black/15">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 hover:bg-black/5 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-[11px] font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 hover:bg-black/5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.size)
                            }
                            aria-label="Remove item"
                            className="text-neutral-500 hover:text-black p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-black/10 bg-[#EBEAE8]">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] mb-4">
                    <span className="text-neutral-600">SUBTOTAL</span>
                    <span className="font-bold text-sm">${cartSubtotal}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mb-4">
                    Complimentary express shipping & returns on orders over $180.
                  </p>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="w-full rounded-lg bg-[#0A0A0A] text-white text-[11px] font-semibold tracking-[0.2em] uppercase py-3.5 px-5 flex items-center justify-center gap-2 hover:bg-neutral-800 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    PROCEED TO CHECKOUT <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Drawer */}
      <AnimatePresence>
        {wishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
            onClick={() => setWishlistOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md h-full bg-[#F5F5F3] text-[#0A0A0A] flex flex-col border-l border-black/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] uppercase">
                  SAVED ARCHIVE ({wishProducts.length})
                </span>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  aria-label="Close wishlist"
                  className="p-1 hover:opacity-60 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-black/10">
                {wishProducts.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <p className="text-xs tracking-[0.18em] uppercase text-neutral-500">
                      NO SAVED PIECES YET
                    </p>
                    <p className="text-xs text-neutral-500 mt-2 max-w-[220px]">
                      Tap the heart icon on any piece to curate your personal uniform.
                    </p>
                  </div>
                ) : (
                  wishProducts.map((p) => (
                    <div key={p.id} className="py-4 flex gap-4">
                      <div className="w-20 h-24 rounded-xl bg-[#E1E0DE] relative shrink-0 overflow-hidden">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          className="object-contain p-1.5"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="text-xs font-bold tracking-[0.08em] uppercase hover:underline"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-neutral-600 mt-0.5">${p.price}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(p, p.sizes.includes("M") ? "M" : p.sizes[0]);
                              setWishlistOpen(false);
                            }}
                            className="rounded-lg bg-[#0A0A0A] text-white text-[10px] tracking-[0.18em] uppercase px-3 py-2 hover:bg-neutral-800 transition-colors cursor-pointer"
                          >
                            MOVE TO BAG
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            className="text-[10px] tracking-[0.14em] uppercase text-neutral-500 hover:text-black underline cursor-pointer"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl rounded-2xl bg-[#F5F5F3] border border-black/15 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 pb-4 border-b border-black/15">
                <Search className="w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH TRENCH, KNIT, MERINO, CARGO..."
                  className="flex-1 bg-transparent text-xs sm:text-sm tracking-[0.14em] uppercase outline-none placeholder:text-neutral-400"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-3">
                  {query.trim() ? "MATCHING PIECES" : "FEATURED ARCHIVE"}
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-xs text-neutral-500 py-6">
                    No garments matched &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {searchResults.slice(0, 4).map((p) => (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group block"
                      >
                        <div className="aspect-square rounded-xl bg-[#E1E0DE] relative p-3 overflow-hidden transition-shadow duration-400 group-hover:shadow-md">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="text-[11px] font-bold tracking-[0.06em] uppercase mt-2">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-neutral-500">${p.price}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
