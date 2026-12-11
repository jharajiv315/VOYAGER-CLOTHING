"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Lock, CheckCircle2, ArrowLeft } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { KineticHeadline } from "@/components/MotionPrimitives";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useStore();
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");

  const shipping = cartSubtotal >= 180 || cartSubtotal === 0 ? 0 : 18;
  const total = cartSubtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `VGR-01-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    clearCart();
  };

  if (orderRef) {
    return (
      <div className="min-h-[75vh] bg-[#FAF8F4] flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full rounded-2xl bg-[#F4F1EA] border border-[#D7D0C4] p-8 sm:p-12 text-center shadow-[0_20px_48px_-20px_rgba(31,29,26,0.16)]">
          <CheckCircle2 className="w-10 h-10 mx-auto text-[#1F1D1A]" strokeWidth={1.4} />
          <span className="block mt-5 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
            ORDER CONFIRMED // {orderRef}
          </span>
          <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl uppercase text-[#1F1D1A]">
            THANK YOU, {fullName || "VOYAGER"}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#4B463F] leading-relaxed">
            Your Drop 01 dispatch has been queued at our atelier. Confirmation
            and courier tracking details have been prepared for {email || "your inbox"}.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[11px] font-semibold tracking-[0.2em] uppercase px-7 py-4 hover:bg-[#2C2823] transition-colors"
          >
            CONTINUE EXPLORING
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F4F1EA] border-b border-[#D7D0C4] py-10 sm:py-12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          <div>
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A7256]">
              ENCRYPTED ATELIER CHECKOUT
            </span>
            <KineticHeadline
              as="h1"
              immediate
              lines={["SECURE CHECKOUT"]}
              className="mt-1 font-display font-extrabold text-2xl sm:text-4xl uppercase text-[#1F1D1A]"
            />
          </div>
          <Lock className="w-5 h-5 text-[#5C564E]" strokeWidth={1.4} />
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12">
        {cart.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#666057]">
              YOUR SHOPPING BAG IS EMPTY.
            </p>
            <Link
              href="/shop"
              className="mt-5 rounded-lg inline-flex items-center gap-2 bg-[#1A1815] text-[#FAF8F4] text-[11px] tracking-[0.2em] uppercase px-6 py-3.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> RETURN TO ARCHIVE
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Shipping & Payment Form */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-xs font-bold tracking-[0.18em] uppercase mb-4 text-[#1F1D1A]">
                  01 // CONTACT & DISPATCH ADDRESS
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    placeholder="EMAIL ADDRESS"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="sm:col-span-2 rounded-lg bg-transparent border border-[#D7D0C4] focus:border-[#1F1D1A] px-4 py-3 text-xs tracking-[0.12em] uppercase outline-none transition-colors"
                  />
                  <input
                    required
                    type="text"
                    placeholder="FULL NAME"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="sm:col-span-2 rounded-lg bg-transparent border border-[#D7D0C4] focus:border-[#1F1D1A] px-4 py-3 text-xs tracking-[0.12em] uppercase outline-none transition-colors"
                  />
                  <input
                    required
                    type="text"
                    placeholder="STREET ADDRESS"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="sm:col-span-2 rounded-lg bg-transparent border border-[#D7D0C4] focus:border-[#1F1D1A] px-4 py-3 text-xs tracking-[0.12em] uppercase outline-none transition-colors"
                  />
                  <input
                    required
                    type="text"
                    placeholder="CITY"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="rounded-lg bg-transparent border border-[#D7D0C4] focus:border-[#1F1D1A] px-4 py-3 text-xs tracking-[0.12em] uppercase outline-none transition-colors"
                  />
                  <input
                    required
                    type="text"
                    placeholder="POSTAL CODE"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    className="rounded-lg bg-transparent border border-[#D7D0C4] focus:border-[#1F1D1A] px-4 py-3 text-xs tracking-[0.12em] uppercase outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold tracking-[0.18em] uppercase mb-4 text-[#1F1D1A]">
                  02 // PAYMENT METHOD
                </h2>
                <div className="p-5 rounded-xl bg-[#F4F1EA] border border-[#D7D0C4] text-xs text-[#4B463F] space-y-3">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#1F1D1A]">
                    DEMO ATELIER CHECKOUT — NO REAL CHARGE WILL BE MADE
                  </p>
                  <p>
                    Express courier dispatch & 30-day complimentary return label
                    included automatically.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#1A1815] text-[#FAF8F4] text-[11px] font-semibold tracking-[0.22em] uppercase py-4 hover:bg-[#2C2823] hover:-translate-y-0.5 transition-all duration-400 cursor-pointer"
              >
                COMPLETE ORDER — ${total}
              </button>
            </form>

            {/* Bag Summary */}
            <aside className="lg:col-span-5 rounded-2xl bg-[#F4F1EA] border border-[#D7D0C4] p-6 sm:p-8 h-fit">
              <h2 className="text-xs font-bold tracking-[0.18em] uppercase pb-4 border-b border-[#D7D0C4] text-[#1F1D1A]">
                ORDER SUMMARY ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <div className="divide-y divide-[#D7D0C4] my-4">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.colorName}`}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-16 rounded-lg bg-[#E9E4DA] relative shrink-0 overflow-hidden">
                        <Image
                          src={item.colorImage || item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#1F1D1A]">
                          {item.product.name}
                        </p>
                        <p className="text-[10px] text-[#666057] uppercase">
                          {item.colorName} · SIZE {item.size} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#1F1D1A]">
                      ${(item.unitPrice ?? item.product.price) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#D7D0C4] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#666057] uppercase tracking-[0.12em]">
                    SUBTOTAL
                  </span>
                  <span>${cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666057] uppercase tracking-[0.12em]">
                    EXPRESS SHIPPING
                  </span>
                  <span>{shipping === 0 ? "COMPLIMENTARY" : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#D7D0C4] font-bold text-sm">
                  <span className="uppercase tracking-[0.14em]">TOTAL</span>
                  <span>${total}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
