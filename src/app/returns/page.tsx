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
    <div className="bg-[#F5F5F3] min-h-screen">
      <section className="bg-[#EBEAE8] border-b border-black/10 py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-neutral-500">
            CLIENT SERVICES // DISPATCH & RETURNS
          </span>
          <KineticHeadline
            as="h1"
            immediate
            lines={["RETURNS & CLIENT CARE"]}
            className="mt-2 font-display font-extrabold text-3xl sm:text-5xl uppercase"
          />
          <p className="mt-3 text-xs sm:text-sm text-neutral-700 max-w-xl">
            Unhurried 30-day home trial on every Drop 01 garment, backed by
            complimentary courier pickup and instant size exchanges.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <div className="divide-y divide-black/15 border-y border-black/15">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase">
                    {item.q}
                  </span>
                  {open ? (
                    <Minus className="w-4 h-4 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {open && (
                  <p className="mt-3 text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-2xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl p-7 bg-[#EBEAE8] border border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase">
              ATELIER CONCIERGE
            </p>
            <p className="text-xs text-neutral-600 mt-1">
              Need fit advice before ordering? Reach us at concierge@voyager-atelier.com
            </p>
          </div>
          <Link
            href="/shop"
            className="rounded-lg bg-[#0A0A0A] text-white text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3.5 self-start sm:self-auto hover:bg-neutral-800 hover:-translate-y-0.5 transition-all duration-400"
          >
            BROWSE DROP 01
          </Link>
        </div>
      </section>
    </div>
  );
}
