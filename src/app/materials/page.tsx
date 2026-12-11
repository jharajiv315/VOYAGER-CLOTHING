"use client";

import Image from "next/image";
import Link from "next/link";
import {
  KineticHeadline,
  StaggerContainer,
  StaggerItem,
  ParallaxLayer,
} from "@/components/MotionPrimitives";
import { DoodlePatternSpec } from "@/components/DoodleAccents";
import { useCursorPreview } from "@/components/CursorPreview";

const MATERIALS = [
  {
    code: "MAT-01",
    name: "3L SEAM-SEALED RIPSTOP SHELL",
    origin: "Kojima, Japan",
    weight: "210 GSM",
    usedIn: "STORM PARKA 02",
    slug: "men-storm-parka",
    previewImage: "/images/products/variants/storm-parka-deep-pine.png",
    summary:
      "3-layer Japanese micro-ripstop membrane bonded with fully taped seams and a PFC-free water-repellent finish. Sheds rain cleanly while keeping a dry, matte hand-feel.",
    care: "Spot clean or cold gentle cycle. Hang dry away from direct heat.",
  },
  {
    code: "MAT-02",
    name: "7GG BOILED EXTRA-FINE MERINO",
    origin: "Biella, Italy",
    weight: "460 GSM",
    usedIn: "BOILED MERINO CREW KNIT",
    slug: "men-merino-crew",
    previewImage: "/images/products/variants/layer-knit-burnt-terracotta.png",
    summary:
      "RWS-certified 19.5-micron merino yarn knitted in a dense half-cardigan rib and lightly milled in warm water so fibers lock tightly, eliminating pilling while trapping warmth.",
    care: "Hand wash cold flat. Never tumble dry; reshape while damp.",
  },
  {
    code: "MAT-03",
    name: "COMPACT VIRGIN WOOL BLEND",
    origin: "Porto, Portugal",
    weight: "285 GSM",
    usedIn: "WIDE PLEAT WOOL TROUSER",
    slug: "men-wide-trouser",
    previewImage: "/images/products/variants/wide-trouser-midnight-navy.png",
    summary:
      "High-recovery virgin wool blended with recycled technical filament so deep knife pleats fall vertically without bagging at the knee across full transit days.",
    care: "Steam lightly after wear. Dry clean only.",
  },
  {
    code: "MAT-04",
    name: "DOUBLE-FACED WOOL & CASHMERE",
    origin: "Biella, Italy",
    weight: "520 GSM",
    usedIn: "DOUBLE-FACED CAMEL COAT",
    slug: "women-camel-coat",
    previewImage: "/images/products/variants/women-draped-coat-warm-camel.png",
    summary:
      "Hand-split double-faced virgin wool blended with Inner Mongolian cashmere for lofty drape without heavy synthetic interlining.",
    care: "Brush gently after wear. Specialist dry clean only.",
  },
];

export default function MaterialsPage() {
  const { showPreview, hidePreview } = useCursorPreview();

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
              ATELIER FABRIC ARCHIVE
            </span>
            <KineticHeadline
              as="h1"
              immediate
              lines={["MATERIALS BUILT", "FOR DAILY ROTATION"]}
              className="mt-3 font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.015em] uppercase text-[#1F1D1A]"
            />
            <p className="mt-4 text-sm text-[#4B463F] max-w-xl leading-relaxed">
              We strip away decorative trims and seasonal noise so cloth weight,
              weave density, and natural textile dyes define every garment.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[#666057]">
              <DoodlePatternSpec className="text-[#8A7256]" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
                NATURAL GARMENT DYES
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] relative rounded-2xl bg-[#E9E4DA] overflow-hidden shadow-[0_18px_40px_-22px_rgba(31,29,26,0.2)]">
            <ParallaxLayer yRange={[-16, 16]} className="w-full h-full">
              <div className="relative w-full h-full">
                <Image
                  src="/images/products/details/trench-01-moss-olive-d1.png"
                  alt="VOYAGER Storm Cotton Tailoring Detail"
                  fill
                  className="object-cover"
                />
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <StaggerContainer
          immediate
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {MATERIALS.map((m) => (
            <StaggerItem key={m.code}>
              <article
                onMouseEnter={() =>
                  showPreview({
                    image: m.previewImage,
                    title: m.usedIn,
                    subtitle: m.weight,
                    tag: m.code,
                    objectFit: "cover",
                  })
                }
                onMouseLeave={hidePreview}
                className="rounded-2xl bg-[#F4F1EA]/90 border border-[#D7D0C4] p-7 sm:p-9 h-full flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#FAF8F4] hover:border-[#8A7256]/60 hover:shadow-[0_18px_38px_-16px_rgba(31,29,26,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech tracking-[0.2em] text-[#666057] uppercase pb-4 border-b border-[#D7D0C4]">
                    <span>
                      {m.code} // {m.origin}
                    </span>
                    <span>{m.weight}</span>
                  </div>
                  <h2 className="mt-5 font-display font-extrabold text-xl sm:text-2xl tracking-[0.01em] uppercase text-[#1F1D1A]">
                    {m.name}
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4B463F]">
                    {m.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D7D0C4] flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.16em] uppercase">
                  <span className="text-[#666057]">CARE: {m.care}</span>
                  <Link
                    href={`/product/${m.slug}`}
                    className="font-bold border-b border-[#1F1D1A] pb-0.5 hover:opacity-65 transition-opacity"
                  >
                    FEATURED IN {m.usedIn} →
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
