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
    name: "3L STORM COTTON TWILL",
    origin: "Kojima, Japan",
    weight: "320 GSM",
    usedIn: "TRENCH 01",
    slug: "trench-01",
    previewImage: "/images/products/trench-01.png",
    summary:
      "High-twist long-staple cotton bonded to a micro-porous weather barrier and treated with a PFC-free water-repellent finish. Sheds rain cleanly while keeping a dry, matte hand-feel.",
    care: "Spot clean or cold gentle cycle. Hang dry away from direct heat.",
  },
  {
    code: "MAT-02",
    name: "7GG BOILED EXTRA-FINE MERINO",
    origin: "Biella, Italy",
    weight: "460 GSM",
    usedIn: "LAYER KNIT",
    slug: "layer-knit",
    previewImage: "/images/products/layer-knit.png",
    summary:
      "RWS-certified 19.5-micron merino yarn knitted in a dense half-cardigan rib and lightly milled in warm water so fibers lock tightly, eliminating pilling while trapping warmth.",
    care: "Hand wash cold flat. Never tumble dry; reshape while damp.",
  },
  {
    code: "MAT-03",
    name: "COMPACT VIRGIN WOOL BLEND",
    origin: "Porto, Portugal",
    weight: "285 GSM",
    usedIn: "WIDE TROUSER",
    slug: "wide-trouser",
    previewImage: "/images/products/wide-trouser.png",
    summary:
      "High-recovery virgin wool blended with recycled technical filament so deep knife pleats fall vertically without bagging at the knee across full transit days.",
    care: "Steam lightly after wear. Dry clean only.",
  },
  {
    code: "MAT-04",
    name: "1000D BALLISTIC CORDURA",
    origin: "Seoul, South Korea",
    weight: "340 GSM",
    usedIn: "FIELD BAG",
    slug: "field-bag",
    previewImage: "/images/products/field-bag.png",
    summary:
      "Abrasion-proof matte filament weave backed with polyurethane waterproofing and paired with anodized aluminum hardware.",
    care: "Wipe with damp cloth.",
  },
];

export default function MaterialsPage() {
  const { showPreview, hidePreview } = useCursorPreview();

  return (
    <div className="bg-[#F5F5F3] min-h-screen">
      <section className="bg-[#EBEAE8] border-b border-black/10 py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-neutral-500">
              ATELIER FABRIC ARCHIVE
            </span>
            <KineticHeadline
              as="h1"
              immediate
              lines={["MATERIALS BUILT", "FOR DAILY ROTATION"]}
              className="mt-3 font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.015em] uppercase"
            />
            <p className="mt-4 text-sm text-neutral-700 max-w-xl leading-relaxed">
              We strip away decorative trims and seasonal noise so cloth weight,
              weave density, and seam engineering define every garment.
            </p>
            <div className="mt-5 flex items-center gap-3 text-neutral-600">
              <DoodlePatternSpec />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
                ZERO SYNTHETIC SHEEN
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] relative rounded-2xl bg-[#DCDCD9] overflow-hidden shadow-[0_18px_40px_-22px_rgba(10,10,10,0.22)]">
            <ParallaxLayer yRange={[-16, 16]} className="w-full h-full">
              <div className="relative w-full h-full">
                <Image
                  src="/images/editorial/cat-outerwear.png"
                  alt="VOYAGER Storm Cotton Texture"
                  fill
                  className="object-cover object-top"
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
                    objectFit: "contain",
                  })
                }
                onMouseLeave={hidePreview}
                className="rounded-2xl bg-[#EBEAE8]/90 border border-black/[0.08] p-7 sm:p-9 h-full flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-white hover:border-black/15 hover:shadow-[0_18px_38px_-16px_rgba(10,10,10,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech tracking-[0.2em] text-neutral-500 uppercase pb-4 border-b border-black/10">
                    <span>
                      {m.code} // {m.origin}
                    </span>
                    <span>{m.weight}</span>
                  </div>
                  <h2 className="mt-5 font-display font-extrabold text-xl sm:text-2xl tracking-[0.01em] uppercase">
                    {m.name}
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-neutral-700">
                    {m.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.16em] uppercase">
                  <span className="text-neutral-600">CARE: {m.care}</span>
                  <Link
                    href={`/product/${m.slug}`}
                    className="font-bold border-b border-black pb-0.5 hover:opacity-65 transition-opacity"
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
