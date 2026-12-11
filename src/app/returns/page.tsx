"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { KineticHeadline } from "@/components/MotionPrimitives";

const FAQS = [
  {
    q: "WHAT IS THE VOYAGER RETURN WINDOW?",
    a: "Unworn garments with original swing tags and dust cover may be returned or exchanged within 30 days of delivery. Complimentary return courier labels are included on every order.",
  },
  {
    q: "HOW LONG DOES DISPATCH & DELIVERY TAKE?",
    a: "Orders placed before 14:00 GMT ship the same business day from our London & Berlin hubs. Express transit takes 1–3 business days across Europe, North America, and East Asia.",
  },
  {
    q: "HOW DO I EXCHANGE FOR A DIFFERENT SIZE?",
    a: "Size exchanges ship immediately once your return parcel is scanned by the carrier — no waiting for warehouse inspection.",
  },
  {
    q: "DO YOU REPAIR WEATHER SEAMS OR HARDWARE?",
    a: "Yes. Every VOYAGER outerwear piece and Field Bag carries lifetime hardware replacement and seam-tape servicing at cost.",
  },
];

export default function ReturnsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
            CLIENT SERVICES // DISPATCH & RETURNS
          </span>
          <KineticHeadline
            as="h1"
            immediate
            lines={["RETURNS & CLIENT CARE"]}
            className="mt-2 font-display font-extrabold text-3xl sm:text-5xl uppercase text-[#1F1D1A]"
          />
          <p className="mt-3 text-xs sm:text-sm text-[#4B463F] max-w-xl">
            Unhurried 30-day home trial on every Drop 01 garment, backed by
            complimentary courier pickup and instant size exchanges.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <div className="divide-y divide-[#D7D0C4] border-y border-[#D7D0C4]">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#1F1D1A]">
                    {item.q}
                  </span>
                  {open ? (
                    <Minus className="w-4 h-4 shrink-0 text-[#8A7256]" />
                  ) : (
                    <Plus className="w-4 h-4 shrink-0 text-[#5C564E]" />
                  )}
                </button>
                {open && (
                  <p className="mt-3 text-xs sm:text-sm text-[#4B463F] leading-relaxed max-w-2xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl p-7 bg-[#F4F1EA] border border-[#D7D0C4] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#1F1D1A]">
              ATELIER CONCIERGE
            </p>
            <p className="text-xs text-[#5C564E] mt-1">
              Need fit advice before ordering? Reach us at concierge@voyager-atelier.com
            </p>
          </div>
          <Link
            href="/shop"
            className="rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3.5 self-start sm:self-auto hover:bg-[#2C2823] hover:-translate-y-0.5 transition-all duration-400"
          >
            BROWSE DROP 01
          </Link>
        </div>
      </section>
    </div>
  );
}
