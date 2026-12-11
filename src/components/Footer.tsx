"use client";

import Link from "next/link";
import { useState } from "react";
import { VoyagerMark } from "./VoyagerMark";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { useCursorPreview, PreviewPayload } from "./CursorPreview";

const ATELIER_BAR_ITEMS = [
  { label: "DROP 01 // CITY UNIFORM", href: "/shop" },
  { label: "320 GSM STORM COTTON", href: "/materials" },
  { label: "7GG BOILED MERINO", href: "/materials" },
  { label: "BUILT FOR THE IN-BETWEEN", href: "/edit" },
];

const ARCHIVE_LINKS: { label: string; href: string; preview: PreviewPayload }[] = [
  {
    label: "SHOP ALL",
    href: "/shop",
    preview: {
      image: "/images/products/variants/women-draped-coat-warm-camel.png",
      title: "DROP 01 ARCHIVE",
      subtitle: "31 PIECES",
      objectFit: "cover",
    },
  },
  {
    label: "SHIRTS & KNITS",
    href: "/shop/shirts",
    preview: {
      image: "/images/products/variants/men-knit-polo-sage-olive.png",
      title: "SHIRTS & KNITS",
      subtitle: "10 SILHOUETTES",
      objectFit: "cover",
    },
  },
  {
    label: "OUTERWEAR",
    href: "/shop/outerwear",
    preview: {
      image: "/images/products/variants/storm-parka-deep-pine.png",
      title: "OUTERWEAR",
      subtitle: "3L SHELLS & COATS",
      objectFit: "cover",
    },
  },
  {
    label: "BOTTOMS",
    href: "/shop/bottoms",
    preview: {
      image: "/images/products/variants/wide-trouser-midnight-navy.png",
      title: "BOTTOMS",
      subtitle: "WIDE PLEAT & CARGO",
      objectFit: "cover",
    },
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { showPreview, hidePreview } = useCursorPreview();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#1A1815] text-[#FAF8F4] border-t border-[#FAF8F4]/10">
      {/* Architectural Atelier Spec Index (replaces horizontal marquee) */}
      <div className="border-b border-[#FAF8F4]/10">
        <StaggerContainer
          stagger={0.07}
          className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#FAF8F4]/10"
        >
          {ATELIER_BAR_ITEMS.map((item) => (
            <StaggerItem key={item.label}>
              <Link
                href={item.href}
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 text-[10px] tracking-[0.22em] uppercase text-[#B5ADA0] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/[0.04] transition-all duration-300 text-center"
              >
                <span className="w-1 h-1 rounded-full bg-[#8A7256] shrink-0" />
                <span>{item.label}</span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF8F4]/10">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <VoyagerMark
                  size={24}
                  variant="light"
                  className="transition-transform duration-500 group-hover:rotate-45"
                />
                <span className="font-display font-extrabold text-xl tracking-[0.18em] uppercase">
                  VOYAGER
                </span>
              </Link>
              <p className="mt-4 text-xs leading-relaxed text-[#B5ADA0] max-w-xs">
                Architectural city uniforms engineered for transitional weather,
                unhurried motion, and daily rotation.
              </p>
            </div>
            <p className="mt-8 font-mono-tech text-[10px] tracking-[0.2em] text-[#8E8579] uppercase">
              ATELIER // LAT 51.5072° N — DROP 01
            </p>
          </div>

          {/* Shop Links with Cursor-Following Image Preview */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E8579] mb-4">
              ARCHIVE
            </h3>
            <ul className="space-y-2.5 text-xs tracking-[0.14em] uppercase">
              {ARCHIVE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onMouseEnter={() => showPreview(item.preview)}
                    onMouseLeave={hidePreview}
                    className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial & Client Care */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E8579] mb-4">
              CLIENT CARE
            </h3>
            <ul className="space-y-2.5 text-xs tracking-[0.14em] uppercase">
              <li>
                <Link
                  href="/edit"
                  onMouseEnter={() =>
                    showPreview({
                      image: "/images/editorial/feature-inbetween.png",
                      title: "THE AUTUMN EDIT",
                      subtitle: "LOOKBOOK",
                      tag: "3 CHAPTERS",
                      objectFit: "cover",
                    })
                  }
                  onMouseLeave={hidePreview}
                  className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                >
                  AUTUMN EDIT
                </Link>
              </li>
              <li>
                <Link
                  href="/size-guide"
                  className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                >
                  SIZE GUIDE
                </Link>
              </li>
              <li>
                <Link
                  href="/materials"
                  className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                >
                  MATERIALS
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                >
                  RETURNS INFO
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="inline-block text-[#D8D0C4] hover:text-[#FAF8F4] hover:translate-x-1 transition-all duration-300"
                >
                  ACCOUNT
                </Link>
              </li>
            </ul>
          </div>

          {/* Dispatch Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E8579] mb-4">
              DISPATCH LIST
            </h3>
            <p className="text-xs text-[#B5ADA0] leading-relaxed mb-4">
              Receive private access to future drops, material notes, and atelier releases.
            </p>
            {subscribed ? (
              <p className="rounded-lg text-xs tracking-[0.16em] uppercase text-[#FAF8F4] border border-[#FAF8F4]/25 px-4 py-3">
                REGISTERED — DROP 02 PRIORITY CONFIRMED.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex rounded-lg overflow-hidden border border-[#FAF8F4]/25 focus-within:border-[#FAF8F4] transition-colors duration-300"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL ADDRESS"
                  className="flex-1 bg-transparent px-4 py-3 text-[11px] tracking-[0.16em] uppercase placeholder:text-[#8E8579] outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#FAF8F4] text-[#1A1815] px-5 py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#E9E4DA] transition-colors duration-300 cursor-pointer"
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] tracking-[0.18em] uppercase text-[#8E8579]">
          <span>© 2026 VOYAGER CLOTHING. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <Link href="/returns" className="hover:text-[#D8D0C4] transition-colors">
              PRIVACY & TERMS
            </Link>
            <Link href="/checkout" className="hover:text-[#D8D0C4] transition-colors">
              SECURE CHECKOUT
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
