"use client";

import { useState } from "react";
import Link from "next/link";
import { KineticHeadline } from "@/components/MotionPrimitives";
import { DoodlePatternSpec } from "@/components/DoodleAccents";

const MEASUREMENTS_CM = {
  outerwear: [
    { size: "XS", chest: "120", shoulder: "52", length: "112", sleeve: "61" },
    { size: "S", chest: "124", shoulder: "54", length: "114", sleeve: "62.5" },
    { size: "M", chest: "128", shoulder: "56", length: "116", sleeve: "64" },
    { size: "L", chest: "133", shoulder: "58", length: "118", sleeve: "65.5" },
    { size: "XL", chest: "138", shoulder: "60", length: "120", sleeve: "67" },
  ],
  bottoms: [
    { size: "XS", waist: "74", rise: "33", inseam: "75", hem: "27" },
    { size: "S", waist: "78", rise: "34", inseam: "76", hem: "28" },
    { size: "M", waist: "82", rise: "35", inseam: "77", hem: "29" },
    { size: "L", waist: "87", rise: "36", inseam: "78", hem: "30" },
    { size: "XL", waist: "92", rise: "37", inseam: "79", hem: "31" },
  ],
};

function convertCm(val: string, unit: "CM" | "IN") {
  if (unit === "CM") return val;
  return (parseFloat(val) / 2.54).toFixed(1);
}

export default function SizeGuidePage() {
  const [unit, setUnit] = useState<"CM" | "IN">("CM");

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
              ATELIER FIT SPECIFICATIONS
            </span>
            <KineticHeadline
              as="h1"
              immediate
              lines={["SIZE & PROPORTION GUIDE"]}
              className="mt-2 font-display font-extrabold text-3xl sm:text-5xl uppercase text-[#1F1D1A]"
            />
            <p className="mt-3 text-xs sm:text-sm text-[#4B463F] max-w-lg">
              VOYAGER silhouettes are drafted with generous architectural ease. Take
              your true size for our intended drape, or size down one step for a closer fit.
            </p>
          </div>

          <div className="inline-flex rounded-lg overflow-hidden border border-[#D7D0C4] self-start">
            {(["CM", "IN"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-5 py-2.5 text-[11px] font-bold tracking-[0.18em] uppercase cursor-pointer transition-colors ${
                  unit === u
                    ? "bg-[#1A1815] text-[#FAF8F4]"
                    : "bg-transparent text-[#5C564E] hover:bg-[#E9E4DA]"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Hand-drawn Tailor's Pattern Diagram */}
        <div className="lg:col-span-4 rounded-2xl bg-[#F4F1EA] border border-[#D7D0C4] p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500">
                PATTERN DRAFT // A–D
              </span>
              <DoodlePatternSpec />
            </div>
            <svg
              viewBox="0 0 240 270"
              fill="none"
              className="w-full max-w-[230px] mx-auto my-8 text-[#0A0A0A]"
              aria-label="Coat Measurement Diagram"
            >
              {/* Hand-drawn Coat Silhouette */}
              <path
                d="M 85 26 L 120 34 L 155 26 L 190 48 L 214 148 L 190 155 L 174 82 L 174 236 L 66 236 L 66 82 L 50 155 L 26 148 L 50 48 Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M 120 34 L 120 236" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
              {/* A: Shoulder */}
              <path d="M 52 44 L 188 44" stroke="#555" strokeWidth="1.1" strokeDasharray="3 2" />
              <text x="115" y="39" fill="currentColor" fontSize="9" fontWeight="700">A</text>
              {/* B: Chest */}
              <path d="M 66 98 L 174 98" stroke="#555" strokeWidth="1.1" strokeDasharray="3 2" />
              <text x="115" y="93" fill="currentColor" fontSize="9" fontWeight="700">B</text>
              {/* C: Body Length */}
              <path d="M 142 32 L 142 236" stroke="#555" strokeWidth="1.1" strokeDasharray="3 2" />
              <text x="147" y="145" fill="currentColor" fontSize="9" fontWeight="700">C</text>
              {/* D: Sleeve */}
              <path d="M 192 50 L 216 146" stroke="#555" strokeWidth="1.1" strokeDasharray="3 2" />
              <text x="210" y="96" fill="currentColor" fontSize="9" fontWeight="700">D</text>
            </svg>
          </div>
          <ul className="space-y-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-neutral-600">
            <li>A — SHOULDER TO SHOULDER</li>
            <li>B — CHEST CIRCUMFERENCE</li>
            <li>C — CENTER BACK LENGTH</li>
            <li>D — SLEEVE FROM SHOULDER SEAM</li>
          </ul>
        </div>

        {/* Tables */}
        <div className="lg:col-span-8 space-y-12">
          <div>
            <h2 className="font-display font-bold text-sm tracking-[0.18em] uppercase mb-4">
              OUTERWEAR & LAYERS ({unit})
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#D7D0C4]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4F1EA] border-b border-[#D7D0C4] font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                  <tr>
                    <th className="py-3.5 px-4">SIZE</th>
                    <th className="py-3.5 px-4">CHEST (B)</th>
                    <th className="py-3.5 px-4">SHOULDER (A)</th>
                    <th className="py-3.5 px-4">LENGTH (C)</th>
                    <th className="py-3.5 px-4">SLEEVE (D)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {MEASUREMENTS_CM.outerwear.map((row) => (
                    <tr key={row.size} className="hover:bg-black/[0.02]">
                      <td className="py-3.5 px-4 font-bold">{row.size}</td>
                      <td className="py-3.5 px-4">{convertCm(row.chest, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.shoulder, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.length, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.sleeve, unit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-sm tracking-[0.18em] uppercase mb-4">
              BOTTOMS & TROUSERS ({unit})
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#D7D0C4]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4F1EA] border-b border-[#D7D0C4] font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                  <tr>
                    <th className="py-3.5 px-4">SIZE</th>
                    <th className="py-3.5 px-4">WAIST</th>
                    <th className="py-3.5 px-4">FRONT RISE</th>
                    <th className="py-3.5 px-4">INSEAM</th>
                    <th className="py-3.5 px-4">HEM OPENING</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {MEASUREMENTS_CM.bottoms.map((row) => (
                    <tr key={row.size} className="hover:bg-black/[0.02]">
                      <td className="py-3.5 px-4 font-bold">{row.size}</td>
                      <td className="py-3.5 px-4">{convertCm(row.waist, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.rise, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.inseam, unit)}</td>
                      <td className="py-3.5 px-4">{convertCm(row.hem, unit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[11px] font-semibold tracking-[0.2em] uppercase px-7 py-3.5 hover:bg-[#2C2823] hover:-translate-y-0.5 transition-all duration-400"
            >
              RETURN TO ARCHIVE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
