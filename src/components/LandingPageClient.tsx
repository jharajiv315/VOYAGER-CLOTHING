"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES_TRIO, PRODUCTS } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import {
  KineticHeadline,
  KineticBrandDisplay,
  StaggerContainer,
  StaggerItem,
  ParallaxLayer,
} from "./MotionPrimitives";
import {
  DoodleCircleMark,
  DoodleUnderline,
  DoodleCalloutArrow,
  DoodlePatternSpec,
  ServiceIcon,
} from "./DoodleAccents";

const SERVICE_ITEMS = [
  { label: "SIZE GUIDE", href: "/size-guide", icon: "size" as const },
  { label: "RETURNS INFO", href: "/returns", icon: "returns" as const },
  { label: "MATERIALS", href: "/materials", icon: "materials" as const },
  { label: "SECURE CHECKOUT", href: "/checkout", icon: "checkout" as const },
];

export function LandingPageClient() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  // Layered parallax between giant VOYAGER display wordmark & walking model
  const wordmarkY = useTransform(smoothScroll, [0, 1], [0, 95]);
  const wordmarkScale = useTransform(smoothScroll, [0, 1], [1, 1.05]);
  const modelY = useTransform(smoothScroll, [0, 1], [0, -38]);
  const leftCopyY = useTransform(smoothScroll, [0, 1], [0, 40]);

  const [rotationTab, setRotationTab] = useState<"all" | "men" | "women">("all");

  const dailyRotation =
    rotationTab === "all"
      ? PRODUCTS.filter((p) => p.featuredInDailyRotation)
      : PRODUCTS.filter((p) => p.gender.includes(rotationTab)).slice(0, 4);

  return (
    <div className="w-full overflow-x-clip">
      {/* ============================================================
          SECTION 1: HERO — WARM ALABASTER GALLERY CANVAS + PARALLAX
         ============================================================ */}
      <section
        ref={heroRef}
        className="relative w-full bg-[#F4F1EA] atelier-grain overflow-hidden min-h-[560px] sm:min-h-[650px] lg:min-h-[720px] flex flex-col justify-between pt-8 sm:pt-10 pb-8 sm:pb-10"
      >
        {/* Top-left Editorial Tag + Kinetic Subhead */}
        <motion.div
          style={{ y: leftCopyY }}
          className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#666057] leading-[1.65]"
          >
            <span className="block">CITY /</span>
            <span className="block">UNIFORM</span>
          </motion.div>

          <KineticHeadline
            as="h1"
            immediate
            delay={0.12}
            lines={["MOVE WITH INTENT"]}
            className="mt-4 font-display font-extrabold text-[22px] sm:text-[28px] lg:text-[32px] tracking-[0.02em] uppercase text-[#1F1D1A]"
          />
        </motion.div>

        {/* Center Layered Composition: Monumental VOYAGER + Walking Model */}
        <div className="relative flex-1 flex items-center justify-center my-2 sm:my-0 min-h-[340px] sm:min-h-[430px] lg:min-h-[480px]">
          {/* Layer 1 (Back): Parallaxed Kinetic VOYAGER Display Typography */}
          <motion.div
            style={{ y: wordmarkY, scale: wordmarkScale }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 px-2"
          >
            <div className="font-display font-black text-[17.5vw] lg:text-[17vw] xl:text-[240px] tracking-[-0.035em] leading-[0.82] text-[#1F1D1A] uppercase whitespace-nowrap">
              <KineticBrandDisplay text="VOYAGER" />
            </div>
          </motion.div>

          {/* Layer 2 (Front): Transparent Walking Model Cutout Overlapping VOYAGER */}
          <motion.div
            style={{ y: modelY }}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-[235px] sm:w-[290px] lg:w-[330px] aspect-[474/917] flex items-end justify-center pointer-events-none"
          >
            <Image
              src="/images/editorial/hero-walker.png"
              alt="Model walking in VOYAGER Trench 01 and Wide Trouser"
              fill
              priority
              sizes="(max-width: 640px) 235px, (max-width: 1024px) 290px, 330px"
              className="object-contain drop-shadow-[0_18px_22px_rgba(31,29,26,0.16)]"
            />
            {/* Soft Studio Ground Shadow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[78%] h-4 rounded-full bg-[#1F1D1A]/18 blur-md"
            />
          </motion.div>

          {/* Subtle Atelier Drafting Note Doodle (Desktop right margin) */}
          <div className="hidden lg:flex absolute right-14 top-1/4 z-20 flex-col items-end opacity-85">
            <DoodleCalloutArrow
              label="CITY UNIFORM · DROP 01"
              className="text-[#666057]"
            />
          </div>
        </div>

        {/* Bottom Hero Controls */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4 pt-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-6 sm:gap-8"
          >
            <Link
              href="/shop"
              className="rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase px-6 sm:px-7 py-3.5 hover:bg-[#2C2823] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(26,24,21,0.42)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              SHOP NOW
            </Link>

            <Link
              href="/edit"
              className="group relative inline-block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F1D1A] pb-1"
            >
              VIEW EDIT
              <span className="block w-full h-[6px] -mt-0.5 text-[#8A7256]">
                <DoodleUnderline onScroll={false} delay={0.58} className="w-full h-full" />
              </span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative inline-flex items-center justify-center px-3 py-1.5"
          >
            <DoodleCircleMark className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] text-[#8A7256]" />
            <span className="relative text-[11px] font-medium tracking-[0.22em] uppercase text-[#1F1D1A]">
              DROP 01
            </span>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: DEEP ESPRESSO CHARCOAL CATEGORY TRIO BAND
         ============================================================ */}
      <section className="w-full bg-[#1A1815] text-[#FAF8F4] py-8 sm:py-10">
        <StaggerContainer
          stagger={0.12}
          className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {CATEGORIES_TRIO.map((cat) => (
            <StaggerItem key={cat.title}>
              <Link
                href={cat.href}
                className="group grid grid-cols-12 items-center gap-4 sm:gap-5 rounded-2xl p-2.5 -m-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#FAF8F4]/[0.05]"
              >
                {/* Portrait Frame (Left) */}
                <div className="col-span-6 aspect-[3/3.4] rounded-xl bg-[#292520] relative overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 45vw, 18vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>

                {/* Label & CTA (Right) */}
                <div className="col-span-6 flex flex-col items-start justify-center pl-1">
                  <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#A49B8E] uppercase mb-1.5">
                    {cat.note}
                  </span>
                  <h2 className="font-display font-bold text-sm sm:text-[15px] tracking-[0.14em] uppercase text-[#FAF8F4]">
                    {cat.title}
                  </h2>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#E4DDD2] border-b border-[#A49B8E]/70 pb-0.5 group-hover:border-[#FAF8F4] group-hover:gap-3 transition-all">
                    SHOP <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ============================================================
          SECTION 3: SPLIT EDITORIAL FEATURE — BUILT FOR THE IN-BETWEEN
         ============================================================ */}
      <section className="relative w-full bg-[#E9E4DA] overflow-hidden border-b border-[#D7D0C4]">
        <div className="max-w-[1440px] mx-auto relative min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Parallax Portrait Background/Right Image */}
          <div className="relative h-[340px] sm:h-[420px] lg:absolute lg:inset-0 lg:h-full order-1 lg:order-2 overflow-hidden">
            <ParallaxLayer
              yRange={[-24, 24]}
              scaleRange={[1.02, 1.08]}
              className="w-full h-full"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/editorial/feature-inbetween.png"
                  alt="BUILT FOR THE IN-BETWEEN — VOYAGER Editorial Portrait"
                  fill
                  sizes="100vw"
                  className="object-cover object-top lg:object-right"
                />
              </div>
            </ParallaxLayer>
            {/* Clean Studio Fade on Left for Typography Legibility */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#E9E4DA] via-[#E9E4DA]/90 to-transparent"
            />
          </div>

          {/* Left Typography Content */}
          <div className="relative z-10 lg:col-span-6 px-6 sm:px-10 lg:px-14 py-12 lg:py-20 order-2 lg:order-1">
            <KineticHeadline
              as="h2"
              lines={["BUILT FOR", "THE IN-BETWEEN"]}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.03] tracking-[-0.015em] uppercase text-[#1F1D1A]"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-sm sm:text-[15px] text-[#4B463F] max-w-md"
            >
              Quiet layers for changing streets.
            </motion.p>

            {/* Subtle Atelier Pattern Doodle */}
            <div className="mt-5 flex items-center gap-3 text-[#666057]">
              <DoodlePatternSpec className="text-[#8A7256]" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
                TRANSITIONAL SHELL
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <Link
                href="/edit"
                className="inline-block rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[11px] font-semibold tracking-[0.2em] uppercase px-7 py-4 hover:bg-[#2C2823] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(26,24,21,0.4)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                EXPLORE THE EDIT
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: 4-COLUMN SERVICE / SPEC STRIP
         ============================================================ */}
      <section className="w-full bg-[#F4F1EA] border-b border-[#D7D0C4]">
        <StaggerContainer
          stagger={0.08}
          className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D7D0C4]"
        >
          {SERVICE_ITEMS.map((item) => (
            <StaggerItem key={item.label}>
              <Link
                href={item.href}
                className="group flex items-center justify-center gap-3 py-5 sm:py-6 px-4 text-[#1F1D1A] hover:bg-[#FAF8F4]/70 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span className="text-[#5C564E] group-hover:scale-110 transition-transform duration-300">
                  <ServiceIcon type={item.icon} />
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase">
                  {item.label}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ============================================================
          SECTION 5: THE DAILY ROTATION — MEN & WOMEN MERCHANDISING
         ============================================================ */}
      <section className="w-full bg-[#FAF8F4] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Header Row with Distinct Men / Women Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div>
              <KineticHeadline
                as="h2"
                lines={["THE DAILY ROTATION"]}
                className="font-display font-extrabold text-lg sm:text-xl tracking-[0.04em] uppercase text-[#1F1D1A]"
              />
              <p className="mt-1 text-xs text-[#666057]">
                Curated Menswear &amp; Womenswear silhouettes — select any swatch to preview seasonal dyes.
              </p>
            </div>

            <div className="flex items-center gap-4 self-start sm:self-auto">
              <div className="inline-flex rounded-lg border border-[#D7D0C4] p-0.5 bg-[#F4F1EA]">
                {(["all", "men", "women"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRotationTab(tab)}
                    className={`px-3 py-1.5 rounded-md text-[10px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
                      rotationTab === tab
                        ? "bg-[#1A1815] text-[#FAF8F4] shadow-xs"
                        : "text-[#5C564E] hover:text-[#1F1D1A]"
                    }`}
                  >
                    {tab === "all" ? "CURATED" : tab.toUpperCase()}
                  </button>
                ))}
              </div>

              <Link
                href={rotationTab === "all" ? "/shop" : `/shop/${rotationTab}`}
                className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F1D1A] border-b border-[#1F1D1A] pb-0.5 hover:opacity-65 transition-opacity shrink-0"
              >
                VIEW ALL
              </Link>
            </div>
          </div>

          {/* Responsive 3 or 4-Card Staggered Grid */}
          <StaggerContainer
            key={rotationTab}
            immediate
            stagger={0.08}
            className={`grid gap-4 sm:gap-6 ${
              dailyRotation.length <= 3
                ? "grid-cols-1 sm:grid-cols-3"
                : "grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {dailyRotation.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: MENSWEAR & WOMENSWEAR EDITORIAL LOOKBOOK BRIDGE
         ============================================================ */}
      <section className="w-full bg-[#F4F1EA] border-t border-[#D7D0C4] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
              ATELIER NOTES // DROP 01
            </span>
            <KineticHeadline
              as="h2"
              lines={["DISTINCT WARDROBES,", "ONE DESIGN LANGUAGE"]}
              className="mt-3 font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.01em] uppercase text-[#1F1D1A]"
            />
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#4B463F] max-w-md">
              Tailored utility blazers, storm-cotton trenches, and wide wool pleats for Men;
              double-faced camel wrap coats, mulberry silk blouses, brushed cashmere, and
              knife-pleated skirts for Women.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/shop/men"
                className="rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] font-semibold tracking-[0.18em] uppercase px-5 py-3 hover:bg-[#2C2823] hover:-translate-y-0.5 transition-all duration-300"
              >
                SHOP MEN →
              </Link>
              <Link
                href="/shop/women"
                className="rounded-lg border border-[#1F1D1A]/30 text-[#1F1D1A] text-[10px] font-semibold tracking-[0.18em] uppercase px-5 py-3 hover:border-[#1F1D1A] hover:bg-[#FAF8F4] transition-all duration-300"
              >
                SHOP WOMEN →
              </Link>
              <Link
                href="/materials"
                className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#666057] hover:text-[#1F1D1A] border-b border-transparent hover:border-[#1F1D1A] pb-0.5 transition-all"
              >
                MATERIALS
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <Link href="/shop/men" className="group block">
              <ParallaxLayer
                yRange={[-16, 16]}
                className="aspect-[4/5] relative rounded-2xl bg-[#E9E4DA] overflow-hidden shadow-[0_18px_40px_-22px_rgba(31,29,26,0.2)]"
              >
                <Image
                  src="/images/editorial/lookbook-transit.png"
                  alt="VOYAGER Menswear Drop 01"
                  fill
                  sizes="(max-width: 1024px) 45vw, 28vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </ParallaxLayer>
              <span className="mt-3 block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1F1D1A] group-hover:opacity-65 transition-opacity">
                MENSWEAR →
              </span>
            </Link>
            <Link href="/shop/women" className="group block mt-6 sm:mt-10">
              <ParallaxLayer
                yRange={[16, -16]}
                className="aspect-[4/5] relative rounded-2xl bg-[#E9E4DA] overflow-hidden shadow-[0_18px_40px_-22px_rgba(31,29,26,0.2)]"
              >
                <Image
                  src="/images/editorial/lookbook-women.png"
                  alt="VOYAGER Womenswear Drop 01"
                  fill
                  sizes="(max-width: 1024px) 45vw, 28vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </ParallaxLayer>
              <span className="mt-3 block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1F1D1A] group-hover:opacity-65 transition-opacity">
                WOMENSWEAR →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
