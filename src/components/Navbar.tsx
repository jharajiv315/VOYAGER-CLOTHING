"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { VoyagerMark } from "./VoyagerMark";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "MEN", href: "/shop/men" },
  { label: "WOMEN", href: "/shop/women" },
  { label: "SHIRTS", href: "/shop/shirts" },
  { label: "OUTERWEAR", href: "/shop/outerwear" },
];

const MOBILE_ALL_LINKS = [
  { label: "HOME", href: "/" },
  { label: "SHOP ALL", href: "/shop" },
  { label: "MEN", href: "/shop/men" },
  { label: "WOMEN", href: "/shop/women" },
  { label: "SHIRTS & KNITS", href: "/shop/shirts" },
  { label: "OUTERWEAR", href: "/shop/outerwear" },
  { label: "BOTTOMS", href: "/shop/bottoms" },
  { label: "ACCESSORIES", href: "/shop/accessories" },
  { label: "THE AUTUMN EDIT", href: "/edit" },
  { label: "MATERIALS", href: "/materials" },
  { label: "SIZE GUIDE", href: "/size-guide" },
  { label: "RETURNS INFO", href: "/returns" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Header */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#F4F1EA]/94 backdrop-blur-md border-b border-[#D7D0C4] shadow-[0_6px_24px_-16px_rgba(31,29,26,0.12)]"
            : "bg-[#F4F1EA]/86 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 sm:h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left Navigation (Desktop) / Hamburger (Mobile) */}
          <div className="flex items-center min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 -ml-1.5 rounded-md text-[#1F1D1A] hover:bg-[#1F1D1A]/[0.05] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 whitespace-nowrap"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[11px] font-medium tracking-[0.15em] uppercase px-2 py-1 rounded-md transition-all duration-300 hover:bg-[#1F1D1A]/[0.04] ${
                      active ? "text-[#1F1D1A]" : "text-[#5C564E] hover:text-[#1F1D1A]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-line"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute left-2 right-2 bottom-0 h-[1.5px] bg-[#1F1D1A]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Brand Lockup */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group"
              aria-label="VOYAGER Home"
            >
              <VoyagerMark
                size={20}
                className="transition-transform duration-500 group-hover:rotate-45"
              />
              <span className="font-display font-extrabold text-[19px] sm:text-[22px] tracking-[0.16em] text-[#1F1D1A] uppercase leading-none">
                VOYAGER
              </span>
            </Link>
          </div>

          {/* Right Utility Icons */}
          <div className="flex items-center justify-end gap-3.5 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              className="p-1 text-[#1F1D1A] hover:opacity-60 transition-opacity cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="p-1 text-[#1F1D1A] hover:opacity-60 transition-opacity hidden sm:inline-flex"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.4} />
            </Link>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-1 text-[#1F1D1A] hover:opacity-60 transition-opacity cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.4} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#1A1815] text-[#FAF8F4] text-[9px] font-medium flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-1 text-[#1F1D1A] hover:opacity-60 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.4} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#1A1815] text-[#FAF8F4] text-[9px] font-medium flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-[82%] max-w-xs h-full bg-[#F4F1EA] p-6 flex flex-col justify-between border-r border-[#D7D0C4]"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#D7D0C4]">
                  <div className="flex items-center gap-2">
                    <VoyagerMark size={18} />
                    <span className="font-display font-extrabold text-base tracking-[0.16em]">
                      VOYAGER
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-1"
                  >
                    <X className="w-5 h-5" strokeWidth={1.4} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-3">
                  {MOBILE_ALL_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`text-xs font-medium tracking-[0.18em] uppercase py-1.5 transition-colors ${
                        pathname === item.href
                          ? "text-[#1F1D1A] underline underline-offset-4"
                          : "text-[#5C564E] hover:text-[#1F1D1A]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#D7D0C4] flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#666057]">
                <Link href="/account">ACCOUNT</Link>
                <Link href="/checkout">BAG ({cartCount})</Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
