"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LOOKBOOK_CHAPTERS, PRODUCTS } from "@/data/catalog";
import {
  KineticHeadline,
  ParallaxLayer,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";
import { DoodleCircleMark, DoodleCalloutArrow } from "./DoodleAccents";
import { useCursorPreview } from "./CursorPreview";

export function EditLookbookClient() {
  const { showPreview, hidePreview } = useCursorPreview();

  return (
    <div className="bg-[#EBEAE8] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-black/10 py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="font-mono-tech text-[10px] tracking-[0.24em] uppercase text-neutral-500">
              AUTUMN EDIT // EDITORIAL LOOKBOOK
            </span>
            <KineticHeadline
              as="h1"
              immediate
              lines={["QUIET LAYERS FOR", "CHANGING STREETS"]}
              className="mt-3 font-display font-black text-4xl sm:text-6xl lg:text-[64px] leading-[0.95] tracking-[-0.02em] uppercase text-[#0A0A0A]"
            />
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="relative inline-flex px-3 py-1">
              <DoodleCircleMark className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] text-black" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase">
                DROP 01 // 2026
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 max-w-sm lg:text-right">
              Shot in monochrome silver-gelatin tone. Three studies on weather
              protection, wide tailoring, and effortless daily rotation.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Chapters with Parallax & Shop-the-Look */}
      <div className="divide-y divide-black/10">
        {LOOKBOOK_CHAPTERS.map((chapter, idx) => {
          const isReversed = idx % 2 === 1;
          const chapterProducts = PRODUCTS.filter((p) =>
            chapter.featuredSlugs.includes(p.slug)
          );

          return (
            <section
              key={chapter.id}
              className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Parallax Photo */}
                <div
                  className={`lg:col-span-7 overflow-hidden rounded-2xl bg-[#D9D8D6] aspect-[16/11] relative shadow-[0_18px_40px_-22px_rgba(10,10,10,0.22)] ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ParallaxLayer
                    yRange={[-24, 24]}
                    scaleRange={[1.03, 1.09]}
                    className="w-full h-full"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={chapter.image}
                        alt={chapter.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </ParallaxLayer>
                  <div className="absolute bottom-4 left-4 rounded-lg bg-[#0A0A0A]/90 backdrop-blur-sm text-white font-mono-tech text-[10px] tracking-[0.2em] px-3 py-1.5 uppercase">
                    {chapter.location}
                  </div>
                </div>

                {/* Chapter Text & Shop the Look */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3 text-neutral-500">
                    <span className="font-mono-tech text-xs tracking-[0.22em]">
                      CHAPTER {chapter.id}
                    </span>
                    <DoodleCalloutArrow />
                  </div>

                  <KineticHeadline
                    as="h2"
                    lines={[chapter.title]}
                    className="mt-3 font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.01em] uppercase"
                  />

                  <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-4 p-4 rounded-xl bg-[#E1E0DE]/85 border border-black/[0.07] text-xs text-neutral-700 leading-relaxed">
                    {chapter.annotation}
                  </p>

                  {/* Featured Pieces in Look — Smooth Rounded Rows + Cursor Preview */}
                  <div className="mt-7">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mb-3">
                      WORN IN THIS STUDY
                    </p>
                    <StaggerContainer stagger={0.08} className="space-y-3">
                      {chapterProducts.map((item) => (
                        <StaggerItem key={item.id}>
                          <Link
                            href={`/product/${item.slug}`}
                            onMouseEnter={() =>
                              showPreview({
                                image: item.editorialImage ?? item.image,
                                title: item.name,
                                subtitle: `$${item.price}`,
                                tag: item.weightGsm,
                                objectFit: item.editorialImage
                                  ? "cover"
                                  : "contain",
                              })
                            }
                            onMouseLeave={hidePreview}
                            className="group flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F5F3]/90 border border-black/[0.07] hover:bg-white hover:border-black/15 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(10,10,10,0.14)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="w-12 h-14 rounded-xl bg-[#E1E0DE] relative shrink-0 overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  className="object-contain p-1.5"
                                />
                              </div>
                              <div>
                                <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A]">
                                  {item.name}
                                </p>
                                <p className="text-[11px] text-neutral-500 mt-0.5 transition-colors duration-300 group-hover:text-neutral-700">
                                  {item.weightGsm} — ${item.price}
                                </p>
                              </div>
                            </div>
                            <span className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-neutral-500 group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]">
                              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-0.5" />
                            </span>
                          </Link>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
